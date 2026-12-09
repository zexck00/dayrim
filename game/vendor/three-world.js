var bu=0,sh=1,Mu=2;var Sa=0,Aa=1,wu=2,Dr=3,_s=0,Cn=1,Ai=2,Vs=0,Nr=1,rh=2,ah=3,oh=4,Qn=5;var gn=100,Su=101,Au=102,Eu=103,Tu=104,Jn=200,Dn=201,Ru=202,Cu=203,Bn=204,di=205,Iu=206,Lu=207,Pu=208,Du=209,Nu=210,Uu=211,Fu=212,Ou=213,zu=214,To=0,Ro=1,Co=2,Ar=3,Io=4,Lo=5,Er=6,Po=7,ic=0,ku=1,Bu=2,Ei=0,ch=1,lh=2,hh=3,fh=4,uh=5,dh=6,ph=7;var mh=300,Ws=301,Ur=302,sc=303,rc=304,Do=1e3,qn=1001,No=1002,Ae=1003,Gu=1004;var Ea=1005;var Ke=1006,ac=1007;var pi=1008;var tn=1009,gh=1010,xh=1011,Fr=1012,oc=1013,Gn=1014,ti=1015,mi=1016,cc=1017,lc=1018,Xs=1020,yh=35902,_h=35899,vh=1021,bh=1022,Hn=1023,Hi=1026,ji=1027,qs=1028,hc=1029,vs=1030,fc=1031;var uc=1033,Ta=33776,Ra=33777,Ca=33778,Ia=33779,dc=35840,pc=35841,mc=35842,gc=35843,xc=36196,yc=37492,_c=37496,vc=37488,bc=37489,La=37490,Mc=37491,wc=37808,Sc=37809,Ac=37810,Ec=37811,Tc=37812,Rc=37813,Cc=37814,Ic=37815,Lc=37816,Pc=37817,Dc=37818,Nc=37819,Uc=37820,Fc=37821,Oc=36492,zc=36494,kc=36495,Bc=36283,Gc=36284,Pa=36285,Hc=36286;var ca=2300,Uo=2301,Ao=2302,jl=2303,Kl=2400,$l=2401,Ql=2402;var Hu=3200;var Vc=0,Vu=1,fn="",zn="srgb",Vi="srgb-linear",la="linear",Se="srgb";var Eo=7680;var Wu=519,Xu=512,qu=513,Yu=514,Mh=515,Zu=516,ju=517,wh=518,Sh=519,Ku=35044;var Ah="300 es",Yn=2e3,Tr=2001;function fp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function up(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $u(){let n=ha("canvas");return n.style.display="block",n}var Zf={},Rr=null;function Eh(...n){let t="THREE."+n.shift();Rr?Rr("log",t,...n):console.log(t,...n)}function Qu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=Qu(n);let t="THREE."+n.shift();if(Rr)Rr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=Qu(n);let t="THREE."+n.shift();if(Rr)Rr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function oa(...n){let t=n.join(" ");t in Zf||(Zf[t]=!0,$t(...n))}function Ju(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var td={[To]:To,[Co]:Er,[Io]:Io,[Ar]:Lo,[Ro]:Ro,[Er]:Co,[Po]:Po,[Lo]:Ar},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Fo=180/Math.PI;function Da(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function dp(n,t){return(n%t+t)%t}function Rl(n,t,e){return(1-e)*n+e*t}function ed(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Th(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pp(n,t){if(t.constructor===Float32Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function mp(n,t){if(t.constructor===Float32Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var Jt=Ph,Ee=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],m=r[a+1],x=r[a+2],M=r[a+3];if(f!==M||c!==u||l!==m||h!==x){let g=c*u+l*m+h*x+f*M;g<0&&(u=-u,m=-m,x=-x,M=-M,g=-g);let y=1-o;if(g<.9995){let b=Math.acos(g),w=Math.sin(b);y=Math.sin(y*b)/w,o=Math.sin(o*b)/w,c=c*y+u*o,l=l*y+m*o,h=h*y+x*o,f=f*y+M*o}else{c=c*y+u*o,l=l*y+m*o,h=h*y+x*o,f=f*y+M*o;let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*f+c*m-l*u,t[e+1]=c*x+h*u+l*f-o*m,t[e+2]=l*x+h*m+o*u-c*f,t[e+3]=h*x-o*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f+u*m*x;break;case"YZX":this._x=u*h*f+l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f-u*m*x;break;case"XZY":this._x=u*h*f-l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f+u*m*x;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dh=class Dh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;var q=Dh,Cl=new q,jf=new Ee,Nh=class Nh{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],m=i[5],x=i[8],M=s[0],g=s[3],y=s[6],b=s[1],w=s[4],v=s[7],S=s[2],p=s[5],d=s[8];return r[0]=a*M+o*b+c*S,r[3]=a*g+o*w+c*p,r[6]=a*y+o*v+c*d,r[1]=l*M+h*b+f*S,r[4]=l*g+h*w+f*p,r[7]=l*y+h*v+f*d,r[2]=u*M+m*b+x*S,r[5]=u*g+m*w+x*p,r[8]=u*y+m*v+x*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,x=e*f+i*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=f*M,t[1]=(s*l-h*i)*M,t[2]=(o*i-s*a)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(i*c-l*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(t,e)),this}rotate(t){return oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;var te=Nh,Il=new te,Kf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fn?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:t,whitePoint:i,transfer:la,toXYZ:Kf,fromXYZ:$f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Kf,fromXYZ:$f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var le=gp();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hr===void 0&&(hr=ha("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=hr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xp=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Da(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ll(s[a].image)):r.push(Ll(s[a]))}else r=Ll(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var yp=0,Pl=new q,En=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qn,s=qn,r=Ke,a=pi,o=Hn,c=tn,l=n.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Da(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Do:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Do:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=mh;En.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],x=c[9],M=c[2],g=c[6],y=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,v=(m+1)/2,S=(y+1)/2,p=(h+u)/4,d=(f+M)/4,_=(x+g)/4;return w>v&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=p/i,r=d/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=p/s,r=_/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=d/r,s=_/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(f-M)/b,this.z=(u-h)/b,this.w=Math.acos((l+m+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var ge=Uh,zo=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends zo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fa=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nc=class nc{constructor(t,e,i,s,r,a,o,c,l,h,f,u,m,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,u,m,x,M,g)}set(t,e,i,s,r,a,o,c,l,h,f,u,m,x,M,g){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=h,y[10]=f,y[14]=u,y[3]=m,y[7]=x,y[11]=M,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),a=1/fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,x=o*h,M=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=u-M*l,e[9]=-o*c,e[2]=M-u*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,x=l*h,M=l*f;e[0]=u+M*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=M+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,x=l*h,M=l*f;e[0]=u-M*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*f,x=o*h,M=o*f;e[0]=c*h,e[4]=x*l-m,e[8]=u*l+M,e[1]=c*f,e[5]=M*l+u,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,x=o*c,M=o*l;e[0]=c*h,e[4]=M-u*f,e[8]=x*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*f+x,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*c,m=a*l,x=o*c,M=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+M,e[5]=a*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,vp)}lookAt(t,e,i){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),os.crossVectors(i,Fn),os.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),os.crossVectors(i,Fn)),os.normalize(),eo.crossVectors(Fn,os),s[0]=os.x,s[4]=eo.x,s[8]=Fn.x,s[1]=os.y,s[5]=eo.y,s[9]=Fn.y,s[2]=os.z,s[6]=eo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],m=i[13],x=i[2],M=i[6],g=i[10],y=i[14],b=i[3],w=i[7],v=i[11],S=i[15],p=s[0],d=s[4],_=s[8],A=s[12],E=s[1],T=s[5],C=s[9],D=s[13],R=s[2],N=s[6],O=s[10],z=s[14],G=s[3],U=s[7],k=s[11],Y=s[15];return r[0]=a*p+o*E+c*R+l*G,r[4]=a*d+o*T+c*N+l*U,r[8]=a*_+o*C+c*O+l*k,r[12]=a*A+o*D+c*z+l*Y,r[1]=h*p+f*E+u*R+m*G,r[5]=h*d+f*T+u*N+m*U,r[9]=h*_+f*C+u*O+m*k,r[13]=h*A+f*D+u*z+m*Y,r[2]=x*p+M*E+g*R+y*G,r[6]=x*d+M*T+g*N+y*U,r[10]=x*_+M*C+g*O+y*k,r[14]=x*A+M*D+g*z+y*Y,r[3]=b*p+w*E+v*R+S*G,r[7]=b*d+w*T+v*N+S*U,r[11]=b*_+w*C+v*O+S*k,r[15]=b*A+w*D+v*z+S*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],M=t[7],g=t[11],y=t[15],b=c*m-l*u,w=o*m-l*f,v=o*u-c*f,S=a*m-l*h,p=a*u-c*h,d=a*f-o*h;return e*(M*b-g*w+y*v)-i*(x*b-g*S+y*p)+s*(x*w-M*S+y*d)-r*(x*v-M*p+g*d)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],M=t[13],g=t[14],y=t[15],b=e*o-i*a,w=e*c-s*a,v=e*l-r*a,S=i*c-s*o,p=i*l-r*o,d=s*l-r*c,_=h*M-f*x,A=h*g-u*x,E=h*y-m*x,T=f*g-u*M,C=f*y-m*M,D=u*y-m*g,R=b*D-w*C+v*T+S*E-p*A+d*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return t[0]=(o*D-c*C+l*T)*N,t[1]=(s*C-i*D-r*T)*N,t[2]=(M*d-g*p+y*S)*N,t[3]=(u*p-f*d-m*S)*N,t[4]=(c*E-a*D-l*A)*N,t[5]=(e*D-s*E+r*A)*N,t[6]=(g*v-x*d-y*w)*N,t[7]=(h*d-u*v+m*w)*N,t[8]=(a*C-o*E+l*_)*N,t[9]=(i*E-e*C-r*_)*N,t[10]=(x*p-M*v+y*b)*N,t[11]=(f*v-h*p-m*b)*N,t[12]=(o*A-a*T-c*_)*N,t[13]=(e*T-i*A+s*_)*N,t[14]=(M*w-x*S-g*b)*N,t[15]=(h*S-f*w+u*b)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,x=r*f,M=a*h,g=a*f,y=o*f,b=c*l,w=c*h,v=c*f,S=i.x,p=i.y,d=i.z;return s[0]=(1-(M+y))*S,s[1]=(m+v)*S,s[2]=(x-w)*S,s[3]=0,s[4]=(m-v)*p,s[5]=(1-(u+y))*p,s[6]=(g+b)*p,s[7]=0,s[8]=(x+w)*d,s[9]=(g-b)*d,s[10]=(1-(u+M))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),c=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let l=1/a,h=1/o,f=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,e.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Yn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),x,M;if(c)x=r/(a-r),M=a*r/(a-r);else if(o===Yn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Tr)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s),x,M;if(c)x=1/(a-r),M=a/(a-r);else if(o===Yn)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Tr)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};nc.prototype.isMatrix4=!0;var ue=nc,fr=new q,ci=new ue,_p=new q(0,0,0),vp=new q(1,1,1),os=new q,eo=new q,Fn=new q,Qf=new ue,Jf=new Ee,hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,tu=new q,ur=new Ee,Fi=new ue,no=new q,ea=new q,Mp=new q,wp=new Ee,eu=new q(1,0,0),nu=new q(0,1,0),iu=new q(0,0,1),su={type:"added"},Sp={type:"removed"},dr={type:"childadded",child:null},Dl={type:"childremoved",child:null},Ce=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new hn,i=new Ee,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new te}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?no.copy(t):no.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(ea,no,this.up):Fi.lookAt(no,ea,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Fi),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),dr.child=t,this.dispatchEvent(dr),dr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new q(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,i),y=this._getHandJoint(l,M);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&u>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},io={h:0,s:0,l:0};function Nl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=dp(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Nl(a,r,t+1/3),this.g=Nl(a,r,t),this.b=Nl(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=zn){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return le.workingToColorSpace(bn.copy(this),t),Math.round(xe(bn.r*255,0,255))*65536+Math.round(xe(bn.g*255,0,255))*256+Math.round(xe(bn.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=zn){le.workingToColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(io);let i=Rl(cs.h,io.h,e),s=Rl(cs.s,io.s,e),r=Rl(cs.l,io.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ot;Ot.NAMES=nd;var Wi=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new q,Oi=new q,Ul=new q,zi=new q,pr=new q,mr=new q,ru=new q,Fl=new q,Ol=new q,zl=new q,kl=new ge,Bl=new ge,Gl=new ge,us=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),Oi.subVectors(i,e),Ul.subVectors(t,e);let a=li.dot(li),o=li.dot(Oi),c=li.dot(Ul),l=Oi.dot(Oi),h=Oi.dot(Ul),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return kl.setScalar(0),Bl.setScalar(0),Gl.setScalar(0),kl.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),Oi.subVectors(t,e),li.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),li.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,i),mr.subVectors(r,i),Fl.subVectors(t,i);let c=pr.dot(Fl),l=mr.dot(Fl);if(c<=0&&l<=0)return e.copy(i);Ol.subVectors(t,s);let h=pr.dot(Ol),f=mr.dot(Ol);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(pr,a);zl.subVectors(t,r);let m=pr.dot(zl),x=mr.dot(zl);if(x>=0&&m<=x)return e.copy(r);let M=m*l-c*x;if(M<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(mr,o);let g=h*x-m*f;if(g<=0&&f-h>=0&&m-x>=0)return ru.subVectors(r,s),o=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(ru,o);let y=1/(g+M+u);return a=M*y,o=u*y,e.copy(i).addScaledVector(pr,a).addScaledVector(mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),so.copy(i.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),ro.subVectors(this.max,na),gr.subVectors(t.a,na),xr.subVectors(t.b,na),yr.subVectors(t.c,na),ls.subVectors(xr,gr),hs.subVectors(yr,xr),Ps.subVectors(gr,yr);let e=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,hs.z,0,-hs.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-Ps.y,Ps.x,0];return!Hl(e,gr,xr,yr,ro)||(e=[1,0,0,0,1,0,0,0,1],!Hl(e,gr,xr,yr,ro))?!1:(ao.crossVectors(ls,hs),e=[ao.x,ao.y,ao.z],Hl(e,gr,xr,yr,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new q,new q,new q,new q,new q,new q,new q,new q],hi=new q,so=new Zn,gr=new q,xr=new q,yr=new q,ls=new q,hs=new q,Ps=new q,na=new q,ro=new q,ao=new q,Ds=new q;function Hl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ds.fromArray(n,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=t.dot(Ds),l=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var je=new q,oo=new Jt,Ep=0,mn=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ku,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mp(t,this.array)}};var da=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ds=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tp=new Zn,ia=new q,Vl=new q,Xi=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Vl)),this.expandByPoint(ia.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rp=0,Xn=new ue,Wl=new Ce,_r=new q,On=new Zn,sa=new Zn,ln=new q,be=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fp(t)?ds:da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(On.min,sa.min),On.expandByPoint(ln),ln.addVectors(On.max,sa.max),On.expandByPoint(ln)):(On.expandByPoint(sa.min),On.expandByPoint(sa.max))}On.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(_r.fromBufferAttribute(t,l),ln.add(_r)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new q,c[A]=new q;let h=new q,f=new q,u=new q,m=new Jt,x=new Jt,M=new Jt,g=new q,y=new q;function b(A,E,T){l[A]=l[E]=l[T]=1,h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),M.fromBufferAttribute(r,T),f.sub(h),u.sub(h),x.sub(m),M.sub(m);let C=1/(x.x*M.y-M.x*x.y);isFinite(C)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(C),y.copy(u).multiplyScalar(x.x).addScaledVector(f,-M.x).multiplyScalar(C),o[A].add(g),o[E].add(g),o[T].add(g),c[A].add(y),c[E].add(y),c[T].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,E=w.length;A<E;++A){let T=w[A],C=T.start,D=T.count;for(let R=C,N=C+D;R<N;R+=3)b(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new q,S=new q,p=new q,d=new q;function _(A){p.fromBufferAttribute(s,A),d.copy(p);let E=o[A];v.copy(E),v.sub(p.multiplyScalar(p.dot(E))).normalize(),S.crossVectors(d,E);let C=S.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,E=i.count;A<E;++A)l[A]&&_(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,h=new q,f=new q;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,M),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,x=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*h;for(let y=0;y<h;y++)u[x++]=l[m++]}return new mn(u,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xl=new q,Cp=new q,Ip=new te,fi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xl.subVectors(i,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lp=0,qi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Da(),this.name="",this.type="Material",this.blending=Nr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bn,this.blendDst=di,this.blendEquation=gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new q,ql=new q,co=new q,lo=new q,pa=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ql.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=lo.dot(this.direction),c=-lo.dot(co),l=lo.lengthSq(),h=Math.abs(1-a*a),f,u,m,x;if(h>0)if(f=a*c-o,u=a*o-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let M=1/h;f*=M,u*=M,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ql).addScaledVector(co,u),m}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,x=e.x-a.x,M=e.y-a.y,g=e.z-a.z,y=i.x-a.x,b=i.y-a.y,w=i.z-a.z,v=Math.abs(c),S=Math.abs(l),p=Math.abs(h),d,_,A,E,T,C,D,R,N,O,z,G;if(v>=S&&v>=p?(A=c,C=f,N=x,G=y,c>=0?(d=l,_=h,E=u,T=m,D=M,R=g,O=b,z=w):(d=h,_=l,E=m,T=u,D=g,R=M,O=w,z=b)):S>=p?(A=l,C=u,N=M,G=b,l>=0?(d=h,_=c,E=m,T=f,D=g,R=x,O=w,z=y):(d=c,_=h,E=f,T=m,D=x,R=g,O=y,z=w)):(A=h,C=m,N=g,G=w,h>=0?(d=c,_=l,E=f,T=u,D=x,R=M,O=y,z=b):(d=l,_=c,E=u,T=f,D=M,R=x,O=b,z=y)),A===0)return null;let U=d/A,k=_/A,Y=1/A,j=E-U*C,et=T-k*C,W=D-U*N,st=R-k*N,pt=O-U*G,wt=z-k*G,bt=pt*st-wt*W,zt=j*wt-et*pt,ie=W*et-st*j;if(s){if(bt<0||zt<0||ie<0)return null}else if((bt<0||zt<0||ie<0)&&(bt>0||zt>0||ie>0))return null;let I=bt+zt+ie;if(I===0)return null;let V=Y*(bt*C+zt*N+ie*G);return(I>0?V<0:V>0)?null:this.at(V/I,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},au=new ue,Ns=new pa,ho=new Xi,ou=new q,fo=new q,uo=new q,po=new q,Yl=new q,mo=new q,cu=new q,go=new q,se=class extends Ce{constructor(t=new be,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Yl.fromBufferAttribute(f,t),a?mo.addScaledVector(Yl,h):mo.addScaledVector(Yl.sub(e),h))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(ho.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(ho,ou)===null||Ns.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(au.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(au),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let g=u[x],y=a[g.materialIndex],b=Math.max(g.start,m.start),w=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let v=b,S=w;v<S;v+=3){let p=o.getX(v),d=o.getX(v+1),_=o.getX(v+2);s=xo(this,y,t,i,l,h,f,p,d,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let g=x,y=M;g<y;g+=3){let b=o.getX(g),w=o.getX(g+1),v=o.getX(g+2);s=xo(this,a,t,i,l,h,f,b,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let g=u[x],y=a[g.materialIndex],b=Math.max(g.start,m.start),w=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=b,S=w;v<S;v+=3){let p=v,d=v+1,_=v+2;s=xo(this,y,t,i,l,h,f,p,d,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=x,y=M;g<y;g+=3){let b=g,w=g+1,v=g+2;s=xo(this,a,t,i,l,h,f,b,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Pp(n,t,e,i,s,r,a,o){let c;if(t.side===Cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===_s,o),c===null)return null;go.copy(o),go.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(go);return l<e.near||l>e.far?null:{distance:l,point:go.clone(),object:n}}function xo(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,fo),n.getVertexPosition(c,uo),n.getVertexPosition(l,po);let h=Pp(n,t,e,i,fo,uo,po,cu);if(h){let f=new q;us.getBarycoord(cu,fo,uo,po,f),s&&(h.uv=us.getInterpolatedAttribute(s,o,c,l,f,new Jt)),r&&(h.uv1=us.getInterpolatedAttribute(r,o,c,l,f,new Jt)),a&&(h.normal=us.getInterpolatedAttribute(a,o,c,l,f,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new q,materialIndex:0};us.getNormal(fo,uo,po,u.normal),h.face=u,h.barycoord=f}return h}var Si=class extends En{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ae,h=Ae,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ma=class extends mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new ue,lu=new ue,yo=[],hu=new Zn,Dp=new ue,ra=new se,aa=new Xi,Rn=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),hu.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),aa.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),lu.multiplyMatrices(i,vr),ra.matrixWorld=lu,ra.raycast(t,yo);for(let a=0,o=yo.length;a<o;a++){let c=yo[a];c.instanceId=r,c.object=this,e.push(c)}yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,qs,ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new Xi,Np=new Jt(.5,.5),_o=new q,ps=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],x=r[8],M=r[9],g=r[10],y=r[11],b=r[12],w=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,m-h,y-x,S-b).normalize(),s[1].setComponents(l+a,m+h,y+x,S+b).normalize(),s[2].setComponents(l+o,m+f,y+M,S+w).normalize(),s[3].setComponents(l-o,m-f,y-M,S-w).normalize(),i)s[4].setComponents(c,u,g,v).normalize(),s[5].setComponents(l-c,m-u,y-g,S-v).normalize();else if(s[4].setComponents(l-c,m-u,y-g,S-v).normalize(),e===Yn)s[5].setComponents(l+c,m+u,y+g,S+v).normalize();else if(e===Tr)s[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=Np.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new ue,Bo=class n{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ps),i[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Go=class extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new ue,Jl=new pa,vo=new Xi,bo=new q,Fs=class extends Ce{constructor(t=new be,e=new Go){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;uu.copy(s).invert(),Jl.copy(t.ray).applyMatrix4(uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=u,M=m;x<M;x++){let g=l.getX(x);bo.fromBufferAttribute(f,g),du(bo,g,c,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,M=m;x<M;x++)bo.fromBufferAttribute(f,x),du(bo,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function du(n,t,e,i,s,r,a){let o=Jl.distanceSqToPoint(n);if(o<e){let c=new q;Jl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ga=class extends En{constructor(t=[],e=Ws,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends En{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends En{constructor(t,e,i=Gn,s,r,a,o=Ae,c=Ae,l,h=Hi,f=1){if(h!==Hi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends ui{constructor(t,e=Gn,i=Ws,s,r,a=Ae,o=Ae,c,l=Hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kn=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function x(M,g,y,b,w,v,S,p,d,_,A){let E=v/d,T=S/_,C=v/2,D=S/2,R=p/2,N=d+1,O=_+1,z=0,G=0,U=new q;for(let k=0;k<O;k++){let Y=k*T-D;for(let j=0;j<N;j++){let et=j*E-C;U[M]=et*b,U[g]=Y*w,U[y]=R,l.push(U.x,U.y,U.z),U[M]=0,U[g]=0,U[y]=p>0?1:-1,h.push(U.x,U.y,U.z),f.push(j/d),f.push(1-k/_),z+=1}}for(let k=0;k<_;k++)for(let Y=0;Y<d;Y++){let j=u+Y+N*k,et=u+Y+N*(k+1),W=u+(Y+1)+N*(k+1),st=u+(Y+1)+N*k;c.push(j,et,st),c.push(et,W,st),G+=6}o.addGroup(m,G,A),m+=G,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yi=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],x=0,M=[],g=i/2,y=0;b(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(m,2));function b(){let v=new q,S=new q,p=0,d=(e-t)/i;for(let _=0;_<=r;_++){let A=[],E=_/r,T=E*(e-t)+t;for(let C=0;C<=s;C++){let D=C/s,R=D*c+o,N=Math.sin(R),O=Math.cos(R);S.x=T*N,S.y=-E*i+g,S.z=T*O,f.push(S.x,S.y,S.z),v.set(N,d,O).normalize(),u.push(v.x,v.y,v.z),m.push(D,1-E),A.push(x++)}M.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let E=M[A][_],T=M[A+1][_],C=M[A+1][_+1],D=M[A][_+1];(t>0||A!==0)&&(h.push(E,T,D),p+=3),(e>0||A!==r-1)&&(h.push(T,C,D),p+=3)}l.addGroup(y,p,0),y+=p}function w(v){let S=x,p=new Jt,d=new q,_=0,A=v===!0?t:e,E=v===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*E,0),u.push(0,E,0),m.push(.5,.5),x++;let T=x;for(let C=0;C<=s;C++){let R=C/s*c+o,N=Math.cos(R),O=Math.sin(R);d.x=A*O,d.y=g*E,d.z=A*N,f.push(d.x,d.y,d.z),u.push(0,E,0),p.x=N*.5+.5,p.y=O*.5*E+.5,m.push(p.x,p.y),x++}for(let C=0;C<s;C++){let D=S+C,R=T+C;v===!0?h.push(R,R+1,D):h.push(R+1,R,D),_+=3}l.addGroup(y,_,v===!0?1:2),y+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class n extends Yi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let w=new q,v=new q,S=new q;for(let p=0;p<e.length;p+=3)m(e[p+0],w),m(e[p+1],v),m(e[p+2],S),c(w,v,S,b)}function c(b,w,v,S){let p=S+1,d=[];for(let _=0;_<=p;_++){d[_]=[];let A=b.clone().lerp(v,_/p),E=w.clone().lerp(v,_/p),T=p-_;for(let C=0;C<=T;C++)C===0&&_===p?d[_][C]=A:d[_][C]=A.clone().lerp(E,C/T)}for(let _=0;_<p;_++)for(let A=0;A<2*(p-_)-1;A++){let E=Math.floor(A/2);A%2===0?(u(d[_][E+1]),u(d[_+1][E]),u(d[_][E])):(u(d[_][E+1]),u(d[_+1][E+1]),u(d[_+1][E]))}}function l(b){let w=new q;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(b),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let b=new q;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];let v=g(b)/2/Math.PI+.5,S=y(b)/Math.PI+.5;a.push(v,1-S)}x(),f()}function f(){for(let b=0;b<a.length;b+=6){let w=a[b+0],v=a[b+2],S=a[b+4],p=Math.max(w,v,S),d=Math.min(w,v,S);p>.9&&d<.1&&(w<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function m(b,w){let v=b*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function x(){let b=new q,w=new q,v=new q,S=new q,p=new Jt,d=new Jt,_=new Jt;for(let A=0,E=0;A<r.length;A+=9,E+=6){b.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),p.set(a[E+0],a[E+1]),d.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),S.copy(b).add(w).add(v).divideScalar(3);let T=g(S);M(p,E+0,b,T),M(d,E+2,w,T),M(_,E+4,v,T)}}function M(b,w,v,S){S<0&&b.x===1&&(a[w]=b.x-1),v.x===0&&v.z===0&&(a[w]=S/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function y(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var zs=class n extends _a{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var va=class n extends _a{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$n=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,m=[],x=[],M=[],g=[];for(let y=0;y<h;y++){let b=y*u-a;for(let w=0;w<l;w++){let v=w*f-r;x.push(v,-b,0),M.push(0,0,1),g.push(w/o),g.push(1-y/c)}}for(let y=0;y<c;y++)for(let b=0;b<o;b++){let w=b+l*y,v=b+l*(y+1),S=b+1+l*(y+1),p=b+1+l*y;m.push(w,v,p),m.push(v,S,p)}this.setIndex(m),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(M,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ba=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new q,u=new q,m=[],x=[],M=[],g=[];for(let y=0;y<=i;y++){let b=[],w=y/i,v=a+w*o,S=t*Math.cos(v),p=Math.sqrt(t*t-S*S),d=0;y===0&&a===0?d=.5/e:y===i&&c===Math.PI&&(d=-.5/e);for(let _=0;_<=e;_++){let A=_/e,E=s+A*r;f.x=-p*Math.cos(E),f.y=S,f.z=p*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),g.push(A+d,1-w),b.push(l++)}h.push(b)}for(let y=0;y<i;y++)for(let b=0;b<e;b++){let w=h[y][b+1],v=h[y][b],S=h[y+1][b],p=h[y+1][b+1];(y!==0||a>0)&&m.push(w,v,p),(y!==i-1||c<Math.PI)&&m.push(v,S,p)}this.setIndex(m),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(M,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ms=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new q,m=new q,x=new q;for(let M=0;M<=i;M++){let g=a+M/i*o;for(let y=0;y<=s;y++){let b=y/s*r;m.x=(t+e*Math.cos(g))*Math.cos(b),m.y=(t+e*Math.cos(g))*Math.sin(b),m.z=e*Math.sin(g),l.push(m.x,m.y,m.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),x.subVectors(m,u).normalize(),h.push(x.x,x.y,x.z),f.push(y/s),f.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){let y=(s+1)*M+g-1,b=(s+1)*(M-1)+g-1,w=(s+1)*(M-1)+g,v=(s+1)*M+g;c.push(y,b,v),c.push(b,w,v)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ys(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(pu(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Mn(n){let t={};for(let e=0;e<n.length;e++){let i=Ys(n[e]);for(let s in i)t[s]=i[s]}return t}function pu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Up(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var id={clone:Ys,merge:Mn},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ho=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ie=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Mo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=t,o=2*e-i;break;case Ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:a=t,c=2*i-e;break;case Ql:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(i-e)/(s-e),M=x*x,g=M*x,y=-u*g+2*u*M-u*x,b=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*x+1,w=(-1-m)*g+(1.5+m)*M+.5*x,v=m*g-m*M;for(let S=0;S!==o;++S)r[S]=y*a[h+S]+b*a[l+S]+w*a[c+S]+v*a[f+S];return r}},qo=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Yo=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends gs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-e)/(s-e),M=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*M+a[c+g]*x;return r}let u=o*2,m=t-1;for(let x=0;x!==o;++x){let M=a[l+x],g=a[c+x],y=m*u+x*2,b=f[y],w=f[y+1],v=t*u+x*2,S=h[v],p=h[v+1],d=kp(i,e,b,S,s);r[x]=sd(d,M,w,p,g)}return r}};function sd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function zp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function kp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=sd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=zp(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Mo(t.settings)&&(i.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Mo(this.settings)&&(mu(this.settings.inTangents,t),mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Mo(this.settings)&&(gu(this.settings.inTangents,t),gu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&up(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,u=f-i,m=f+i;for(let x=0;x!==i;++x){let M=e[f+x];if(M!==e[u+x]||M!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function gu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Uo;var xs=class extends kn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ca;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="color";var Ko=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="number";var $o=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ee.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ma=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends kn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ca;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new Jo,tc=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ks=class extends Lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zl=new ue,xu=new q,yu=new q,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wo=new q,So=new Ee,Mi=new q,Zi=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,So,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,So,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(wo,So,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,So,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new q,_u=new Jt,vu=new Jt,Pn=class extends Zi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,_u,vu),e.subVectors(vu,_u)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var th=class extends wa{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Bs=class extends Lr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Gs=class extends Zi{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eh=class extends wa{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mr=-90,wr=1,Pr=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Mr,wr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Mr,wr,t,e);r.layers=this.layers,this.add(r);let a=new Pn(Mr,wr,t,e);a.layers=this.layers,this.add(a);let o=new Pn(Mr,wr,t,e);o.layers=this.layers,this.add(o);let c=new Pn(Mr,wr,t,e);c.layers=this.layers,this.add(c);let l=new Pn(Mr,wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ec=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",Bp=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",Gp="[^"+Ch.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Vp=/(WCOD+)?/.source.replace("WCOD",Gp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),qp=new RegExp("^"+Hp+Vp+Wp+Xp+"$"),Yp=["material","materials","bones","map"],nh=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bp,"")}static parseTrackName(t){let e=qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=nh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Le=class n{constructor(t){this.value=t}clone(){return new n(this.value.clone===void 0?this.value:this.value.clone())}};var Fh=class Fh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Fh.prototype.isMatrix2=!0;var ih=Fh;function Lh(n,t,e,i){let s=Zp(i);switch(e){case vh:return n*t;case qs:return n*t/s.components*s.byteLength;case hc:return n*t/s.components*s.byteLength;case vs:return n*t*2/s.components*s.byteLength;case fc:return n*t*2/s.components*s.byteLength;case bh:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case uc:return n*t*4/s.components*s.byteLength;case Ta:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case mc:return Math.max(n,8)*Math.max(t,8)/2;case xc:case yc:case vc:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _c:case La:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Oc:case zc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pa:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(n){switch(n){case tn:case gh:return{byteLength:1,components:1};case Fr:case xh:case mi:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case Gn:case oc:case ti:return{byteLength:4,components:1};case yh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Td(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $p(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<f.length;m++){let x=f[u],M=f[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++u,f[u]=M)}f.length=u+1;for(let m=0,x=f.length;m<x;m++){let M=f[m];n.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,t1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,j1=`uniform sampler2D dfgLUT;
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
}`,K1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform float backgroundBlurriness;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,r2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,u2=`uniform vec3 diffuse;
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
}`,d2=`#define LAMBERT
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define MATCAP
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
}`,g2=`#define MATCAP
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
}`,x2=`#define NORMAL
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
}`,y2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,b2=`#define STANDARD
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
}`,M2=`#define STANDARD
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
}`,w2=`#define TOON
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
}`,S2=`#define TOON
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
}`,A2=`uniform float size;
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
}`,E2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,R2=`uniform vec3 color;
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
}`,C2=`uniform float rotation;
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
}`,I2=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Qp,alphahash_pars_fragment:Jp,alphamap_fragment:t1,alphamap_pars_fragment:e1,alphatest_fragment:n1,alphatest_pars_fragment:i1,aomap_fragment:s1,aomap_pars_fragment:r1,batching_pars_vertex:a1,batching_vertex:o1,begin_vertex:c1,beginnormal_vertex:l1,bsdfs:h1,iridescence_fragment:f1,bumpmap_pars_fragment:u1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:p1,clipping_planes_pars_vertex:m1,clipping_planes_vertex:g1,color_fragment:x1,color_pars_fragment:y1,color_pars_vertex:_1,color_vertex:v1,common:b1,defaultnormal_vertex:M1,displacementmap_pars_vertex:w1,displacementmap_vertex:S1,emissivemap_fragment:A1,emissivemap_pars_fragment:E1,colorspace_fragment:T1,colorspace_pars_fragment:R1,envmap_fragment:C1,envmap_common_pars_fragment:I1,envmap_pars_fragment:L1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:V1,envmap_vertex:D1,fog_vertex:N1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:O1,gradientmap_pars_fragment:z1,lightmap_pars_fragment:k1,lights_lambert_fragment:B1,lights_lambert_pars_fragment:G1,lights_pars_begin:H1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:q1,lights_phong_pars_fragment:Y1,lights_physical_fragment:Z1,lights_physical_pars_fragment:j1,lights_fragment_begin:K1,lights_fragment_maps:$1,lights_fragment_end:Q1,lightprobes_pars_fragment:J1,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:cm,metalnessmap_pars_fragment:lm,morphinstance_vertex:hm,morphcolor_vertex:fm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:ym,normal_vertex:_m,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Sm,opaque_fragment:Am,packing:Em,premultiplied_alpha_fragment:Tm,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Im,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:zm,skinning_vertex:km,skinnormal_vertex:Bm,specularmap_fragment:Gm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:jm,worldpos_vertex:Km,background_vert:$m,background_frag:Qm,backgroundCube_vert:Jm,backgroundCube_frag:t2,cube_vert:e2,cube_frag:n2,depth_vert:i2,depth_frag:s2,distance_vert:r2,distance_frag:a2,equirect_vert:o2,equirect_frag:c2,linedashed_vert:l2,linedashed_frag:h2,meshbasic_vert:f2,meshbasic_frag:u2,meshlambert_vert:d2,meshlambert_frag:p2,meshmatcap_vert:m2,meshmatcap_frag:g2,meshnormal_vert:x2,meshnormal_frag:y2,meshphong_vert:_2,meshphong_frag:v2,meshphysical_vert:b2,meshphysical_frag:M2,meshtoon_vert:w2,meshtoon_frag:S2,points_vert:A2,points_frag:E2,shadow_vert:T2,shadow_frag:R2,sprite_vert:C2,sprite_frag:I2},Ut={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ri={basic:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Mn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Mn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Mn([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Mn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Mn([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Mn([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Mn([Ut.common,Ut.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Mn([Ut.lights,Ut.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ri.physical={uniforms:Mn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Wc={r:0,b:0,g:0},L2=new ue,Rd=new te;Rd.set(-1,0,0,0,1,0,0,0,1);function P2(n,t,e,i,s,r){let a=new Ot(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function m(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let v=b.backgroundBlurriness>0;w=t.get(w,v)}return w}function x(b){let w=!1,v=m(b);v===null?g(a,o):v&&v.isColor&&(g(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,w){let v=m(w);v&&v.isCubeTexture?(l===void 0&&(l=new se(new Kn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Ys(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,p,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rd),l.material.toneMapped=le.getTransfer(v.colorSpace)!==Se,(h!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new se(new $n(2,2),new qe({name:"BackgroundMaterial",uniforms:Ys(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,w){b.getRGB(Wc,Rh(n)),e.buffers.color.setClear(Wc.r,Wc.g,Wc.b,w,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:x,addToRenderList:M,dispose:y}}function D2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(T,C,D,R,N){let O=!1,z=f(T,R,D,C);r!==z&&(r=z,l(r.object)),O=m(T,R,D,N),O&&x(T,R,D,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(T,C,D,R),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function f(T,C,D,R){let N=R.wireframe===!0,O=i[C.id];O===void 0&&(O={},i[C.id]=O);let z=T.isInstancedMesh===!0?T.id:0,G=O[z];G===void 0&&(G={},O[z]=G);let U=G[D.id];U===void 0&&(U={},G[D.id]=U);let k=U[N];return k===void 0&&(k=u(c()),U[N]=k),k}function u(T){let C=[],D=[],R=[];for(let N=0;N<e;N++)C[N]=0,D[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:R,object:T,attributes:{},index:null}}function m(T,C,D,R){let N=r.attributes,O=C.attributes,z=0,G=D.getAttributes();for(let U in G)if(G[U].location>=0){let Y=N[U],j=O[U];if(j===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&(j=T.instanceColor)),Y===void 0||Y.attribute!==j||j&&Y.data!==j.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function x(T,C,D,R){let N={},O=C.attributes,z=0,G=D.getAttributes();for(let U in G)if(G[U].location>=0){let Y=O[U];Y===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor));let j={};j.attribute=Y,Y&&Y.data&&(j.data=Y.data),N[U]=j,z++}r.attributes=N,r.attributesNum=z,r.index=R}function M(){let T=r.newAttributes;for(let C=0,D=T.length;C<D;C++)T[C]=0}function g(T){y(T,0)}function y(T,C){let D=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;D[T]=1,R[T]===0&&(n.enableVertexAttribArray(T),R[T]=1),N[T]!==C&&(n.vertexAttribDivisor(T,C),N[T]=C)}function b(){let T=r.newAttributes,C=r.enabledAttributes;for(let D=0,R=C.length;D<R;D++)C[D]!==T[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function w(T,C,D,R,N,O,z){z===!0?n.vertexAttribIPointer(T,C,D,N,O):n.vertexAttribPointer(T,C,D,R,N,O)}function v(T,C,D,R){M();let N=R.attributes,O=D.getAttributes(),z=C.defaultAttributeValues;for(let G in O){let U=O[G];if(U.location>=0){let k=N[G];if(k===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){let Y=k.normalized,j=k.itemSize,et=t.get(k);if(et===void 0)continue;let W=et.buffer,st=et.type,pt=et.bytesPerElement,wt=st===n.INT||st===n.UNSIGNED_INT||k.gpuType===oc;if(k.isInterleavedBufferAttribute){let bt=k.data,zt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ie=k.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let I=0;I<U.locationSize;I++)y(U.location+I,bt.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let I=0;I<U.locationSize;I++)g(U.location+I);n.bindBuffer(n.ARRAY_BUFFER,W);for(let I=0;I<U.locationSize;I++)w(U.location+I,j/U.locationSize,st,Y,zt*pt,(ie+j/U.locationSize*I)*pt,wt)}else{if(k.isInstancedBufferAttribute){for(let bt=0;bt<U.locationSize;bt++)y(U.location+bt,k.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let bt=0;bt<U.locationSize;bt++)g(U.location+bt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let bt=0;bt<U.locationSize;bt++)w(U.location+bt,j/U.locationSize,st,Y,j*pt,j/U.locationSize*bt*pt,wt)}}else if(z!==void 0){let Y=z[G];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(U.location,Y);break;case 3:n.vertexAttrib3fv(U.location,Y);break;case 4:n.vertexAttrib4fv(U.location,Y);break;default:n.vertexAttrib1fv(U.location,Y)}}}}b()}function S(){A();for(let T in i){let C=i[T];for(let D in C){let R=C[D];for(let N in R){let O=R[N];for(let z in O)h(O[z].object),delete O[z];delete R[N]}}delete i[T]}}function p(T){if(i[T.id]===void 0)return;let C=i[T.id];for(let D in C){let R=C[D];for(let N in R){let O=R[N];for(let z in O)h(O[z].object),delete O[z];delete R[N]}}delete i[T.id]}function d(T){for(let C in i){let D=i[C];for(let R in D){let N=D[R];if(N[T.id]===void 0)continue;let O=N[T.id];for(let z in O)h(O[z].object),delete O[z];delete N[T.id]}}}function _(T){for(let C in i){let D=i[C],R=T.isInstancedMesh===!0?T.id:0,N=D[R];if(N!==void 0){for(let O in N){let z=N[O];for(let G in z)h(z[G].object),delete z[G];delete N[O]}delete D[R],Object.keys(D).length===0&&delete i[C]}}}function A(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:p,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:g,disableUnusedAttributes:b}}function N2(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Hn&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let _=d===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==tn&&d!==ti&&!_&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),p=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,maxSamples:S,samples:p}}function F2(n){let t=this,e=null,i=0,s=!1,r=!1,a=new fi,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,y=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let b=r?0:i,w=b*4,v=y.clippingState||null;c.value=v,v=h(x,u,w,m);for(let S=0;S!==w;++S)v[S]=e[S];y.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,x){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=c.value,x!==!0||g===null){let y=m+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<y)&&(g=new Float32Array(y));for(let w=0,v=m;w!==M;++w,v+=4)a.copy(f[w]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Fa=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ga(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Vs});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Ke),new Pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ad=256,O2=3,z2=20,Cd=256,Id=16,k2=3,B2=new q,G2=new Ot,qc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new se(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=B2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(G2));let g=new Pr(i,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ad,ed(t))}_fromTexture(t,e){t.mapping===Ws||t.mapping===Ur?this._setSize(t.image.length===0?ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=od(t,!1,!1),i=Math.log2(t)-O2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=od(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ws||t.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H2(),this._integrationMaterial=V2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Id);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-k2)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Cd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function od(n,t,e){return new Fa(n,{minFilter:pi,generateMipmaps:t,type:mi,colorSpace:Vi,depthBuffer:e})}function Oa(n,t,e){return new qe({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Cn,blending:Vs,depthTest:!1,depthWrite:!1})}function H2(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function V2(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function W2(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z2}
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
	`)}function cd(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function X2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===sc||m===rc)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new Fa(x.height);return M.fromEquirectangularTexture(n,u),t.set(u,M),u.addEventListener("dispose",l),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===sc||m===rc,M=m===Ws||m===Ur;if(x||M){let g=e.get(u),y=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return i===null&&(i=new qc(n)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return x&&b&&b.height>0||M&&b&&c(b)?(i===null&&(i=new qc(n)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,m){return m===sc?u.mapping=Ws:m===rc&&(u.mapping=Ur),u}function c(u){let m=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&m++;return m===x}function l(u){let m=u.target;m.removeEventListener("dispose",l);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function q2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&oa("WebGLRenderer: "+i+" extension not supported."),s}}}function Y2(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let g in M)t.update(M[g],n.ARRAY_BUFFER)}function f(x){let M=x.index,g=x.attributes.position,y=0;if(g===void 0)return;let b=M!==null?M.array.length:g.array.length/3-1,w=g.count>=65535?ds:da,v=new w(Math.ceil(b/3)*6,1),S=v.array;if(M!==null){let d=M.array;y=M.version;for(let _=0,A=0;_<b;_+=3){let E=d[_+0],T=d[_+1],C=d[_+2];S[A++]=E,S[A++]=T,S[A++]=T,S[A++]=C,S[A++]=C,S[A++]=E}}else{y=g.version;for(let d=0,_=0;d<b;d+=3){let A=d+0,E=d+1,T=d+2;S[_++]=A,S[_++]=E,S[_++]=E,S[_++]=T,S[_++]=T,S[_++]=A}}v.version=y;let p=r.get(x);p&&t.remove(p),r.set(x,v)}function u(x){let M=r.get(x);if(M){let g=x.index;g!==null&&M.version<g.version&&f(x)}else f(x);return r.get(x)}function m(){for(let x in s){let M=s[x].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function Z2(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function l(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*a,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let M=0;for(let g=0;g<m;g++)M+=u[g];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function j2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K2(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let A=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;m===!0&&(w=1),x===!0&&(w=2),M===!0&&(w=3);let v=o.attributes.position.count*w,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let p=new Float32Array(v*S*4*f),d=new fa(p,v,S,f);d.type=ti,d.needsUpdate=!0;let _=w*4;for(let E=0;E<f;E++){let T=g[E],C=y[E],D=b[E],R=v*S*4*E;for(let N=0;N<T.count;N++){let O=N*_;m===!0&&(s.fromBufferAttribute(T,N),p[R+O+0]=s.x,p[R+O+1]=s.y,p[R+O+2]=s.z,p[R+O+3]=0),x===!0&&(s.fromBufferAttribute(C,N),p[R+O+4]=s.x,p[R+O+5]=s.y,p[R+O+6]=s.z,p[R+O+7]=0),M===!0&&(s.fromBufferAttribute(D,N),p[R+O+8]=s.x,p[R+O+9]=s.y,p[R+O+10]=s.z,p[R+O+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new Jt(v,S)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function $2(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Q2={[ch]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function J2(n,t,e,i,s,r){let a=new Tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new be;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,f),m=new Gs(-1,1,1,-1,0,1),x=null,M=null,g=!1,y,b=null,w=[],v=!1;this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),c!==null&&c.setSize(S,p);for(let d=0;d<w.length;d++){let _=w[d];_.setSize&&_.setSize(S,p)}},this.setEffects=function(S){w=S,v=w.length>0&&w[0].isRenderPass===!0;let p=a.width,d=a.height;w.length>0&&o===null&&(o=new Tn(p,d,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(p,d,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&w.some(A=>A.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&l===null&&(l=new ui(p,d),r===!0&&(l.format=ji,l.type=Xs)),a.dispose(),a.depthTexture=_?l:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let A=0;A<w.length;A++){let E=w[A];E.setSize&&E.setSize(p,d),_&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,p){if(g||S.toneMapping===Ei&&w.length===0)return!1;if(b=p,p!==null){let d=p.width,_=p.height;(a.width!==d||a.height!==_)&&this.setSize(d,_)}return v===!1&&S.setRenderTarget(a),y=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(S,p){S.toneMapping=y,g=!0;let d=a,_=o;for(let A=0;A<w.length;A++){let E=w[A];E.enabled!==!1&&(E.render(S,_,d,p),E.needsSwap!==!1&&(d=_,_=_===o?c:o))}if(x!==S.outputColorSpace||M!==S.toneMapping){x=S.outputColorSpace,M=S.toneMapping,f.defines={},le.getTransfer(x)===Se&&(f.defines.SRGB_TRANSFER="");let A=Q2[M];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,S.setRenderTarget(b),S.render(u,m),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ld=new En,Pd=new ui(1,1),Dd=new xa(1),Nd=new fa,Ud=new ko,Fd=new ga,hd=[],fd=[],ud=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function kr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Yc(n,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function sg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;pd.set(i),n.uniformMatrix2fv(this.addr,!1,pd),nn(e,i)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;dd.set(i),n.uniformMatrix3fv(this.addr,!1,dd),nn(e,i)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;ud.set(i),n.uniformMatrix4fv(this.addr,!1,ud),nn(e,i)}}function og(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function Zc(n){return n.version===0&&(n.compareFunction=Sh,n.needsUpdate=!0),n}function mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Zc(Pd):r=Ld,e.setTexture2D(t||r,s)}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ud,s)}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zc(Dd):r=Fd,e.setTextureCube(t||r,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nd,s)}function _g(n){switch(n){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return fg;case 36294:return ug;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return yg}}function vg(n,t){n.uniform1fv(this.addr,t)}function bg(n,t){let e=kr(t,this.size,2);n.uniform2fv(this.addr,e)}function Mg(n,t){let e=kr(t,this.size,3);n.uniform3fv(this.addr,e)}function wg(n,t){let e=kr(t,this.size,4);n.uniform4fv(this.addr,e)}function Sg(n,t){let e=kr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ag(n,t){let e=kr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Eg(n,t){let e=kr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tg(n,t){n.uniform1iv(this.addr,t)}function Rg(n,t){n.uniform2iv(this.addr,t)}function Cg(n,t){n.uniform3iv(this.addr,t)}function Ig(n,t){n.uniform4iv(this.addr,t)}function Lg(n,t){n.uniform1uiv(this.addr,t)}function Pg(n,t){n.uniform2uiv(this.addr,t)}function Dg(n,t){n.uniform3uiv(this.addr,t)}function Ng(n,t){n.uniform4uiv(this.addr,t)}function Ug(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zc(Pd):a=Ld;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fg(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ud,r[a])}function Og(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Zc(Dd):a=Fd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function zg(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function kg(n){switch(n){case 5126:return vg;case 35664:return bg;case 35665:return Mg;case 35666:return wg;case 35674:return Sg;case 35675:return Ag;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Pg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return zg}}var kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kg(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function md(n,t){n.seq.push(t),n.map[t.id]=t}function Bg(n,t,e){let i=n.name,s=i.length;for(Oh.lastIndex=0;;){let r=Oh.exec(i),a=Oh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){md(e,l===void 0?new kh(o,n,t):new Bh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Gh(o),md(e,f)),e=f}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Bg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gg=37297,Hg=0;function Vg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var xd=new te;function Wg(n){le._getMatrix(xd,le.workingColorSpace,n);let t=`mat3( ${xd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case la:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vg(n.getShaderSource(t),o)}else return r}function Xg(n,t){let e=Wg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qg={[ch]:"Linear",[lh]:"Reinhard",[hh]:"Cineon",[fh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[uh]:"Custom"};function Yg(n,t){let e=qg[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new q;function Zg(){le.getLuminanceCoefficients(Xc);let n=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function Kg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $g(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ua(n){return n!==""}function _d(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(n){return n.replace(Qg,Jg)}function Jg(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(n){return n.replace(tx,ex)}function ex(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var nx={[Aa]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function ix(n){return nx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sx={[Ur]:"ENVMAP_MODE_REFRACTION"};function rx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ax={[ic]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function ox(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ax[n.combine]||"ENVMAP_BLENDING_NONE"}function cx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ix(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rx(e),f=ox(e),u=jg(e),m=Kg(r),x=s.createProgram(),M,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ua).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ua).join(`
`),g.length>0&&(g+=`
`)):(M=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),g=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?he.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=Hh(a),a=_d(a,e),a=vd(a,e),o=Hh(o),o=_d(o,e),o=vd(o,e),a=bd(a),o=bd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=y+M+a,w=y+g+o,v=gd(s,s.VERTEX_SHADER,b),S=gd(s,s.FRAGMENT_SHADER,w);s.attachShader(x,v),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function p(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(S)||"",R=T.trim(),N=C.trim(),O=D.trim(),z=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,v,S);else{let U=yd(s,v,"vertex"),k=yd(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+U+`
`+k)}else R!==""?$t("WebGLProgram: Program Info Log:",R):(N===""||O==="")&&(G=!1);G&&(E.diagnostics={runnable:z,programLog:R,vertexShader:{log:N,prefix:M},fragmentShader:{log:O,prefix:g}})}s.deleteShader(v),s.deleteShader(S),d=new Or(s,x),_=$g(s,x)}let d;this.getUniforms=function(){return d===void 0&&p(this),d};let _;this.getAttributes=function(){return _===void 0&&p(this),_};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,Gg)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=S,this}var lx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wh(t),e.set(t,i)),i}},Wh=class{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}};function hx(n){return n===vs||n===La||n===Pa}function fx(n,t,e,i,s,r){let a=new ua,o=new Vh,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return c.add(d),d===0?"uv":`uv${d}`}function x(d,_,A,E,T,C){let D=E.fog,R=T.geometry,N=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=t.get(d.envMap||N,O),G=u[d.type],U=i.precision;d.precision!==null&&(U=i.getMaxPrecision(d.precision),U!==d.precision&&$t("WebGLProgram.getParameters:",d.precision,"not supported, using",U,"instead."));let k=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Y=k!==void 0?k.length:0,j=0;R.morphAttributes.position!==void 0&&(j=1),R.morphAttributes.normal!==void 0&&(j=2),R.morphAttributes.color!==void 0&&(j=3);let et,W,st,pt;if(G){let Nt=Ri[G];et=Nt.vertexShader,W=Nt.fragmentShader}else{et=d.vertexShader,W=d.fragmentShader;let Nt=o.getVertexShaderStage(d),Re=o.getFragmentShaderStage(d);o.update(d,Nt,Re),st=Nt.id,pt=Re.id}let wt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),zt=T.isInstancedMesh===!0,ie=T.isBatchedMesh===!0,I=!!d.map,V=!!d.matcap,J=!!z,Z=J&&z.isPMREMTexture===!0,$=!!d.aoMap,lt=!!d.lightMap,gt=!!d.bumpMap&&d.wireframe===!1,rt=!!d.normalMap,xt=!!d.displacementMap,mt=!!d.emissiveMap,dt=!!d.metalnessMap,at=!!d.roughnessMap,At=d.anisotropy>0,B=d.clearcoat>0,kt=d.diffuseRoughness>0,vt=d.dispersion>0,Xt=d.retroreflectivity>0,yt=d.iridescence>0,fe=d.sheen>0,Dt=d.transmission>0,Gt=At&&!!d.anisotropyMap,F=B&&!!d.clearcoatMap,L=B&&!!d.clearcoatNormalMap,K=B&&!!d.clearcoatRoughnessMap,_t=kt&&!!d.diffuseRoughnessMap,ut=yt&&!!d.iridescenceMap,Et=yt&&!!d.iridescenceThicknessMap,Lt=fe&&!!d.sheenColorMap,ct=fe&&!!d.sheenRoughnessMap,ht=!!d.specularMap,Rt=!!d.specularColorMap,H=!!d.specularIntensityMap,ft=Dt&&!!d.transmissionMap,ot=Dt&&!!d.thicknessMap,Ct=!!d.gradientMap,St=!!d.alphaMap,Tt=d.alphaTest>0,qt=!!d.alphaHash,ce=!!d.extensions,Mt=Ei;d.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let jt=Z?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,re={shaderID:G,shaderType:d.type,shaderName:d.name,vertexShader:et,fragmentShader:W,defines:d.defines,customVertexShaderID:st,customFragmentShaderID:pt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:U,batching:ie,batchingColor:ie&&T._colorsTexture!==null,instancing:zt,instancingColor:zt&&T.instanceColor!==null,instancingMorph:zt&&T.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:I,matcap:V,envMap:J,envMapMode:J&&z.mapping,envMapPMREM:Z,envMapMaxLod:Z?jt.length-1:null,envMapSize:Z?jt[0].width:null,aoMap:$,lightMap:lt,bumpMap:gt,normalMap:rt,displacementMap:xt,emissiveMap:mt,normalMapObjectSpace:rt&&d.normalMapType===Vu,normalMapTangentSpace:rt&&d.normalMapType===Vc,packedNormalMap:rt&&d.normalMapType===Vc&&hx(d.normalMap.format),metalnessMap:dt,roughnessMap:at,anisotropy:At,anisotropyMap:Gt,clearcoat:B,clearcoatMap:F,clearcoatNormalMap:L,clearcoatRoughnessMap:K,diffuseRoughness:kt,diffuseRoughnessMap:_t,dispersion:vt,retroreflection:Xt,iridescence:yt,iridescenceMap:ut,iridescenceThicknessMap:Et,sheen:fe,sheenColorMap:Lt,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:Rt,specularIntensityMap:H,transmission:Dt,transmissionMap:ft,thicknessMap:ot,gradientMap:Ct,opaque:d.transparent===!1&&d.blending===Nr&&d.alphaToCoverage===!1,alphaMap:St,alphaTest:Tt,alphaHash:qt,combine:d.combine,mapUv:I&&m(d.map.channel),aoMapUv:$&&m(d.aoMap.channel),lightMapUv:lt&&m(d.lightMap.channel),bumpMapUv:gt&&m(d.bumpMap.channel),normalMapUv:rt&&m(d.normalMap.channel),displacementMapUv:xt&&m(d.displacementMap.channel),emissiveMapUv:mt&&m(d.emissiveMap.channel),metalnessMapUv:dt&&m(d.metalnessMap.channel),roughnessMapUv:at&&m(d.roughnessMap.channel),anisotropyMapUv:Gt&&m(d.anisotropyMap.channel),clearcoatMapUv:F&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:L&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:ct&&m(d.sheenRoughnessMap.channel),specularMapUv:ht&&m(d.specularMap.channel),specularColorMapUv:Rt&&m(d.specularColorMap.channel),specularIntensityMapUv:H&&m(d.specularIntensityMap.channel),transmissionMapUv:ft&&m(d.transmissionMap.channel),thicknessMapUv:ot&&m(d.thicknessMap.channel),alphaMapUv:St&&m(d.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(rt||At),vertexNormals:!!R.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!R.attributes.uv&&(I||St),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||R.attributes.normal===void 0&&rt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:j,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:I&&d.map.isVideoTexture===!0&&le.getTransfer(d.map.colorSpace)===Se,decodeVideoTextureEmissive:mt&&d.emissiveMap.isVideoTexture===!0&&le.getTransfer(d.emissiveMap.colorSpace)===Se,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ai,flipSided:d.side===Cn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ce&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&d.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function M(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let A in d.defines)_.push(A),_.push(d.defines[A]);return d.isRawShaderMaterial===!1&&(g(_,d),y(_,d),_.push(n.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()}function g(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbes),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function y(d,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let _=u[d.type],A;if(_){let E=Ri[_];A=id.clone(E.uniforms)}else A=d.uniforms;return A}function w(d,_){let A=h.get(_);return A!==void 0?++A.usedTimes:(A=new cx(n,_,d,s),l.push(A),h.set(_,A)),A}function v(d){if(--d.usedTimes===0){let _=l.indexOf(d);l[_]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function S(d){o.remove(d)}function p(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:b,acquireProgram:w,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:p}}function ux(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function wd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,M,g,y){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:y},n[t]=b):(b.id=u.id,b.object=u,b.geometry=m,b.material=x,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=g,b.group=y),t++,b}function c(u,m,x,M,g,y,b){b.reversedDepth===!0&&(g=-g);let w=o(u,m,x,M,g,y);x.transmission>0?i.push(w):x.transparent===!0?s.push(w):e.push(w)}function l(u,m,x,M,g,y){let b=o(u,m,x,M,g,y);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,m){e.length>1&&e.sort(u||dx),i.length>1&&i.sort(m||wd),s.length>1&&s.sort(m||wd)}function f(){for(let u=t,m=n.length;u<m;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function px(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Sd,n.set(i,[a])):s>=r.length?(a=new Sd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Ot};break;case"SpotLight":e={position:new q,direction:new q,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function gx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xx=0;function yx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _x(n){let t=new mx,e=gx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let s=new q,r=new ue,a=new ue;function o(l){let h=0,f=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let m=0,x=0,M=0,g=0,y=0,b=0,w=0,v=0,S=0,p=0,d=0,_=0,A=0,E=0;l.sort(yx);for(let C=0,D=l.length;C<D;C++){let R=l[C],N=R.color,O=R.intensity,z=R.distance,G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===vs?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*O,f+=N.g*O,u+=N.b*O;else if(R.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(R.sh.coefficients[U],O);E++}else if(R.isSunLight){let U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,Y=e.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[x]=Y,i.sunShadowMap[x]=G;let j=k.getViewportCount();for(let et=0;et<j;et++)i.sunShadowMatrix[M+et]=k.getMatrix(et),i.sunShadowCascade[M+et]=k._cascadeData[et];M+=j,x++}i.sun[m]=U,m++}else if(R.isDirectionalLight){let U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,Y=e.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=R.shadow.matrix,S++}i.directional[g]=U,g++}else if(R.isSpotLight){let U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(N).multiplyScalar(O),U.distance=z,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,i.spot[b]=U;let k=R.shadow;if(R.map&&(i.spotLightMap[_]=R.map,_++,k.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[b]=k.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,i.spotShadow[b]=Y,i.spotShadowMap[b]=G,d++}b++}else if(R.isRectAreaLight){let U=t.get(R);U.color.copy(N).multiplyScalar(O),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),i.rectArea[w]=U,w++}else if(R.isPointLight){let U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){let k=R.shadow,Y=e.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,i.pointShadow[y]=Y,i.pointShadowMap[y]=G,i.pointShadowMatrix[y]=R.shadow.matrix,p++}i.point[y]=U,y++}else if(R.isHemisphereLight){let U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(O),U.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[v]=U,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;(T.sunLength!==m||T.directionalLength!==g||T.pointLength!==y||T.spotLength!==b||T.rectAreaLength!==w||T.hemiLength!==v||T.numSunShadows!==x||T.numDirectionalShadows!==S||T.numPointShadows!==p||T.numSpotShadows!==d||T.numSpotMaps!==_||T.numLightProbes!==E)&&(i.sun.length=m,i.directional.length=g,i.spot.length=b,i.rectArea.length=w,i.point.length=y,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=p,i.pointShadowMap.length=p,i.pointShadowMatrix.length=p,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,T.sunLength=m,T.directionalLength=g,T.pointLength=y,T.spotLength=b,T.rectAreaLength=w,T.hemiLength=v,T.numSunShadows=x,T.numDirectionalShadows=S,T.numPointShadows=p,T.numSpotShadows=d,T.numSpotMaps=_,T.numLightProbes=E,i.version=xx++)}function c(l,h){let f=0,u=0,m=0,x=0,M=0,g=0,y=h.matrixWorldInverse;for(let b=0,w=l.length;b<w;b++){let v=l[b];if(v.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(y),f++}else if(v.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(y),u++}else if(v.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(y),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(y),x++}else if(v.isRectAreaLight){let S=i.rectArea[M];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(y),a.identity(),r.copy(v.matrixWorld),r.premultiply(y),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(y),m++}else if(v.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(y),g++}}}return{setup:o,setupView:c,state:i}}function Ad(n){let t=new _x(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function vx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ad(n),t.set(s,[o])):r>=a.length?(o=new Ad(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`,wx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Sx=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Ed=new ue,Na=new q,zh=new q;function Ax(n,t,e){let i=new ps,s=new Jt,r=new Jt,a=new ge,o=new Vo,c=new Wo,l={},h=e.maxTextureSize,f={[_s]:Cn,[Cn]:_s,[Ai]:Ai},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:bx,fragmentShader:Mx}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new be;x.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new se(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let y=this.type;this.render=function(p,d,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||p.length===0)return;this.type===wu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Vs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=y!==this.type;D&&d.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=p.length;R<N;R++){let O=p[R],z=O.shadow;if(z===void 0){$t("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let G=z.getFrameExtents();s.multiply(G),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,z.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=U,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Dr){if(O.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Tn(s.x,s.y,{format:vs,type:mi,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new ui(s.x,s.y,ti),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=Hi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ae,z.map.depthTexture.magFilter=Ae}else O.isPointLight?(z.map=new Fa(s.x),z.map.depthTexture=new xa(s.x,Gn)):(z.map=new Tn(s.x,s.y),z.map.depthTexture=new ui(s.x,s.y,Gn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=Hi,this.type===Aa?(z.map.depthTexture.compareFunction=U?wh:Mh,z.map.depthTexture.minFilter=Ke,z.map.depthTexture.magFilter=Ke):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ae,z.map.depthTexture.magFilter=Ae);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,_);let Y=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let j=0;j<k;j++){let et=z.getCamera(j);if(O.isPointLight){let W=z.camera,st=z.matrix,pt=O.distance||W.far;pt!==W.far&&(W.far=pt,W.updateProjectionMatrix()),Na.setFromMatrixPosition(O.matrixWorld),W.position.copy(Na),zh.copy(W.position),zh.add(wx[j]),W.up.copy(Sx[j]),W.lookAt(zh),W.updateMatrixWorld(),st.makeTranslation(-Na.x,-Na.y,-Na.z),Ed.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ed,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,j),n.clear();else{j===0&&(n.setRenderTarget(z.map),n.clear());let W=z.getViewport(j);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(a)}i=z.getFrustum(j),v(d,_,et,O,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Dr&&b(z,_),z.needsUpdate=!1}y=this.type,g.needsUpdate=!1,n.setRenderTarget(A,E,T)};function b(p,d){let _=t.update(M);u.defines.VSM_SAMPLES!==p.blurSamples&&(u.defines.VSM_SAMPLES=p.blurSamples,m.defines.VSM_SAMPLES=p.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),p.mapPass===null?p.mapPass=new Tn(s.x,s.y,{format:vs,type:mi}):(p.mapPass.width!==p.map.width||p.mapPass.height!==p.map.height)&&p.mapPass.setSize(p.map.width,p.map.height),u.uniforms.shadow_pass.value=p.map.depthTexture,u.uniforms.resolution.value.set(p.map.width,p.map.height),u.uniforms.radius.value=p.radius,n.setRenderTarget(p.mapPass),n.clear(),n.renderBufferDirect(d,null,_,u,M,null),m.uniforms.shadow_pass.value=p.mapPass.texture,m.uniforms.resolution.value.set(p.map.width,p.map.height),m.uniforms.radius.value=p.radius,n.setRenderTarget(p.map),n.clear(),n.renderBufferDirect(d,null,_,m,M,null)}function w(p,d,_,A){let E=null,T=_.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(T!==void 0)E=T;else if(E=_.isPointLight===!0?c:o,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let C=E.uuid,D=d.uuid,R=l[C];R===void 0&&(R={},l[C]=R);let N=R[D];N===void 0&&(N=E.clone(),R[D]=N,d.addEventListener("dispose",S)),E=N}if(E.visible=d.visible,E.wireframe=d.wireframe,A===Dr?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:f[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=n.properties.get(E);C.light=_}return E}function v(p,d,_,A,E,T){if(p.visible===!1)return;if(p.layers.test(E)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&T===Dr)&&(!p.frustumCulled||p.intersectsFrustum(i))){p.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,p.matrixWorld);let R=t.update(p),N=p.material;if(Array.isArray(N)){let O=R.groups;for(let z=0,G=O.length;z<G;z++){let U=O[z],k=N[U.materialIndex];if(k&&k.visible){let Y=w(p,k,A,T);p.onBeforeShadow(n,p,d,_,R,Y,U),n.renderBufferDirect(_,null,R,Y,p,U),p.onAfterShadow(n,p,d,_,R,Y,U)}}}else if(N.visible){let O=w(p,N,A,T);p.onBeforeShadow(n,p,d,_,R,O,null),n.renderBufferDirect(_,null,R,O,p,null),p.onAfterShadow(n,p,d,_,R,O,null)}}let D=p.children;for(let R=0,N=D.length;R<N;R++)v(D[R],d,_,A,E,T)}function S(p){p.target.removeEventListener("dispose",S);for(let _ in l){let A=l[_],E=p.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Ex(n,t){function e(){let H=!1,ft=new ge,ot=null,Ct=new ge(0,0,0,0);return{setMask:function(St){ot!==St&&!H&&(n.colorMask(St,St,St,St),ot=St)},setLocked:function(St){H=St},setClear:function(St,Tt,qt,ce,Mt){Mt===!0&&(St*=ce,Tt*=ce,qt*=ce),ft.set(St,Tt,qt,ce),Ct.equals(ft)===!1&&(n.clearColor(St,Tt,qt,ce),Ct.copy(ft))},reset:function(){H=!1,ot=null,Ct.set(-1,0,0,0)}}}function i(){let H=!1,ft=!1,ot=null,Ct=null,St=null;return{setReversed:function(Tt){if(ft!==Tt){let qt=t.get("EXT_clip_control");Tt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ft=Tt;let ce=St;St=null,this.setClear(ce)}},getReversed:function(){return ft},setTest:function(Tt){Tt?bt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Tt){ot!==Tt&&!H&&(n.depthMask(Tt),ot=Tt)},setFunc:function(Tt){if(ft&&(Tt=td[Tt]),Ct!==Tt){switch(Tt){case To:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Co:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case Io:n.depthFunc(n.EQUAL);break;case Lo:n.depthFunc(n.GEQUAL);break;case Er:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=Tt}},setLocked:function(Tt){H=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,ft&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){H=!1,ot=null,Ct=null,St=null,ft=!1}}}function s(){let H=!1,ft=null,ot=null,Ct=null,St=null,Tt=null,qt=null,ce=null,Mt=null;return{setTest:function(jt){H||(jt?bt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(jt){ft!==jt&&!H&&(n.stencilMask(jt),ft=jt)},setFunc:function(jt,re,Nt){(ot!==jt||Ct!==re||St!==Nt)&&(n.stencilFunc(jt,re,Nt),ot=jt,Ct=re,St=Nt)},setOp:function(jt,re,Nt){(Tt!==jt||qt!==re||ce!==Nt)&&(n.stencilOp(jt,re,Nt),Tt=jt,qt=re,ce=Nt)},setLocked:function(jt){H=jt},setClear:function(jt){Mt!==jt&&(n.clearStencil(jt),Mt=jt)},reset:function(){H=!1,ft=null,ot=null,Ct=null,St=null,Tt=null,qt=null,ce=null,Mt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,x=[],M=null,g=!1,y=null,b=null,w=null,v=null,S=null,p=null,d=null,_=new Ot(0,0,0),A=0,E=!1,T=null,C=null,D=null,R=null,N=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,G=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=G>=2);let k=null,Y={},j=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),W=new ge().fromArray(j),st=new ge().fromArray(et);function pt(H,ft,ot,Ct){let St=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(H,Tt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<ot;qt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(ft+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Tt}let wt={};wt[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(n.DEPTH_TEST),a.setFunc(Ar),gt(!1),rt(sh),bt(n.CULL_FACE),$(Vs);function bt(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function zt(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function ie(H,ft){return u[H]!==ft?(n.bindFramebuffer(H,ft),u[H]=ft,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function I(H,ft){let ot=x,Ct=!1;if(H){ot=m.get(ft),ot===void 0&&(ot=[],m.set(ft,ot));let St=H.textures;if(ot.length!==St.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,qt=St.length;Tt<qt;Tt++)ot[Tt]=n.COLOR_ATTACHMENT0+Tt;ot.length=St.length,Ct=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(ot)}function V(H){return M!==H?(n.useProgram(H),M=H,!0):!1}let J={[gn]:n.FUNC_ADD,[Su]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};J[Eu]=n.MIN,J[Tu]=n.MAX;let Z={[Jn]:n.ZERO,[Dn]:n.ONE,[Ru]:n.SRC_COLOR,[Bn]:n.SRC_ALPHA,[Nu]:n.SRC_ALPHA_SATURATE,[Pu]:n.DST_COLOR,[Iu]:n.DST_ALPHA,[Cu]:n.ONE_MINUS_SRC_COLOR,[di]:n.ONE_MINUS_SRC_ALPHA,[Du]:n.ONE_MINUS_DST_COLOR,[Lu]:n.ONE_MINUS_DST_ALPHA,[Uu]:n.CONSTANT_COLOR,[Fu]:n.ONE_MINUS_CONSTANT_COLOR,[Ou]:n.CONSTANT_ALPHA,[zu]:n.ONE_MINUS_CONSTANT_ALPHA};function $(H,ft,ot,Ct,St,Tt,qt,ce,Mt,jt){if(H===Vs){g===!0&&(zt(n.BLEND),g=!1);return}if(g===!1&&(bt(n.BLEND),g=!0),H!==Qn){if(H!==y||jt!==E){if((b!==gn||S!==gn)&&(n.blendEquation(n.FUNC_ADD),b=gn,S=gn),jt)switch(H){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFunc(n.ONE,n.ONE);break;case ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",H);break}else switch(H){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ah:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",H);break}w=null,v=null,p=null,d=null,_.set(0,0,0),A=0,y=H,E=jt}return}St=St||ft,Tt=Tt||ot,qt=qt||Ct,(ft!==b||St!==S)&&(n.blendEquationSeparate(J[ft],J[St]),b=ft,S=St),(ot!==w||Ct!==v||Tt!==p||qt!==d)&&(n.blendFuncSeparate(Z[ot],Z[Ct],Z[Tt],Z[qt]),w=ot,v=Ct,p=Tt,d=qt),(ce.equals(_)===!1||Mt!==A)&&(n.blendColor(ce.r,ce.g,ce.b,Mt),_.copy(ce),A=Mt),y=H,E=!1}function lt(H,ft){H.side===Ai?zt(n.CULL_FACE):bt(n.CULL_FACE);let ot=H.side===Cn;ft&&(ot=!ot),gt(ot),H.blending===Nr&&H.transparent===!1?$(Vs):$(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ct=H.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),mt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(H){T!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),T=H)}function rt(H){H!==bu?(bt(n.CULL_FACE),H!==C&&(H===sh?n.cullFace(n.BACK):H===Mu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),C=H}function xt(H){H!==D&&(z&&n.lineWidth(H),D=H)}function mt(H,ft,ot){H?(bt(n.POLYGON_OFFSET_FILL),(R!==ft||N!==ot)&&(R=ft,N=ot,a.getReversed()&&(ft=-ft,ot=-ot),n.polygonOffset(ft,ot))):zt(n.POLYGON_OFFSET_FILL)}function dt(H){H?bt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function at(H){H===void 0&&(H=n.TEXTURE0+O-1),k!==H&&(n.activeTexture(H),k=H)}function At(H,ft,ot){ot===void 0&&(k===null?ot=n.TEXTURE0+O-1:ot=k);let Ct=Y[ot];Ct===void 0&&(Ct={type:void 0,texture:void 0},Y[ot]=Ct),(Ct.type!==H||Ct.texture!==ft)&&(k!==ot&&(n.activeTexture(ot),k=ot),n.bindTexture(H,ft||wt[H]),Ct.type=H,Ct.texture=ft)}function B(){let H=Y[k];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function kt(){try{n.compressedTexImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function vt(){try{n.compressedTexImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function Xt(){try{n.texSubImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function yt(){try{n.texSubImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function fe(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function Gt(){try{n.texStorage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function F(){try{n.texStorage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function L(){try{n.texImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function K(){try{n.texImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function _t(H){return f[H]!==void 0?f[H]:n.getParameter(H)}function ut(H,ft){f[H]!==ft&&(n.pixelStorei(H,ft),f[H]=ft)}function Et(H){W.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),W.copy(H))}function Lt(H){st.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),st.copy(H))}function ct(H,ft){let ot=l.get(ft);ot===void 0&&(ot=new WeakMap,l.set(ft,ot));let Ct=ot.get(H);Ct===void 0&&(Ct=n.getUniformBlockIndex(ft,H.name),n.uniformBlockBinding(ft,Ct,Ct),ot.set(H,Ct))}function ht(H,ft,ot){let St=l.get(ft).get(H);c[St]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,ot),c[St]=ot)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},k=null,Y={},u={},c={},m=new WeakMap,x=[],M=null,g=!1,y=null,b=null,w=null,v=null,S=null,p=null,d=null,_=new Ot(0,0,0),A=0,E=!1,T=null,C=null,D=null,R=null,N=null,W.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:zt,bindFramebuffer:ie,drawBuffers:I,useProgram:V,setBlending:$,setMaterial:lt,setFlipSided:gt,setCullFace:rt,setLineWidth:xt,setPolygonOffset:mt,setScissorTest:dt,activeTexture:at,bindTexture:At,unbindTexture:B,compressedTexImage2D:kt,compressedTexImage3D:vt,texImage2D:L,texImage3D:K,pixelStorei:ut,getParameter:_t,updateUBOMapping:ct,uniformBlockBinding:ht,texStorage2D:Gt,texStorage3D:F,texSubImage2D:Xt,texSubImage3D:yt,compressedTexSubImage2D:fe,compressedTexSubImage3D:Dt,scissor:Et,viewport:Lt,reset:Rt}}function Tx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,f=new Set,u,m=new WeakMap,x=new Set,M=new FinalizationRegistry(F=>x.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,L){return g?new OffscreenCanvas(F,L):ha("canvas")}function b(F,L,K){let _t=1,ut=Gt(F);if((ut.width>K||ut.height>K)&&(_t=K/Math.max(ut.width,ut.height)),_t<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Et=Math.floor(_t*ut.width),Lt=Math.floor(_t*ut.height);u===void 0&&(u=y(Et,Lt));let ct=L?y(Et,Lt):u;return ct.width=Et,ct.height=Lt,ct.getContext("2d").drawImage(F,0,0,Et,Lt),$t("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Et+"x"+Lt+")."),ct}else return"data"in F&&$t("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),F;return F}function w(F){return F.generateMipmaps}function v(F){n.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function p(F,L,K,_t,ut,Et=!1){if(F!==null){if(n[F]!==void 0)return n[F];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Lt;_t&&(Lt=t.get("EXT_texture_norm16"),Lt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=L;if(L===n.RED&&(K===n.FLOAT&&(ct=n.R32F),K===n.HALF_FLOAT&&(ct=n.R16F),K===n.UNSIGNED_BYTE&&(ct=n.R8),K===n.UNSIGNED_SHORT&&Lt&&(ct=Lt.R16_EXT),K===n.SHORT&&Lt&&(ct=Lt.R16_SNORM_EXT)),L===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ct=n.R8UI),K===n.UNSIGNED_SHORT&&(ct=n.R16UI),K===n.UNSIGNED_INT&&(ct=n.R32UI),K===n.BYTE&&(ct=n.R8I),K===n.SHORT&&(ct=n.R16I),K===n.INT&&(ct=n.R32I)),L===n.RG&&(K===n.FLOAT&&(ct=n.RG32F),K===n.HALF_FLOAT&&(ct=n.RG16F),K===n.UNSIGNED_BYTE&&(ct=n.RG8),K===n.UNSIGNED_SHORT&&Lt&&(ct=Lt.RG16_EXT),K===n.SHORT&&Lt&&(ct=Lt.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ct=n.RG8UI),K===n.UNSIGNED_SHORT&&(ct=n.RG16UI),K===n.UNSIGNED_INT&&(ct=n.RG32UI),K===n.BYTE&&(ct=n.RG8I),K===n.SHORT&&(ct=n.RG16I),K===n.INT&&(ct=n.RG32I)),L===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),K===n.UNSIGNED_INT&&(ct=n.RGB32UI),K===n.BYTE&&(ct=n.RGB8I),K===n.SHORT&&(ct=n.RGB16I),K===n.INT&&(ct=n.RGB32I)),L===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),K===n.UNSIGNED_INT&&(ct=n.RGBA32UI),K===n.BYTE&&(ct=n.RGBA8I),K===n.SHORT&&(ct=n.RGBA16I),K===n.INT&&(ct=n.RGBA32I)),L===n.RGB&&(K===n.UNSIGNED_SHORT&&Lt&&(ct=Lt.RGB16_EXT),K===n.SHORT&&Lt&&(ct=Lt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),L===n.RGBA){let ht=Et?la:le.getTransfer(ut);K===n.FLOAT&&(ct=n.RGBA32F),K===n.HALF_FLOAT&&(ct=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ct=ht===Se?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Lt&&(ct=Lt.RGBA16_EXT),K===n.SHORT&&Lt&&(ct=Lt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function d(F,L){let K;return F?L===null||L===Gn||L===Xs?K=n.DEPTH24_STENCIL8:L===ti?K=n.DEPTH32F_STENCIL8:L===Fr&&(K=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Gn||L===Xs?K=n.DEPTH_COMPONENT24:L===ti?K=n.DEPTH_COMPONENT32F:L===Fr&&(K=n.DEPTH_COMPONENT16),K}function _(F,L){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ae&&F.minFilter!==Ke?Math.log2(Math.max(L.width,L.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?L.mipmaps.length:1}function A(F){let L=new WeakRef(F);i.get(F).__ref=L,x.add(L),M.register(F,L,L)}function E(F){let L=i.get(F).__ref;L!==void 0&&(x.delete(L),M.unregister(L))}function T(F){D(F.target)}function C(F){R(F.target)}function D(F){F.removeEventListener("dispose",T),E(F),O(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function R(F){F.removeEventListener("dispose",C),E(F),G(F)}function N(){for(let F of x){let L=F.deref();L!==void 0&&(L.isRenderTarget===!0?R(L):D(L))}x.clear(),f.clear()}function O(F){let L=i.get(F);if(L.__webglInit===void 0)return;let K=F.source,_t=m.get(K);if(_t){let ut=_t[L.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&z(F),Object.keys(_t).length===0&&m.delete(K)}i.remove(F)}function z(F){let L=i.get(F);n.deleteTexture(L.__webglTexture);let K=F.source,_t=m.get(K);delete _t[L.__cacheKey],a.memory.textures--}function G(F){let L=i.get(F);L.__depthDisposeCallback&&L.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&D(K),F.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(L.__webglFramebuffer[ut]))for(let Et=0;Et<L.__webglFramebuffer[ut].length;Et++)n.deleteFramebuffer(L.__webglFramebuffer[ut][Et]);else n.deleteFramebuffer(L.__webglFramebuffer[ut]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[ut])}else{if(Array.isArray(L.__webglFramebuffer))for(let ut=0;ut<L.__webglFramebuffer.length;ut++)n.deleteFramebuffer(L.__webglFramebuffer[ut]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ut=0;ut<L.__webglColorRenderbuffer.length;ut++)L.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[ut]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let _t=F.textures;for(let ut=0,Et=_t.length;ut<Et;ut++){let Lt=i.get(_t[ut]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(_t[ut])}i.remove(F)}let U=0;function k(){U=0}function Y(){return U}function j(F){U=F}function et(){let F=U;return F>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,F}function W(F){let L=[];return L.push(F.wrapS),L.push(F.wrapT),L.push(F.wrapR||0),L.push(F.magFilter),L.push(F.minFilter),L.push(F.anisotropy),L.push(F.internalFormat),L.push(F.format),L.push(F.type),L.push(F.generateMipmaps),L.push(F.mipmapsAutoUpdate),L.push(F.premultiplyAlpha),L.push(F.flipY),L.push(F.unpackAlignment),L.push(F.colorSpace),L.join()}function st(F,L){let K=i.get(F);if(F.isVideoTexture&&fe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let _t=F.image;if(_t===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(K,F,L);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+L)}function pt(F,L){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){lt(K,F,L);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+L)}function wt(F,L){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){lt(K,F,L);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+L)}function bt(F,L){let K=i.get(F);if(F.version>0&&K.__version!==F.version){gt(K,F,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+L)}let zt={[Do]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[No]:n.MIRRORED_REPEAT},ie={[Ae]:n.NEAREST,[Gu]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[ac]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},I={[Xu]:n.NEVER,[Sh]:n.ALWAYS,[qu]:n.LESS,[Mh]:n.LEQUAL,[Yu]:n.EQUAL,[wh]:n.GEQUAL,[Zu]:n.GREATER,[ju]:n.NOTEQUAL};function V(F,L){if(L.type===ti&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Ke||L.magFilter===ac||L.magFilter===Ea||L.magFilter===pi||L.minFilter===Ke||L.minFilter===ac||L.minFilter===Ea||L.minFilter===pi)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,zt[L.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,zt[L.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,zt[L.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,ie[L.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,ie[L.minFilter]),L.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,I[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ae||L.minFilter!==Ea&&L.minFilter!==pi||L.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function J(F,L){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,L.addEventListener("dispose",T),A(L));let _t=L.source,ut=m.get(_t);ut===void 0&&(ut={},m.set(_t,ut));let Et=W(L);if(Et!==F.__cacheKey){ut[Et]===void 0&&(ut[Et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ut[Et].usedTimes++;let Lt=ut[F.__cacheKey];Lt!==void 0&&(ut[F.__cacheKey].usedTimes--,Lt.usedTimes===0&&z(L)),F.__cacheKey=Et,F.__webglTexture=ut[Et].texture}return K}function Z(F,L,K){return Math.floor(Math.floor(F/K)/L)}function $(F,L,K,_t){let Et=F.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,K,_t,L.data);else{Et.sort((H,ft)=>H.start-ft.start);let Lt=0;for(let H=1;H<Et.length;H++){let ft=Et[Lt],ot=Et[H],Ct=ft.start+ft.count,St=Z(ot.start,L.width,4),Tt=Z(ft.start,L.width,4);ot.start<=Ct+1&&St===Tt&&Z(ot.start+ot.count-1,L.width,4)===St?ft.count=Math.max(ft.count,ot.start+ot.count-ft.start):(++Lt,Et[Lt]=ot)}Et.length=Lt+1;let ct=e.getParameter(n.UNPACK_ROW_LENGTH),ht=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let H=0,ft=Et.length;H<ft;H++){let ot=Et[H],Ct=Math.floor(ot.start/4),St=Math.ceil(ot.count/4),Tt=Ct%L.width,qt=Math.floor(Ct/L.width),ce=St,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,Tt,qt,ce,Mt,K,_t,L.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ct),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function lt(F,L,K){let _t=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(_t=n.TEXTURE_3D);let ut=J(F,L),Et=L.source;e.bindTexture(_t,F.__webglTexture,n.TEXTURE0+K);let Lt=i.get(Et);if(Et.version!==Lt.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Mt=le.getPrimaries(le.workingColorSpace),jt=L.colorSpace===fn?null:le.getPrimaries(L.colorSpace),re=L.colorSpace===fn||Mt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let ht=b(L.image,!1,s.maxTextureSize);ht=Dt(L,ht);let Rt=r.convert(L.format,L.colorSpace),H=r.convert(L.type),ft=p(L.internalFormat,Rt,H,L.normalized,L.colorSpace,L.isVideoTexture);V(_t,L);let ot,Ct=L.mipmaps,St=L.isVideoTexture!==!0,Tt=Lt.__version===void 0||ut===!0,qt=Et.dataReady,ce=_(L,ht);if(L.isDepthTexture)ft=d(L.format===ji,L.type),Tt&&(St?e.texStorage2D(n.TEXTURE_2D,1,ft,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,ft,ht.width,ht.height,0,Rt,H,null));else if(L.isDataTexture)if(Ct.length>0){St&&Tt&&e.texStorage2D(n.TEXTURE_2D,ce,ft,Ct[0].width,Ct[0].height);for(let Mt=0,jt=Ct.length;Mt<jt;Mt++)ot=Ct[Mt],St?qt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Rt,H,ot.data):e.texImage2D(n.TEXTURE_2D,Mt,ft,ot.width,ot.height,0,Rt,H,ot.data);L.generateMipmaps=!1}else St?(Tt&&e.texStorage2D(n.TEXTURE_2D,ce,ft,ht.width,ht.height),qt&&$(L,ht,Rt,H)):e.texImage2D(n.TEXTURE_2D,0,ft,ht.width,ht.height,0,Rt,H,ht.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){St&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ft,Ct[0].width,Ct[0].height,ht.depth);for(let Mt=0,jt=Ct.length;Mt<jt;Mt++)if(ot=Ct[Mt],L.format!==Hn)if(Rt!==null)if(St){if(qt)if(L.layerUpdates.size>0){let re=Lh(ot.width,ot.height,L.format,L.type);for(let Nt of L.layerUpdates){let Re=ot.data.subarray(Nt*re/ot.data.BYTES_PER_ELEMENT,(Nt+1)*re/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Nt,ot.width,ot.height,1,Rt,Re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ht.depth,Rt,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,ft,ot.width,ot.height,ht.depth,0,ot.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ht.depth,Rt,H,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,ft,ot.width,ot.height,ht.depth,0,Rt,H,ot.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{St&&Tt&&e.texStorage2D(n.TEXTURE_2D,ce,ft,Ct[0].width,Ct[0].height);for(let Mt=0,jt=Ct.length;Mt<jt;Mt++)ot=Ct[Mt],L.format!==Hn?Rt!==null?St?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Rt,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,ft,ot.width,ot.height,0,ot.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?qt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Rt,H,ot.data):e.texImage2D(n.TEXTURE_2D,Mt,ft,ot.width,ot.height,0,Rt,H,ot.data)}else if(L.isDataArrayTexture)if(St){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ft,ht.width,ht.height,ht.depth),qt)if(L.layerUpdates.size>0){let Mt=Lh(ht.width,ht.height,L.format,L.type);for(let jt of L.layerUpdates){let re=ht.data.subarray(jt*Mt/ht.data.BYTES_PER_ELEMENT,(jt+1)*Mt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,ht.width,ht.height,1,Rt,H,re)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Rt,H,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,ht.width,ht.height,ht.depth,0,Rt,H,ht.data);else if(L.isData3DTexture)St?(Tt&&e.texStorage3D(n.TEXTURE_3D,ce,ft,ht.width,ht.height,ht.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Rt,H,ht.data)):e.texImage3D(n.TEXTURE_3D,0,ft,ht.width,ht.height,ht.depth,0,Rt,H,ht.data);else if(L.isFramebufferTexture){if(Tt)if(St)e.texStorage2D(n.TEXTURE_2D,ce,ft,ht.width,ht.height);else{let Mt=ht.width,jt=ht.height;for(let re=0;re<ce;re++)e.texImage2D(n.TEXTURE_2D,re,ft,Mt,jt,0,Rt,H,null),Mt>>=1,jt>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in n){let Mt=n.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),ht.parentNode!==Mt){Mt.appendChild(ht),f.add(L),Mt.onpaint=jt=>{let re=jt.changedElements;for(let Nt of f)re.includes(Nt.image)&&(Nt.needsUpdate=!0)},Mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ht);else{let re=n.RGBA,Nt=n.RGBA,Re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,re,Nt,Re,ht)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(St&&Tt){let Mt=Gt(Ct[0]);e.texStorage2D(n.TEXTURE_2D,ce,ft,Mt.width,Mt.height)}for(let Mt=0,jt=Ct.length;Mt<jt;Mt++)ot=Ct[Mt],St?qt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Rt,H,ot):e.texImage2D(n.TEXTURE_2D,Mt,ft,Rt,H,ot);L.generateMipmaps=!1}else if(St){if(Tt){let Mt=Gt(ht);e.texStorage2D(n.TEXTURE_2D,ce,ft,Mt.width,Mt.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,H,ht)}else e.texImage2D(n.TEXTURE_2D,0,ft,Rt,H,ht);w(L)&&L.mipmapsAutoUpdate===!0&&v(_t),Lt.__version=Et.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function gt(F,L,K){if(L.image.length!==6)return;let _t=J(F,L),ut=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+K);let Et=i.get(ut);if(ut.version!==Et.__version||_t===!0){e.activeTexture(n.TEXTURE0+K);let Lt=le.getPrimaries(le.workingColorSpace),ct=L.colorSpace===fn?null:le.getPrimaries(L.colorSpace),ht=L.colorSpace===fn||Lt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Rt=L.isCompressedTexture||L.image[0].isCompressedTexture,H=L.image[0]&&L.image[0].isDataTexture,ft=[];for(let Nt=0;Nt<6;Nt++)!Rt&&!H?ft[Nt]=b(L.image[Nt],!0,s.maxCubemapSize):ft[Nt]=H?L.image[Nt].image:L.image[Nt],ft[Nt]=Dt(L,ft[Nt]);let ot=ft[0],Ct=r.convert(L.format,L.colorSpace),St=r.convert(L.type),Tt=p(L.internalFormat,Ct,St,L.normalized,L.colorSpace),qt=L.isVideoTexture!==!0,ce=Et.__version===void 0||_t===!0,Mt=ut.dataReady,jt=_(L,ot);V(n.TEXTURE_CUBE_MAP,L);let re;if(L.isDepthTexture){if(Tt=d(L.format===ji,L.type),ce)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,ot.width,ot.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,ot.width,ot.height,0,Ct,St,null)}else if(Rt){qt&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Tt,ot.width,ot.height);for(let Nt=0;Nt<6;Nt++){re=ft[Nt].mipmaps;for(let Re=0;Re<re.length;Re++){let on=re[Re];L.format!==Hn?Ct!==null?qt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re,0,0,on.width,on.height,Ct,on.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re,Tt,on.width,on.height,0,on.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re,0,0,on.width,on.height,Ct,St,on.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re,Tt,on.width,on.height,0,Ct,St,on.data)}}}else{if(re=L.mipmaps,qt&&ce){re.length>0&&jt++;let Nt=Gt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Tt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(H){qt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ft[Nt].width,ft[Nt].height,Ct,St,ft[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,ft[Nt].width,ft[Nt].height,0,Ct,St,ft[Nt].data);for(let Re=0;Re<re.length;Re++){let rs=re[Re].image[Nt].image;qt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re+1,0,0,rs.width,rs.height,Ct,St,rs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re+1,Tt,rs.width,rs.height,0,Ct,St,rs.data)}}else{qt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Ct,St,ft[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,Ct,St,ft[Nt]);for(let Re=0;Re<re.length;Re++){let on=re[Re];qt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re+1,0,0,Ct,St,on.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Re+1,Tt,Ct,St,on.image[Nt])}}}w(L)&&L.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Et.__version=ut.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function rt(F,L,K,_t,ut,Et){let Lt=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),ht=p(K.internalFormat,Lt,ct,K.normalized,K.colorSpace),Rt=i.get(L),H=i.get(K);if(H.__renderTarget=L,!Rt.__hasExternalTextures){let ft=Math.max(1,L.width>>Et),ot=Math.max(1,L.height>>Et);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Et,ht,ft,ot,L.depth,0,Lt,ct,null):e.texImage2D(ut,Et,ht,ft,ot,0,Lt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),yt(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ut,H.__webglTexture,0,Xt(L)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ut,H.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(F,L,K){if(n.bindRenderbuffer(n.RENDERBUFFER,F),L.depthBuffer){let _t=L.depthTexture,ut=_t&&_t.isDepthTexture?_t.type:null,Et=d(L.stencilBuffer,ut),Lt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(L),Et,L.width,L.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(L),Et,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Et,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,F)}else{let _t=L.textures;for(let ut=0;ut<_t.length;ut++){let Et=_t[ut],Lt=r.convert(Et.format,Et.colorSpace),ct=r.convert(Et.type),ht=p(Et.internalFormat,Lt,ct,Et.normalized,Et.colorSpace);yt(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(L),ht,L.width,L.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(L),ht,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,ht,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(F,L,K){let _t=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(L.depthTexture);ut.__renderTarget=L;let Et=_t?L.depthTexture.image[0]:L.depthTexture.image;(!ut.__webglTexture||Et.width!==L.width||Et.height!==L.height)&&(Et.width=L.width,Et.height=L.height,L.depthTexture.needsUpdate=!0),_t?bt(L.depthTexture,0):st(L.depthTexture,0);let Lt=ut.__webglTexture,ct=Xt(L),ht=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Rt=L.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===Hi)yt(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,ht,Lt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,ht,Lt,0);else if(L.depthTexture.format===ji)yt(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,ht,Lt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,ht,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(F){let L=i.get(F),K=F.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==F.depthTexture){let _t=F.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),_t){let ut=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,_t.removeEventListener("dispose",ut)};_t.addEventListener("dispose",ut),L.__depthDisposeCallback=ut}L.__boundDepthTexture=_t}if(F.depthTexture&&!L.__autoAllocateDepthBuffer)if(K)for(let _t=0;_t<6;_t++)mt(L.__webglFramebuffer[_t],F,_t);else F.texture.mipmaps.length>0?mt(L.__webglFramebuffer[0],F,0):mt(L.__webglFramebuffer,F,0);else if(K){L.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[_t]),L.__webglDepthbuffer[_t]===void 0)L.__webglDepthbuffer[_t]=n.createRenderbuffer(),xt(L.__webglDepthbuffer[_t],F,!1);else{let ut=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=L.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Et)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),xt(L.__webglDepthbuffer,F,!1);else{let ut=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(F,L,K){let _t=i.get(F);L!==void 0&&rt(_t.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&dt(F)}function At(F){let L=F.texture,K=i.get(F),_t=i.get(L);F.addEventListener("dispose",C),A(F);let ut=F.textures,Et=F.isWebGLCubeRenderTarget===!0,Lt=ut.length>1;if(Lt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=L.version,a.memory.textures++),Et){K.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(L.mipmaps.length>0){K.__webglFramebuffer[ct]=[];for(let ht=0;ht<L.mipmaps.length;ht++)K.__webglFramebuffer[ct][ht]=n.createFramebuffer()}else K.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(L.mipmaps.length>0){K.__webglFramebuffer=[];for(let ct=0;ct<L.mipmaps.length;ct++)K.__webglFramebuffer[ct]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ct=0,ht=ut.length;ct<ht;ct++){let Rt=i.get(ut[ct]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&yt(F)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ct=0;ct<ut.length;ct++){let ht=ut[ct];K.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);let Rt=r.convert(ht.format,ht.colorSpace),H=r.convert(ht.type),ft=p(ht.internalFormat,Rt,H,ht.normalized,ht.colorSpace,F.isXRRenderTarget===!0),ot=Xt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,ft,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,K.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),V(n.TEXTURE_CUBE_MAP,L);for(let ct=0;ct<6;ct++)if(L.mipmaps.length>0)for(let ht=0;ht<L.mipmaps.length;ht++)rt(K.__webglFramebuffer[ct][ht],F,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else rt(K.__webglFramebuffer[ct],F,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);w(L)?v(n.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ct=0,ht=ut.length;ct<ht;ct++){let Rt=ut[ct],H=i.get(Rt),ft=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ft=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,H.__webglTexture),V(ft,Rt),rt(K.__webglFramebuffer,F,Rt,n.COLOR_ATTACHMENT0+ct,ft,0),w(Rt)&&v(ft)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ct=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,_t.__webglTexture),V(ct,L),L.mipmaps.length>0)for(let ht=0;ht<L.mipmaps.length;ht++)rt(K.__webglFramebuffer[ht],F,L,n.COLOR_ATTACHMENT0,ct,ht);else rt(K.__webglFramebuffer,F,L,n.COLOR_ATTACHMENT0,ct,0);w(L)?v(ct):L.mipmaps.length>0&&n.texParameteri(ct,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&dt(F)}function B(F){let L=F.textures;for(let K=0,_t=L.length;K<_t;K++){let ut=L[K];if(w(ut)&&ut.mipmapsAutoUpdate===!0){let Et=S(F),Lt=i.get(ut).__webglTexture;e.bindTexture(Et,Lt),v(Et),e.unbindTexture()}}}let kt=[];function vt(F){if(F.samples>0){if(yt(F)===!1){let L=F.textures,K=F.width,_t=F.height,ut=n.COLOR_BUFFER_BIT,Et=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(F),ct=L.length>1;if(ct)for(let Rt=0;Rt<L.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Rt=0;Rt<L.length;Rt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let H=i.get(L[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,K,_t,0,0,K,_t,ut,n.NEAREST),c===!0&&(kt.length=0,kt.push(n.COLOR_ATTACHMENT0+Rt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&kt.push(Et),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Rt=0;Rt<L.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let H=i.get(L[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,H,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let L=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Xt(F){return Math.min(s.maxSamples,F.samples)}function yt(F){let L=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function fe(F){let L=a.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())}function Dt(F,L){let K=F.colorSpace,_t=F.format,ut=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==Vi&&K!==fn&&(le.getTransfer(K)===Se?(_t!==Hn||ut!==tn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",K)),L}function Gt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=k,this.getTextureUnits=Y,this.setTextureUnits=j,this.setTexture2D=st,this.setTexture2DArray=pt,this.setTexture3D=wt,this.setTextureCube=bt,this.rebindTextures=at,this.setupRenderTarget=At,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=yt,this.dispose=N}function Rx(n,t){function e(i,s=fn){let r,a=le.getTransfer(s);if(i===tn)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gh)return n.BYTE;if(i===xh)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===mi)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===bh)return n.RGB;if(i===Hn)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===qs)return n.RED;if(i===hc)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===Ta||i===Ra||i===Ca||i===Ia)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xc||i===yc||i===_c||i===vc||i===bc||i===La||i===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xc||i===yc)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vc)return r.COMPRESSED_R11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===La)return r.COMPRESSED_RG11_EAC;if(i===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wc||i===Sc||i===Ac||i===Ec||i===Tc||i===Rc||i===Cc||i===Ic||i===Lc||i===Pc||i===Dc||i===Nc||i===Uc||i===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===zc||i===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oc)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===Gc||i===Pa||i===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qe({vertexShader:Cx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,x=null,M=typeof XRWebGLBinding<"u",g=new Xh,y={},b=e.getContextAttributes(),w=null,v=null,S=[],p=[],d=new Jt,_=null,A=null,E=new Pn;E.viewport=new ge;let T=new Pn;T.viewport=new ge;let C=[E,T],D=new ec,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=S[W];return st===void 0&&(st=new Ir,S[W]=st),st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=S[W];return st===void 0&&(st=new Ir,S[W]=st),st.getGripSpace()},this.getHand=function(W){let st=S[W];return st===void 0&&(st=new Ir,S[W]=st),st.getHandSpace()};function O(W){let st=p.indexOf(W.inputSource);if(st===-1)return;let pt=S[st];pt!==void 0&&(pt.update(W.inputSource,W.frame,l||a),pt.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",G);for(let W=0;W<S.length;W++){let st=p[W];st!==null&&(p[W]=null,S[W].disconnect(st))}R=null,N=null,g.reset();for(let W in y)delete y[W];if(t.setRenderTarget(w),m=null,u=null,f=null,s=null,v=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(d.width,d.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,wt=null,bt=null;b.depth&&(bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=b.stencil?ji:Hi,wt=b.stencil?Xs:Gn);let zt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Tn(u.textureWidth,u.textureHeight,{format:Hn,type:tn,depthTexture:new ui(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Tn(m.framebufferWidth,m.framebufferHeight,{format:Hn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(W){for(let st=0;st<W.removed.length;st++){let pt=W.removed[st],wt=p.indexOf(pt);wt>=0&&(p[wt]=null,S[wt].disconnect(pt))}for(let st=0;st<W.added.length;st++){let pt=W.added[st],wt=p.indexOf(pt);if(wt===-1){for(let zt=0;zt<S.length;zt++)if(zt>=p.length){p.push(pt),wt=zt;break}else if(p[zt]===null){p[zt]=pt,wt=zt;break}if(wt===-1)break}let bt=S[wt];bt&&bt.connect(pt)}}function U(W,st){st===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let st=W.near,pt=W.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),D.near=T.near=E.near=st,D.far=T.far=E.far=pt,(R!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,N=D.far),D.layers.mask=W.layers.mask|6,E.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let wt=W.parent,bt=D.cameras;U(D,wt);for(let zt=0;zt<bt.length;zt++)U(bt[zt],wt);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),k(W,D,wt)};function k(W,st,pt){pt===null?W.matrix.copy(st.matrixWorld):(W.matrix.copy(pt.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(W){return y[W]};let Y=null;function j(W,st){if(h=st.getViewerPose(l||a),x=st,h!==null){let pt=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let wt=!1;pt.length!==D.cameras.length&&(D.cameras.length=0,wt=!0);for(let I=0;I<pt.length;I++){let V=pt[I],J=null;if(m!==null)J=m.getViewport(V);else{let $=f.getViewSubImage(u,V);J=$.viewport,I===0&&(t.setRenderTargetTextures(v,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(v))}let Z=C[I];Z===void 0&&(Z=new Pn,Z.layers.enable(I),Z.viewport=new ge,C[I]=Z),Z.matrix.fromArray(V.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(V.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(J.x,J.y,J.width,J.height),I===0&&(D.matrix.copy(Z.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),wt===!0&&D.cameras.push(Z)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();let I=f.getDepthInformation(pt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(bt&&bt.includes("camera-access")&&M){t.state.unbindTexture(),f=i.getBinding();for(let I=0;I<pt.length;I++){let V=pt[I].camera;if(V){let J=y[V];J||(J=new ya,y[V]=J);let Z=f.getCameraImage(V);J.sourceTexture=Z}}}}for(let pt=0;pt<S.length;pt++){let wt=p[pt],bt=S[pt];wt!==null&&bt!==void 0&&bt.update(wt,st,l||a)}Y&&Y(W,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),x=null}let et=new Td;et.setAnimationLoop(j),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},Lx=new ue,Od=new te;Od.set(-1,0,0,0,1,0,0,0,1);function Px(n,t){function e(g,y){g.matrixAutoUpdate===!0&&g.updateMatrix(),y.value.copy(g.matrix)}function i(g,y){y.color.getRGB(g.fogColor.value,Rh(n)),y.isFog?(g.fogNear.value=y.near,g.fogFar.value=y.far):y.isFogExp2&&(g.fogDensity.value=y.density)}function s(g,y,b,w,v){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(g,y):y.isMeshLambertMaterial?(r(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(g,y),f(g,y)):y.isMeshPhongMaterial?(r(g,y),h(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(g,y),u(g,y),y.isMeshPhysicalMaterial&&m(g,y,v)):y.isMeshMatcapMaterial?(r(g,y),x(g,y)):y.isMeshDepthMaterial?r(g,y):y.isMeshDistanceMaterial?(r(g,y),M(g,y)):y.isMeshNormalMaterial?r(g,y):y.isLineBasicMaterial?(a(g,y),y.isLineDashedMaterial&&o(g,y)):y.isPointsMaterial?c(g,y,b,w):y.isSpriteMaterial?l(g,y):y.isShadowMaterial?(g.color.value.copy(y.color),g.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(g,y){g.opacity.value=y.opacity,y.color&&g.diffuse.value.copy(y.color),y.emissive&&g.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(g.map.value=y.map,e(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.bumpMap&&(g.bumpMap.value=y.bumpMap,e(y.bumpMap,g.bumpMapTransform),g.bumpScale.value=y.bumpScale,y.side===Cn&&(g.bumpScale.value*=-1)),y.normalMap&&(g.normalMap.value=y.normalMap,e(y.normalMap,g.normalMapTransform),g.normalScale.value.copy(y.normalScale),y.side===Cn&&g.normalScale.value.negate()),y.displacementMap&&(g.displacementMap.value=y.displacementMap,e(y.displacementMap,g.displacementMapTransform),g.displacementScale.value=y.displacementScale,g.displacementBias.value=y.displacementBias),y.emissiveMap&&(g.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,g.emissiveMapTransform)),y.specularMap&&(g.specularMap.value=y.specularMap,e(y.specularMap,g.specularMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest);let b=t.get(y),w=b.envMap,v=b.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Od),g.reflectivity.value=y.reflectivity,g.ior.value=y.ior,g.refractionRatio.value=y.refractionRatio),y.lightMap&&(g.lightMap.value=y.lightMap,g.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,g.lightMapTransform)),y.aoMap&&(g.aoMap.value=y.aoMap,g.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,g.aoMapTransform))}function a(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,y.map&&(g.map.value=y.map,e(y.map,g.mapTransform))}function o(g,y){g.dashSize.value=y.dashSize,g.totalSize.value=y.dashSize+y.gapSize,g.scale.value=y.scale}function c(g,y,b,w){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.size.value=y.size*b,g.scale.value=w*.5,y.map&&(g.map.value=y.map,e(y.map,g.uvTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function l(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.rotation.value=y.rotation,y.map&&(g.map.value=y.map,e(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function h(g,y){g.specular.value.copy(y.specular),g.shininess.value=Math.max(y.shininess,1e-4)}function f(g,y){y.gradientMap&&(g.gradientMap.value=y.gradientMap)}function u(g,y){g.metalness.value=y.metalness,y.metalnessMap&&(g.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,g.metalnessMapTransform)),g.roughness.value=y.roughness,y.roughnessMap&&(g.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,g.roughnessMapTransform)),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)}function m(g,y,b){g.ior.value=y.ior,y.diffuseRoughness>0&&(g.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),y.sheen>0&&(g.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),g.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(g.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,g.sheenColorMapTransform)),y.sheenRoughnessMap&&(g.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,g.sheenRoughnessMapTransform))),y.clearcoat>0&&(g.clearcoat.value=y.clearcoat,g.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(g.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,g.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(g.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Cn&&g.clearcoatNormalScale.value.negate())),y.dispersion>0&&(g.dispersion.value=y.dispersion),y.retroreflectivity>0&&(g.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(g.iridescence.value=y.iridescence,g.iridescenceIOR.value=y.iridescenceIOR,g.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(g.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,g.iridescenceMapTransform)),y.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),y.transmission>0&&(g.transmission.value=y.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(g.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,g.transmissionMapTransform)),g.thickness.value=y.thickness,y.thicknessMap&&(g.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=y.attenuationDistance,g.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(g.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(g.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=y.specularIntensity,g.specularColor.value.copy(y.specularColor),y.specularColorMap&&(g.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,g.specularColorMapTransform)),y.specularIntensityMap&&(g.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,y){y.matcap&&(g.matcap.value=y.matcap)}function M(g,y){let b=t.get(y).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dx(n,t,e,i){let s={},r={};function a(b,w){let v=w.program;i.uniformBlockBinding(b,v,s[b.id])}function o(b,w){let v=s[b.id];v===void 0&&(x(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",g));let S=w.program;i.updateUBOMapping(b,S);let p=t.render.frame;r[b.id]!==p&&(l(b),r[b.id]=p)}function c(b){let w=n.createBuffer(),v=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(b){let w=s[b.id],v=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let p=0,d=v.length;p<d;p++){let _=v[p];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)h(_[A],p,A,S);else h(_,p,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,w,v,S){if(u(b,w,v,S)===!0){let p=b.__offset,d=b.value;if(Array.isArray(d)){let _=0;for(let A=0;A<d.length;A++){let E=d[A],T=M(E,!0);f(E,b.__data,_),_+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,p,b.__data)}}function f(b,w,v){typeof b=="number"||typeof b=="boolean"?w[v]=b:b.isMatrix3?(w[v]=b.elements[0],w[v+1]=b.elements[1],w[v+2]=b.elements[2],w[v+3]=0,w[v+4]=b.elements[3],w[v+5]=b.elements[4],w[v+6]=b.elements[5],w[v+7]=0,w[v+8]=b.elements[6],w[v+9]=b.elements[7],w[v+10]=b.elements[8],w[v+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-v),v):b.toArray(w,v)}function u(b,w,v,S){let p=b.value,d=w+"_"+v;if(Array.isArray(p)){S[d]===void 0&&(S[d]=[]);let _=S[d],A=!1;for(let E=0;E<p.length;E++)m(p[E],_,E)===!0&&(A=!0);return A}return m(p,S,d)}function m(b,w,v){if(w[v]===void 0)return typeof b=="number"||typeof b=="boolean"?w[v]=b:ArrayBuffer.isView(b)?w[v]=b.slice():w[v]=b.clone(),!0;{let S=w[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return w[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function x(b){let w=b.uniforms,v=0,S=16;for(let d=0,_=w.length;d<_;d++){let A=Array.isArray(w[d])?w[d]:[w[d]];for(let E=0,T=A.length;E<T;E++){let C=A[E],D=Array.isArray(C.value)?C.value:[C.value],R=Array.isArray(w[d])||Array.isArray(C.value),N=v;for(let z=0,G=D.length;z<G;z++){let U=D[z],k=M(U,R),Y=v%S,j=Y%k.boundary,et=Y+j;v+=j,et!==0&&S-et<k.storage&&(v+=S-et),z===0&&(N=v),v+=k.storage}let O=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new O((v-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let p=v%S;return p>0&&(v+=S-p),b.__size=v,b.__cache={},this}function M(b,w){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(b){let w=b.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function y(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:y}}var Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Ux(){return Ti===null&&(Ti=new Si(Nx,16,16,vs,mi),Ti.name="DFG_LUT",Ti.minFilter=Ke,Ti.magFilter=Ke,Ti.wrapS=qn,Ti.wrapT=qn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var zr=class{constructor(t={}){let{canvas:e=$u(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=tn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let M=m,g=new Set([uc,fc,hc]),y=new Set([tn,Gn,Fr,Xs,cc,lc]),b=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,p=null,d=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,C=null,D=null,R=null,N=null;this._outputColorSpace=zn;let O=0,z=0,G=null,U=-1,k=null,Y=new ge,j=new ge,et=null,W=new Ot(0),st=0,pt=e.width,wt=e.height,bt=1,zt=null,ie=null,I=new ge(0,0,pt,wt),V=new ge(0,0,pt,wt),J=!1,Z=new ps,$=new Bo,lt=!1,gt=!1,rt=new ue,xt=new q,mt=new ge,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function At(){return G===null?bt:1}let B=i;function kt(P,X){return e.getContext(P,X)}let vt,Xt,yt,fe,Dt,Gt,F,L,K,_t,ut,Et,Lt,ct,ht,Rt,H,ft,ot,Ct,St,Tt,qt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),B===null){let X="webgl2";if(B=kt(X,P),B===null)throw kt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(P){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Qt("WebGLRenderer: "+P.message),P}function ce(){vt=new q2(B),vt.init(),St=new Rx(B,vt),Xt=new U2(B,vt,t,St),yt=new Ex(B,vt),Xt.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),D=B.createFramebuffer(),R=B.createFramebuffer(),N=B.createFramebuffer(),fe=new j2(B),Dt=new ux,Gt=new Tx(B,vt,yt,Dt,Xt,St,fe),F=new X2(E),L=new $p(B),Tt=new D2(B,L),K=new Y2(B,L,fe,Tt),_t=new $2(B,K,L,Tt,fe),ft=new K2(B,Xt,Gt),ht=new F2(Dt),ut=new fx(E,F,vt,Xt,Tt,ht),Et=new Px(E,Dt),Lt=new px,ct=new vx(vt),H=new P2(E,F,yt,_t,x,c),Rt=new Ax(E,_t,Xt),qt=new Dx(B,fe,Xt,yt),ot=new N2(B,vt,fe),Ct=new Z2(B,vt,fe),fe.programs=ut.programs,E.capabilities=Xt,E.extensions=vt,E.properties=Dt,E.renderLists=Lt,E.shadowMap=Rt,E.state=yt,E.info=fe}M!==tn&&(A=new J2(M,e.width,e.height,o,s,r));let Mt=new qh(E,B);this.xr=Mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=vt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=vt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(P){P!==void 0&&(bt=P,this.setSize(pt,wt,!1))},this.getSize=function(P){return P.set(pt,wt)},this.setSize=function(P,X,it=!0){if(Mt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=P,wt=X,e.width=Math.floor(P*bt),e.height=Math.floor(X*bt),it===!0&&(e.style.width=P+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(pt*bt,wt*bt).floor()},this.setDrawingBufferSize=function(P,X,it){pt=P,wt=X,bt=it,e.width=Math.floor(P*it),e.height=Math.floor(X*it),this.setViewport(0,0,P,X)},this.setEffects=function(P){if(M===tn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let X=0;X<P.length;X++)if(P[X].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Y)},this.getViewport=function(P){return P.copy(I)},this.setViewport=function(P,X,it,Q){P.isVector4?I.set(P.x,P.y,P.z,P.w):I.set(P,X,it,Q),yt.viewport(Y.copy(I).multiplyScalar(At()).round())},this.getScissor=function(P){return P.copy(V)},this.setScissor=function(P,X,it,Q){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,X,it,Q),yt.scissor(j.copy(V).multiplyScalar(At()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(P){yt.setScissorTest(J=P)},this.setOpaqueSort=function(P){zt=P},this.setTransparentSort=function(P){ie=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,it=!0){let Q=0;if(P){let tt=!1;if(G!==null){let Pt=G.texture.format;tt=g.has(Pt)}if(tt){let Pt=G.texture.type,Bt=y.has(Pt),It=H.getClearColor(),Ft=H.getClearAlpha(),Wt=It.r,ne=It.g,pe=It.b;Bt?(b[0]=Wt,b[1]=ne,b[2]=pe,b[3]=Ft,B.clearBufferuiv(B.COLOR,0,b)):(w[0]=Wt,w[1]=ne,w[2]=pe,w[3]=Ft,B.clearBufferiv(B.COLOR,0,w))}else Q|=B.COLOR_BUFFER_BIT}X&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),H.dispose(),Lt.dispose(),ct.dispose(),Gt.dispose(),Dt.dispose(),F.dispose(),_t.dispose(),K.dispose(),Tt.dispose(),qt.dispose(),ut.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",zf),Mt.removeEventListener("sessionend",kf),Cs.stop()};function jt(P){P.preventDefault(),Eh("WebGLRenderer: Context Lost."),T=!0}function re(){Eh("WebGLRenderer: Context Restored."),T=!1;let P=fe.autoReset,X=Rt.enabled,it=Rt.autoUpdate,Q=Rt.needsUpdate,tt=Rt.type;ce(),fe.autoReset=P,Rt.enabled=X,Rt.autoUpdate=it,Rt.needsUpdate=Q,Rt.type=tt}function Nt(P){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Re(P){let X=P.target;X.removeEventListener("dispose",Re),on(X)}function on(P){rs(P),Dt.remove(P)}function rs(P){let X=Dt.get(P).programs;X!==void 0&&(X.forEach(function(it){ut.releaseProgram(it)}),P.isShaderMaterial&&ut.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,it,Q,tt,Pt){X===null&&(X=dt);let Bt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,It=cp(P,X,it,Q,tt);yt.setMaterial(Q,Bt);let Ft=it.index,Wt=1;if(Q.wireframe===!0){if(Ft=K.getWireframeAttribute(it),Ft===void 0)return;Wt=2}let ne=it.drawRange,pe=it.attributes.position,Ht=ne.start*Wt,me=(ne.start+ne.count)*Wt;Pt!==null&&(Ht=Math.max(Ht,Pt.start*Wt),me=Math.min(me,(Pt.start+Pt.count)*Wt)),Ft!==null?(Ht=Math.max(Ht,0),me=Math.min(me,Ft.count)):pe!=null&&(Ht=Math.max(Ht,0),me=Math.min(me,pe.count));let Ze=me-Ht;if(Ze<0||Ze===1/0)return;Tt.setup(tt,Q,It,it,Ft);let Ue,Ne=ot;if(Ft!==null&&(Ue=L.get(Ft),Ne=Ct,Ne.setIndex(Ue)),tt.isMesh)Q.wireframe===!0?(yt.setLineWidth(Q.wireframeLinewidth*At()),Ne.setMode(B.LINES)):Ne.setMode(B.TRIANGLES);else if(tt.isLine){let yn=Q.linewidth;yn===void 0&&(yn=1),yt.setLineWidth(yn*At()),tt.isLineSegments?Ne.setMode(B.LINES):tt.isLineLoop?Ne.setMode(B.LINE_LOOP):Ne.setMode(B.LINE_STRIP)}else tt.isPoints?Ne.setMode(B.POINTS):tt.isSprite&&Ne.setMode(B.TRIANGLES);if(tt.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let yn=tt._multiDrawStarts,Vt=tt._multiDrawCounts,An=tt._multiDrawCount,ve=Ft?L.get(Ft).bytesPerElement:1,Is=Dt.get(Q).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)Is.setValue(B,"_gl_DrawID",_n),Ne.render(yn[_n]/ve,Vt[_n])}else if(tt.isInstancedMesh)Ne.renderInstances(Ht,Ze,tt.count);else if(it.isInstancedBufferGeometry){let yn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Vt=Math.min(it.instanceCount,yn);Ne.renderInstances(Ht,Ze,Vt)}else Ne.render(Ht,Ze)};function Of(P,X,it,Q){C!==null&&P.isNodeMaterial&&C.setObject(Q,P),lt===!0&&ht.setState(P,it,!1),P.transparent===!0&&P.side===Ai&&P.forceSinglePass===!1?(P.side=Cn,P.needsUpdate=!0,ta(P,X,Q),P.side=_s,P.needsUpdate=!0,ta(P,X,Q),P.side=Ai):ta(P,X,Q)}this.compile=function(P,X,it=null){it===null&&(it=P),C!==null&&C.renderStart(P,X,it),p=ct.get(it),p.init(X),_.push(p),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(p.pushLight(tt),tt.castShadow&&p.pushShadow(tt))}),P!==it&&P.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(p.pushLight(tt),tt.castShadow&&p.pushShadow(tt))}),p.setupLights(),C!==null&&C.updateLights(p.state.lightsArray),gt=this.localClippingEnabled,lt=ht.init(this.clippingPlanes,gt),lt===!0&&ht.setGlobalState(this.clippingPlanes,X),C!==null&&Rt.render(p.state.shadowsArray,it,X);let Q=new Set;return P.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Pt=tt.material;if(Pt)if(Array.isArray(Pt))for(let Bt=0;Bt<Pt.length;Bt++){let It=Pt[Bt];Of(It,it,X,tt),Q.add(It)}else Of(Pt,it,X,tt),Q.add(Pt)}),p=_.pop(),C!==null&&C.renderEnd(),Q},this.compileAsync=function(P,X,it=null){let Q=this.compile(P,X,it);return new Promise(tt=>{function Pt(){if(Q.forEach(function(Bt){let Ft=Dt.get(Bt).currentProgram;(Ft===void 0||Ft.isReady())&&Q.delete(Bt)}),Q.size===0){tt(P);return}setTimeout(Pt,10)}vt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Al=null;function ap(P){Al&&Al(P)}function zf(){Cs.stop()}function kf(){Cs.start()}let Cs=new Td;Cs.setAnimationLoop(ap),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(P){Al=P,Mt.setAnimationLoop(P),P===null?Cs.stop():Cs.start()},Mt.addEventListener("sessionstart",zf),Mt.addEventListener("sessionend",kf),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(P,X);let it=Mt.enabled===!0&&Mt.isPresenting===!0,Q=A!==null&&(G===null||it)&&A.begin(E,G);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,X,G),p=ct.get(P,_.length),p.init(X),p.state.textureUnits=Gt.getTextureUnits(),_.push(p),rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?$.setFromArrayCamera(X):Z.setFromProjectionMatrix(rt,Yn,X.reversedDepth),gt=this.localClippingEnabled,lt=ht.init(this.clippingPlanes,gt),S=Lt.get(P,d.length),S.init(),d.push(S),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Bt=E.xr.getDepthSensingMesh();Bt!==null&&El(Bt,X,-1/0,E.sortObjects)}El(P,X,0,E.sortObjects),S.finish(),C!==null&&C.updateLights(p.state.lightsArray),E.sortObjects===!0&&S.sort(zt,ie),at=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,at&&H.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),lt===!0&&ht.beginShadows();let tt=p.state.shadowsArray;if(Rt.render(tt,P,X),lt===!0&&ht.endShadows(),(Q&&A.hasRenderPass())===!1){let Bt=S.opaque,It=S.transmissive;if(p.setupLights(),X.isArrayCamera){let Ft=X.cameras;if(It.length>0)for(let Wt=0,ne=Ft.length;Wt<ne;Wt++){let pe=Ft[Wt];Gf(Bt,It,P,pe)}at&&H.render(P);for(let Wt=0,ne=Ft.length;Wt<ne;Wt++){let pe=Ft[Wt];Bf(S,P,pe,pe.viewport)}}else It.length>0&&Gf(Bt,It,P,X),at&&H.render(P),Bf(S,P,X)}G!==null&&z===0&&(Gt.updateMultisampleRenderTarget(G),Gt.updateRenderTargetMipmap(G)),Q&&A.end(E),P.isScene===!0&&P.onAfterRender(E,P,X),Tt.resetDefaultState(),U=-1,k=null,_.pop(),_.length>0?(p=_[_.length-1],Gt.setTextureUnits(p.state.textureUnits),lt===!0&&ht.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,d.pop(),d.length>0?S=d[d.length-1]:S=null,C!==null&&C.renderEnd()};function El(P,X,it,Q){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)it=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){let Bt=X.isArrayCamera?$:Z;if(!P.frustumCulled||P.intersectsFrustum(Bt)){Q&&mt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(rt);let It=_t.update(P),Ft=P.material;Ft.visible&&S.push(P,It,Ft,it,mt.z,null,X)}}else if(P.isMesh||P.isLine||P.isPoints){let Bt=X.isArrayCamera?$:Z;if(!P.frustumCulled||P.intersectsFrustum(Bt)){let It=_t.update(P),Ft=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),mt.copy(P.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),mt.copy(It.boundingSphere.center)),mt.applyMatrix4(P.matrixWorld).applyMatrix4(rt)),Array.isArray(Ft)){let Wt=It.groups;for(let ne=0,pe=Wt.length;ne<pe;ne++){let Ht=Wt[ne],me=Ft[Ht.materialIndex];me&&me.visible&&S.push(P,It,me,it,mt.z,Ht,X)}}else Ft.visible&&S.push(P,It,Ft,it,mt.z,null,X)}}}let Pt=P.children;for(let Bt=0,It=Pt.length;Bt<It;Bt++)El(Pt[Bt],X,it,Q)}function Bf(P,X,it,Q){let{opaque:tt,transmissive:Pt,transparent:Bt}=P;p.setupLightsView(it),lt===!0&&ht.setGlobalState(E.clippingPlanes,it),Q&&yt.viewport(Y.copy(Q)),tt.length>0&&Ja(tt,X,it),Pt.length>0&&Ja(Pt,X,it),Bt.length>0&&Ja(Bt,X,it),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Gf(P,X,it,Q){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[Q.id]===void 0){let Ht=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");p.state.transmissionRenderTarget[Q.id]=new Tn(1,1,{generateMipmaps:!0,type:Ht?mi:tn,minFilter:pi,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Pt=p.state.transmissionRenderTarget[Q.id],Bt=Q.viewport||Y;Pt.setSize(Bt.z*E.transmissionResolutionScale,Bt.w*E.transmissionResolutionScale);let It=E.getRenderTarget(),Ft=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(W),st=E.getClearAlpha(),st<1&&E.setClearColor(16777215,.5),E.clear(),at&&H.render(it);let ne=E.toneMapping;E.toneMapping=Ei;let pe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),lt===!0&&ht.setGlobalState(E.clippingPlanes,Q),Ja(P,it,Q),Gt.updateMultisampleRenderTarget(Pt),Gt.updateRenderTargetMipmap(Pt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let me=0,Ze=X.length;me<Ze;me++){let Ue=X[me],{object:Ne,geometry:yn,material:Vt,group:An}=Ue;if(Vt.side===Ai&&Ne.layers.test(Q.layers)){let ve=Vt.side;Vt.side=Cn,Vt.needsUpdate=!0,Hf(Ne,it,Q,yn,Vt,An),Vt.side=ve,Vt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Gt.updateMultisampleRenderTarget(Pt),Gt.updateRenderTargetMipmap(Pt))}E.setRenderTarget(It,Ft,Wt),E.setClearColor(W,st),pe!==void 0&&(Q.viewport=pe),E.toneMapping=ne}function Ja(P,X,it){let Q=X.isScene===!0?X.overrideMaterial:null;for(let tt=0,Pt=P.length;tt<Pt;tt++){let Bt=P[tt],{object:It,geometry:Ft,group:Wt}=Bt,ne=Bt.material;ne.allowOverride===!0&&Q!==null&&(ne=Q),It.layers.test(it.layers)&&Hf(It,X,it,Ft,ne,Wt)}}function Hf(P,X,it,Q,tt,Pt){C!==null&&tt.isNodeMaterial&&C.setObject(P,tt),P.onBeforeRender(E,X,it,Q,tt,Pt),P.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),tt.onBeforeRender(E,X,it,Q,P,Pt),tt.transparent===!0&&tt.side===Ai&&tt.forceSinglePass===!1?(tt.side=Cn,tt.needsUpdate=!0,E.renderBufferDirect(it,X,Q,tt,P,Pt),tt.side=_s,tt.needsUpdate=!0,E.renderBufferDirect(it,X,Q,tt,P,Pt),tt.side=Ai):E.renderBufferDirect(it,X,Q,tt,P,Pt),P.onAfterRender(E,X,it,Q,tt,Pt)}function Vf(P){let X=0;for(let it of P)it.texture!==null&&X++;return X}function ta(P,X,it){X.isScene!==!0&&(X=dt);let Q=Dt.get(P),tt=p.state.lights,Pt=p.state.shadowsArray,Bt=tt.state.version,It=ut.getParameters(P,tt.state,Pt,X,it,p.state.lightProbeGridArray),Ft=ut.getProgramCacheKey(It),Wt=Q.programs;Q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let ne=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Q.envMap=F.get(P.envMap||Q.environment,ne),Q.envMapRotation=Q.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",Re),Wt=new Map,Q.programs=Wt,Q.programVariants=new Map);let pe=Wt.get(Ft);if(pe!==void 0){if(Q.currentProgram===pe&&Q.lightsStateVersion===Bt)return Xf(P,It),pe}else It.uniforms=ut.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,it,It),P.onBeforeCompile(It,E),pe=ut.acquireProgram(It,Ft),Wt.set(Ft,pe),Q.uniforms=It.uniforms;let Ht=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),Xf(P,It),Q.needsLights=hp(P),Q.lightsStateVersion=Bt,Q.needsLights&&(Ht.ambientLightColor.value=tt.state.ambient,Ht.lightProbe.value=tt.state.probe,Ht.sunLights.value=tt.state.sun,Ht.sunLightShadows.value=tt.state.sunShadow,Ht.directionalLights.value=tt.state.directional,Ht.directionalLightShadows.value=tt.state.directionalShadow,Ht.spotLights.value=tt.state.spot,Ht.spotLightShadows.value=tt.state.spotShadow,Ht.rectAreaLights.value=tt.state.rectArea,Ht.ltc_1.value=tt.state.rectAreaLTC1,Ht.ltc_2.value=tt.state.rectAreaLTC2,Ht.pointLights.value=tt.state.point,Ht.pointLightShadows.value=tt.state.pointShadow,Ht.hemisphereLights.value=tt.state.hemi,Ht.sunShadowMatrix.value=tt.state.sunShadowMatrix,Ht.sunShadowCascade.value=tt.state.sunShadowCascade,Ht.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ht.spotLightMatrix.value=tt.state.spotLightMatrix,Ht.spotLightMap.value=tt.state.spotLightMap,Ht.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Vf(p.state.lightProbeGridArray),Q.currentProgram=pe,Q.uniformsList=null,pe}function op(P,X,it,Q,tt){let Pt=Dt.get(P),Bt=Pt.currentProgram.id+","+Q+","+tt,It=Pt.programVariants.get(Bt);return It===void 0?(It=ta(P,X,it),Pt.programVariants.set(Bt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=Q,Pt.toneMapping=tt),It}function Wf(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Or.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Xf(P,X){let it=Dt.get(P);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function cp(P,X,it,Q,tt){X.isScene!==!0&&(X=dt),Gt.resetTextureUnits();let Pt=X.fog,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,It=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:le.workingColorSpace,Ft=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Wt=F.get(Q.envMap||Bt,Ft),ne=Q.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pe=!!it.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ht=!!it.morphAttributes.position,me=!!it.morphAttributes.normal,Ze=!!it.morphAttributes.color,Ue=Ei;Q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ue=E.toneMapping);let Ne=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,yn=Ne!==void 0?Ne.length:0,Vt=Dt.get(Q),An=p.state.lights;if(lt===!0&&(gt===!0||P!==k)){let Ge=P===k&&Q.id===U;ht.setState(Q,P,Ge)}let ve=!1,Is=!1;Q.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==An.state.version||tt.isBatchedMesh&&Vt.batching===!1||!tt.isBatchedMesh&&Vt.batching===!0||tt.isBatchedMesh&&Vt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Vt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Vt.instancing===!1||!tt.isInstancedMesh&&Vt.instancing===!0||tt.isSkinnedMesh&&Vt.skinning===!1||!tt.isSkinnedMesh&&Vt.skinning===!0||tt.isInstancedMesh&&Vt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Vt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Vt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Vt.instancingMorph===!1&&tt.morphTexture!==null||Vt.envMap!==Wt||Q.fog===!0&&Vt.fog!==Pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ht.numPlanes||Vt.numIntersection!==ht.numIntersection)||Vt.vertexAlphas!==ne||Vt.vertexTangents!==pe||Vt.morphTargets!==Ht||Vt.morphNormals!==me||Vt.morphColors!==Ze||Vt.morphTargetsCount!==yn||Vt.numLightProbeGrids!==Vf(p.state.lightProbeGridArray)?ve=!0:(Vt.outputColorSpace!==It||Vt.toneMapping!==Ue)&&(Is=!0):(ve=!0,Vt.__version=Q.version);let _n=Vt.currentProgram;(ve===!0||Is===!0)&&(_n=Is===!0?op(Q,X,tt,It,Ue):ta(Q,X,tt),C&&Q.isNodeMaterial&&C.onUpdateProgram(Q,_n,Vt));let to=!1,as=!1,Ls=!1,_e=_n.getUniforms(),pn=Vt.uniforms;if(yt.useProgram(_n.program)&&(to=!0,as=!0,Ls=!0),Q.id!==U&&(U=Q.id,as=!0),to||k!==P){yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),_e.setValue(B,"projectionMatrix",P.projectionMatrix),_e.setValue(B,"viewMatrix",P.matrixWorldInverse);let cn=_e.map.cameraPosition;cn!==void 0&&cn.setValue(B,xt.setFromMatrixPosition(P.matrixWorld)),Xt.logarithmicDepthBuffer&&_e.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&_e.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,as=!0,Ls=!0)}if(Vt.needsLights&&(An.state.sunShadowMap.length>0&&_e.setValue(B,"sunShadowMap",An.state.sunShadowMap,Gt),An.state.directionalShadowMap.length>0&&_e.setValue(B,"directionalShadowMap",An.state.directionalShadowMap,Gt),An.state.spotShadowMap.length>0&&_e.setValue(B,"spotShadowMap",An.state.spotShadowMap,Gt),An.state.pointShadowMap.length>0&&_e.setValue(B,"pointShadowMap",An.state.pointShadowMap,Gt)),tt.isSkinnedMesh){_e.setOptional(B,tt,"bindMatrix"),_e.setOptional(B,tt,"bindMatrixInverse");let Ge=tt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),_e.setValue(B,"boneTexture",Ge.boneTexture,Gt))}tt.isBatchedMesh&&(_e.setOptional(B,tt,"batchingTexture"),_e.setValue(B,"batchingTexture",tt._matricesTexture,Gt),_e.setOptional(B,tt,"batchingIdTexture"),_e.setValue(B,"batchingIdTexture",tt._indirectTexture,Gt),_e.setOptional(B,tt,"batchingColorTexture"),tt._colorsTexture!==null&&_e.setValue(B,"batchingColorTexture",tt._colorsTexture,Gt));let oi=it.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ft.update(tt,it,_n),(as||Vt.receiveShadow!==tt.receiveShadow)&&(Vt.receiveShadow=tt.receiveShadow,_e.setValue(B,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(pn.envMapIntensity.value=X.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Ux()),as){if(_e.setValue(B,"toneMappingExposure",E.toneMappingExposure),Vt.needsLights&&lp(pn,Ls),Pt&&Q.fog===!0&&Et.refreshFogUniforms(pn,Pt),Et.refreshMaterialUniforms(pn,Q,bt,wt,p.state.transmissionRenderTarget[P.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ge=v,cn=0;for(let Ui of p.state.lightProbeGridArray)Ui.texture!==null&&(Ge.textures[cn]=Ui.texture,Ge.min[cn]=Ui.boundingBox.min,Ge.max[cn]=Ui.boundingBox.max,Ge.resolution[cn]=Ui.resolution,cn++);for(let Ui in Ge)Ge[Ui].length=cn;pn.probesSH.value=Ge.textures,pn.probesMin.value=Ge.min,pn.probesMax.value=Ge.max,pn.probesResolution.value=Ge.resolution}Or.upload(B,Wf(Vt),pn,Gt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Or.upload(B,Wf(Vt),pn,Gt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&_e.setValue(B,"center",tt.center),_e.setValue(B,"modelViewMatrix",tt.modelViewMatrix),_e.setValue(B,"normalMatrix",tt.normalMatrix),_e.setValue(B,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Ge=Q.uniformsGroups;for(let cn=0,Ui=Ge.length;cn<Ui;cn++){let Yf=Ge[cn];qt.update(Yf,_n),qt.bind(Yf,_n)}}return _n}function lp(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.sunLights.needsUpdate=X,P.sunLightShadows.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function hp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,X,it){let Q=Dt.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Dt.get(P.texture).__webglTexture=X,Dt.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:it,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let it=Dt.get(P);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,it=0){G=P,O=X,z=it;let Q=null,tt=!1,Pt=!1;if(P){let It=Dt.get(P);if(It.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,It.__webglFramebuffer),Y.copy(P.viewport),j.copy(P.scissor),et=P.scissorTest,yt.viewport(Y),yt.scissor(j),yt.setScissorTest(et),U=-1;return}else if(It.__webglFramebuffer===void 0)Gt.setupRenderTarget(P);else if(It.__hasExternalTextures)Gt.rebindTextures(P,Dt.get(P.texture).__webglTexture,Dt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ne=P.depthTexture;if(It.__boundDepthTexture!==ne){if(ne!==null&&Dt.has(ne)&&(P.width!==ne.image.width||P.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(P)}}let Ft=P.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let Wt=Dt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[X])?Q=Wt[X][it]:Q=Wt[X],tt=!0):P.samples>0&&Gt.useMultisampledRTT(P)===!1?Q=Dt.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?Q=Wt[it]:Q=Wt,Y.copy(P.viewport),j.copy(P.scissor),et=P.scissorTest}else Y.copy(I).multiplyScalar(bt).floor(),j.copy(V).multiplyScalar(bt).floor(),et=J;if(it!==0&&(Q=D),yt.bindFramebuffer(B.FRAMEBUFFER,Q)&&yt.drawBuffers(P,Q),yt.viewport(Y),yt.scissor(j),yt.setScissorTest(et),tt){let It=Dt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,it)}else if(Pt){let It=X;for(let Ft=0;Ft<P.textures.length;Ft++){let Wt=Dt.get(P.textures[Ft]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ft,Wt.__webglTexture,it,It)}}else if(P!==null&&it!==0){let It=Dt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,it)}U=-1};function qf(P){let X=Dt.get(P);return(X.__readFormat!==P.format||X.__readType!==P.type)&&(X.__readFormat=P.format,X.__readType=P.type,X.__formatReadable=Xt.textureFormatReadable(P.format),X.__typeReadable=Xt.textureTypeReadable(P.type)),X}this.readRenderTargetPixels=function(P,X,it,Q,tt,Pt,Bt,It=0){if(!(P&&P.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){yt.bindFramebuffer(B.FRAMEBUFFER,Ft);try{let Wt=P.textures[It],ne=Wt.format,pe=Wt.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Ht=qf(Wt);if(Ht.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-Q&&it>=0&&it<=P.height-tt&&B.readPixels(X,it,Q,tt,St.convert(ne),St.convert(pe),Pt)}finally{let Wt=G!==null?Dt.get(G).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,X,it,Q,tt,Pt,Bt,It=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(X>=0&&X<=P.width-Q&&it>=0&&it<=P.height-tt){yt.bindFramebuffer(B.FRAMEBUFFER,Ft);let Wt=P.textures[It],ne=Wt.format,pe=Wt.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Ht=qf(Wt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,me),B.bufferData(B.PIXEL_PACK_BUFFER,Pt.byteLength,B.STREAM_READ),B.readPixels(X,it,Q,tt,St.convert(ne),St.convert(pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ze=G!==null?Dt.get(G).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Ze);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ju(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,me),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Pt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(me),B.deleteSync(Ue),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,it=0){let Q=Math.pow(2,-it),tt=Math.floor(P.image.width*Q),Pt=Math.floor(P.image.height*Q),Bt=X!==null?X.x:0,It=X!==null?X.y:0;Gt.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,it,0,0,Bt,It,tt,Pt),yt.unbindTexture()},this.copyTextureToTexture=function(P,X,it=null,Q=null,tt=0,Pt=0){let Bt,It,Ft,Wt,ne,pe,Ht,me,Ze,Ue=P.isCompressedTexture?P.mipmaps[Pt]:P.image;if(it!==null)Bt=it.max.x-it.min.x,It=it.max.y-it.min.y,Ft=it.isBox3?it.max.z-it.min.z:1,Wt=it.min.x,ne=it.min.y,pe=it.isBox3?it.min.z:0;else{let _e=Math.pow(2,-tt);Bt=Math.floor(Ue.width*_e),It=Math.floor(Ue.height*_e),P.isDataArrayTexture?Ft=Ue.depth:P.isData3DTexture?Ft=Math.floor(Ue.depth*_e):Ft=1,Wt=0,ne=0,pe=0}Q!==null?(Ht=Q.x,me=Q.y,Ze=Q.z):(Ht=0,me=0,Ze=0);let Ne=St.convert(X.format),yn=St.convert(X.type),Vt;X.isData3DTexture?(Gt.setTexture3D(X,0),Vt=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Gt.setTexture2DArray(X,0),Vt=B.TEXTURE_2D_ARRAY):(Gt.setTexture2D(X,0),Vt=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);let An=yt.getParameter(B.UNPACK_ROW_LENGTH),ve=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),Is=yt.getParameter(B.UNPACK_SKIP_PIXELS),_n=yt.getParameter(B.UNPACK_SKIP_ROWS),to=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Wt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,ne),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let as=P.isDataArrayTexture||P.isData3DTexture,Ls=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let _e=Dt.get(P),pn=Dt.get(X),oi=Dt.get(_e.__renderTarget),Ge=Dt.get(pn.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,oi.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let cn=0;cn<Ft;cn++)as&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(P).__webglTexture,tt,pe+cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(X).__webglTexture,Pt,Ze+cn)),B.blitFramebuffer(Wt,ne,Wt+Bt,ne+It,Ht,me,Ht+Bt,me+It,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(tt!==0||P.isRenderTargetTexture||Dt.has(P)){let _e=Dt.get(P),pn=Dt.get(X);yt.bindFramebuffer(B.READ_FRAMEBUFFER,R),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let oi=0;oi<Ft;oi++)as?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.__webglTexture,tt,pe+oi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,tt),Ls?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pn.__webglTexture,Pt,Ze+oi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pn.__webglTexture,Pt),tt!==0?B.blitFramebuffer(Wt,ne,Wt+Bt,ne+It,Ht,me,Ht+Bt,me+It,B.COLOR_BUFFER_BIT,B.NEAREST):Ls?B.copyTexSubImage3D(Vt,Pt,Ht,me,Ze+oi,Wt,ne,Bt,It):B.copyTexSubImage2D(Vt,Pt,Ht,me,Wt,ne,Bt,It);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ls?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Vt,Pt,Ht,me,Ze,Bt,It,Ft,Ne,yn,Ue.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,Pt,Ht,me,Ze,Bt,It,Ft,Ne,Ue.data):B.texSubImage3D(Vt,Pt,Ht,me,Ze,Bt,It,Ft,Ne,yn,Ue):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Pt,Ht,me,Bt,It,Ne,yn,Ue.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Pt,Ht,me,Ue.width,Ue.height,Ne,Ue.data):B.texSubImage2D(B.TEXTURE_2D,Pt,Ht,me,Bt,It,Ne,yn,Ue);yt.pixelStorei(B.UNPACK_ROW_LENGTH,An),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Is),yt.pixelStorei(B.UNPACK_SKIP_ROWS,_n),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,to),Pt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&B.generateMipmap(Vt),yt.unbindTexture()},this.initRenderTarget=function(P){Dt.get(P).__webglFramebuffer===void 0&&Gt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Gt.setTextureCube(P,0):P.isData3DTexture?Gt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Gt.setTexture2DArray(P,0):Gt.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){O=0,z=0,G=null,yt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var za=["#0d0b14","#1a1626","#2a2438","#3b3350","#4e4a5a","#6a6574","#8a8678","#a89a7c","#c8c4b0","#e8e4d0","#f8f4e4","#1f3e2a","#2a5f38","#2f7a3f","#3f9048","#5a9a48","#4f8a3f","#a8d060","#3e6a48","#20504c","#2f6a60","#3a8a7a","#70c0a8","#1c2a4a","#2c4470","#3d7486","#4a879a","#6aa8c8","#a8dce4","#2c2448","#3a2f5a","#4c3a70","#6a4c9a","#9a7ad8","#c080ff","#443f54","#3a1418","#6e1219","#a8302a","#e8463f","#ff6a5f","#2a211a","#4a3524","#5c4c3c","#7a5a38","#8a6840","#a8682a","#c88a30","#f0a040","#8a7650","#9c8e70","#7a7038","#e8c95c","#f0e070","#fff6c0","#f2c9a0","#d9a07a","#b07a58","#7a4a34","#f08ab0","#ff70a0","#c25a66","#90e040","#70e0c0"],jc=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Yh=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));function kd(n,t,e){let i=Yh(n),s=Yh(t),r=Yh(e),a=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*r),c=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*c,1.9779984951*a-2.428592205*o+.4505937099*c,.0259040371*a+.7827717662*o-.808675766*c]}var zd=za.map(n=>kd(...jc(n)));function Kc(n,t){let e=kd(n[0],n[1],n[2]),i=0,s=1e9;for(let r=0;r<zd.length;r++){let a=zd[r],o=((e[0]-a[0])**2+(e[1]-a[1])**2+(e[2]-a[2])**2)/(t&&t[r]||1);o<s&&(s=o,i=r)}return i}var Zs=32;function $c(n){let t=Zs,e=new Uint8Array(t*t*t*4),i=za.map(jc);for(let s=0;s<t;s++)for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=i[Kc([a*255/(t-1),s*255/(t-1),r*255/(t-1)],n)],c=(s*t*t+r*t+a)*4;e[c]=o[0],e[c+1]=o[1],e[c+2]=o[2],e[c+3]=255}return e}function Fx(n,t){let e=Zs,i=r=>Math.round(r/255*(e-1)),s=(i(t[1])*e*e+i(t[2])*e+i(t[0]))*4;return[n[s],n[s+1],n[s+2]]}var Ox="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",zx=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn;uniform vec4 lamp;uniform vec2 lampS;
// voxel light and air (VOXEL_CAMERA_PLAN.md A4): the camera's depth (cam: perspective on, near, far, distance; depthR the
// isometric range), fog (fogCol, fog: amount, start, end beyond the hero), depth of field (dof: amount, sharp half-width, ramp,
// radius in pixels), light shafts (shaft: amount, screen direction, time), a grade for weather and hour, and a small glow
uniform vec4 cam,fog,dof,shaft;uniform vec3 fogCol,grade2,lift2,shaftCol,raySun;uniform float depthR,bloom,ray;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${Zs}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
// depth beyond the point the view centres on, in world units (negative is nearer the camera)
float relDepth(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float rayAo(vec2 uv,float z){
  vec2 px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float a=float(i)*.7854,step=i<4?2.5:5.;vec2 d=vec2(cos(a),sin(a))*px*step;float dd=z-relDepth(uv+d);
    hit+=smoothstep(3.,14.,dd)*(1.-smoothstep(70.,170.,dd));}
  return hit/8.;
}
float rayShadow(vec2 uv,float z){
  vec2 dir=normalize(raySun.xy),px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float k=float(i+1),step=k*k*.55;float dd=z-relDepth(uv+dir*px*step);
    hit+=smoothstep(5.,18.,dd)*(1.-smoothstep(120.,360.,dd))*(1.-hit);}
  return hit;
}
vec3 rayReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;vec3 outc=base;float hit=0.;
  for(int i=0;i<18;i++){float k=float(i+1),side=sin(uv.y*70.+k*.7)*.45*k;vec2 q=uv+vec2(side*px.x,k*2.5*px.y);float rz=relDepth(q);vec4 s=texture2D(tScene,q);
    if(hit<.5&&rz<z-8.&&abs(s.a-.34)>.03){outc=s.rgb;hit=1.;}}
  return mix(base,outc,hit*.2);
}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool water=abs(s.a-.34)<.03,card=abs(s.a-.5)<.2&&!water;
  vec3 col=s.rgb;
  float rd=(fog.x>0.||dof.x>0.||ray>0.)?relDepth(vUv):0.;
  // depth of field: sharp round the hero's depth, softer far up the view and near the bottom
  if(dof.x>0.){float b=dof.x*smoothstep(dof.y,dof.y+dof.z,abs(rd));if(b>.03){vec2 px=b*dof.w/res;vec3 acc=col;
    for(int k=0;k<8;k++){float a=float(k)*.7854+.39;acc+=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px*(k<4?1.:.55)).rgb;}col=acc/9.;}}
  // a small glow round bright effects and lamps only
  if(bloom>0.){vec2 px=3./res;vec3 g=vec3(0.);for(int k=0;k<4;k++){float a=float(k)*1.5708+.785;vec3 c=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px).rgb;g+=c*max(0.,dot(c,vec3(.299,.587,.114))-.8);}col+=g*bloom;}
  // the stage's colour grade (sprites keep their own colours)
  if(!card)col=(mix(vec3(dot(col,vec3(.299,.587,.114))),col,sat)*grade+lift)*grade2+lift2;
  // fog beyond the hero: thicker in rain and mist, its colour set by the stage, the weather and the hour
  if(fog.x>0.)col=mix(col,fogCol,fog.x*smoothstep(fog.y,fog.z,rd));
  // light shafts: soft slanting beams by day on forest and ruin stages, drifting slowly
  if(shaft.x>0.){vec2 p=vUv*vec2(res.x/res.y,1.);float a=dot(p,vec2(-shaft.z,shaft.y)),beam=smoothstep(.55,1.,n1(a*7.+shaft.w*.06))*smoothstep(.35,1.,n1(a*2.3-shaft.w*.03+5.));
    col+=shaftCol*beam*shaft.x*(.35+.65*vUv.y)*(1.-smoothstep(200.,900.,rd));}
  // Hybrid ray pass: depth-buffer rays darken the contact pockets and surfaces turned away from the sun. Water
  // gets short screen-space reflection rays; the rest of the scene keeps the same camera and geometry.
  if(ray>0.&&!card){if(water)col=rayReflect(vUv,rd,col);else{float ao=rayAo(vUv,rd),sh=rayShadow(vUv,rd)*raySun.z;col*=1.-ao*.18-sh*.22;}}
  // Ink: this pixel sits just outside something nearer (and not a sprite, which brings its own outline)
  if(useInk>.5&&!card){
    vec2 px=1./res;float d=depthAt(vUv),hit=0.;
    for(int k=0;k<4;k++){vec2 off=k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y);
      float dn=depthAt(vUv+off);vec4 sn=texture2D(tScene,vUv+off);if(d-dn>edge&&abs(sn.a-.5)>.2)hit=1.;}
    col=mix(col,ink,hit*.9);
  }
  col=mix(col,o.rgb,o.a);
  // voxel characters (marked .75 in alpha, enemies .88): a dark outline round them, a light rim on top and a little more contrast, so they read on any ground.
  // An enemy's outline is deep crimson and its rim red, so it is never taken for a hero, also at the widest camera
  #define WHO(a) (abs(a-.815)<.135)
  #define FOE(a) (a>.82)
  bool me=charInk>0.&&WHO(s.a);
  if(charInk>0.){vec2 px=charInk/res;
    if(me){float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.16);col=(col-.5)*1.08+.515;float up=texture2D(tScene,vUv+vec2(0.,px.y)).a;if(!WHO(up))col=FOE(s.a)?mix(col*1.15,vec3(1.,.3,.22),.5):col*1.2+.05;}
    else if(s.a<.95||s.a>.982){float n=0.,f=0.;// not over sparks and strings (.965)
      for(int k=0;k<8;k++){vec2 d=k<4?(k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y)):.7*(k==4?px:k==5?-px:k==6?vec2(px.x,-px.y):vec2(-px.x,px.y));
      float a=texture2D(tScene,vUv+d).a;if(WHO(a)){n=1.;if(FOE(a))f=1.;}}
      col=mix(col,f>.5?vec3(.36,.02,.05):ink*.45,.86*n);}}
  vec3 base=col;
  col=mix(col,tint.rgb,tint.a);
  // night is darker; the flashlight gives the real colours back inside its cone, and everything outside it goes a little darker still
  if(dark>0.){bool who=me;col*=1.-(who?.08:.27)*dark;if(who)col=mix(col,base,.22*dark);
    if(lampOn>0.){vec2 d=(vUv-lamp.xy)*lampS;float L=length(d),ca=dot(d/max(L,1.),lamp.zw),
      cone=smoothstep(.8,.93,ca)*(1.-smoothstep(300.,560.,L)),pool=.6*(1.-smoothstep(30.,120.,L)),lit=max(cone,pool)*lampOn;
      col*=1.-.3*dark*lampOn*(1.-lit);col=mix(col,base*vec3(1.1,1.02,.84)+vec3(.035,.028,.01),lit*min(1.,dark*1.2));}}
  // Sprites keep their hand-picked colours; the world and the effects go through dither and palette
  if(usePal>.5&&!(card&&o.a<.5)){
    if(useDither>.5)col+=(bayer(vUv*res)-.5)*spread;
    col=lut(col);
  }
  gl_FragColor=vec4(col,1.);
}`;function Bd(n){let t=new Tn(4,4,{minFilter:Ae,magFilter:Ae,depthBuffer:!0});t.depthTexture=new ui(4,4),t.depthTexture.type=Gn,t.depthTexture.minFilter=Ae,t.depthTexture.magFilter=Ae;let e=new Si($c(),Zs*Zs,Zs,Hn,tn);e.minFilter=e.magFilter=Ae,e.needsUpdate=!0;let i=document.createElement("canvas");i.width=i.height=4;let s=new jn(i);s.minFilter=s.magFilter=Ae,s.colorSpace=fn,s.flipY=!0;let r=new qe({vertexShader:Ox,fragmentShader:zx,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:t.texture},tDepth:{value:t.depthTexture},tOver:{value:s},tLut:{value:e},res:{value:new Jt(4,4)},ink:{value:new q(.1,.08,.14)},tint:{value:new ge(0,0,0,0)},spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},grade:{value:new q(1,1,1)},lift:{value:new q(0,0,0)},sat:{value:1},charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new ge(0,0,1,0)},lampS:{value:new Jt(1,1)},cam:{value:new ge(0,10,4e3,0)},fog:{value:new ge(0,300,1200,0)},dof:{value:new ge(0,160,260,3)},shaft:{value:new ge(0,.6,.8,0)},fogCol:{value:new q(.7,.75,.8)},grade2:{value:new q(1,1,1)},lift2:{value:new q(0,0,0)},shaftCol:{value:new q(1,.92,.7)},depthR:{value:4e3},bloom:{value:0},ray:{value:0},raySun:{value:new q(0,1,0)}}}),a=new se(new $n(2,2),r);a.frustumCulled=!1;let o=new Wi;o.add(a);let c=new Gs(-1,1,1,-1,0,1),l=0,h=0;return{rt:t,overCanvas:i,overCtx:i.getContext("2d"),uniforms:r.uniforms,size(f,u){f===l&&u===h||(l=f,h=u,t.setSize(f,u),i.width=f,i.height=u,r.uniforms.res.value.set(f,u),s.dispose())},setLut(f){e.image.data.set($c(f)),e.needsUpdate=!0},render(){s.needsUpdate=!0,n.setRenderTarget(null),n.render(o,c)},dispose(){t.dispose(),t.depthTexture.dispose(),e.dispose(),s.dispose(),r.dispose(),a.geometry.dispose()}}}var Gd=8;function Hd(n,{shadowSize:t=1024}={}){let e=new ks(14674175,4866096,1.15);e.position.set(0,0,1),n.add(e);let i=new Hs(16773328,1.6),s=new Ce;n.add(s),i.target=s,i.castShadow=!0,i.shadow.mapSize.set(t,t),i.shadow.bias=-.0015,i.shadow.normalBias=1,Object.assign(i.shadow.camera,{near:1,far:4e3}),n.add(i);let r=[];for(let o=0;o<Gd;o++){let c=new Bs(16765072,0,160,2);n.add(c),r.push(c)}let a=new Ot;return{sun:i,hemi:e,points:r,update(o){let c=o.sun.dir,l=Math.hypot(c[0],c[1],c[2])||1;s.position.set(o.cx,o.cy,0),i.position.set(o.cx+c[0]/l*1500,o.cy+c[1]/l*1500,c[2]/l*1500);let h=Math.max(o.vw,o.vh)*.75,f=i.shadow.camera;f.right!==h&&(f.left=-h,f.right=h,f.top=h,f.bottom=-h,f.updateProjectionMatrix()),i.color.set(o.sun.col),i.intensity=o.sun.i,e.color.set(o.amb.sky),e.groundColor.set(o.amb.ground),e.intensity=o.amb.i;let u=(o.lights||[]).slice().sort((m,x)=>x.i/(1+Math.hypot(x.x-o.cx,x.y-o.cy)*.004)-m.i/(1+Math.hypot(m.x-o.cx,m.y-o.cy)*.004));for(let m=0;m<Gd;m++){let x=r[m],M=u[m];if(!M){x.intensity=0;continue}x.position.set(M.x,M.y,M.z||30),x.color.copy(a.set(M.col)),x.distance=M.r||160,x.intensity=M.i*90}},dispose(){i.dispose(),e.dispose(),r.forEach(o=>o.dispose())}}}var kx=`uniform float footY,bias,camY,depthR;uniform vec4 pz;varying vec2 vUv;varying float vZ;
void main(){vUv=uv;vZ=position.z;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
  // depth comes from the feet, not from each pixel's height
  // the follow camera (pz.x on): the same depth through its perspective; pz.y, pz.z turn distance into depth, pz.w is its distance
  if(pz.x>.5){float zv=max(pz.w-footY-bias,1.);p.z=(pz.y+pz.z/zv)*p.w;}else p.z=(-(footY+bias-camY))/depthR;gl_Position=p;}`,Bx=`uniform sampler2D map;uniform vec3 light;uniform float alpha,sink;varying vec2 vUv;varying float vZ;
// sink: wading actors hide everything under the waterline
void main(){vec4 c=texture2D(map,vUv);if(c.a<.5||vZ<sink)discard;gl_FragColor=vec4(c.rgb*light,.5);}`;function Vd(n){let t=[],e=new WeakMap,i=new q(1,1,1),s=0,r=0,a=4e3,o=null,c=(h,f)=>{let u=e.get(h);return u?f&&(u.needsUpdate=!0):(u=new jn(h),u.minFilter=u.magFilter=Ae,u.colorSpace=fn,u.generateMipmaps=!1,e.set(h,u)),u};function l(){let h=new be;h.setAttribute("position",new Zt(new Float32Array(12),3)),h.setAttribute("uv",new Zt([0,1,1,1,1,0,0,0],2)),h.setIndex([0,2,1,0,3,2]);let f=new qe({vertexShader:kx,fragmentShader:Bx,side:2,uniforms:{map:new Le(null),footY:new Le(0),bias:new Le(8),camY:new Le(0),depthR:new Le(a),pz:new Le(new ge(0,0,0,0)),light:new Le(i),alpha:new Le(1),sink:new Le(0)}}),u=new se(h,f);return u.frustumCulled=!1,u.matrixAutoUpdate=!1,n.add(u),u}return{begin(h,f,u,m){s=0,r=h,a=f,o=m||null,u&&i.set(u[0],u[1],u[2])},add(h,f,u,m,x){let M=t[s]||(t[s]=l());s++,M.visible=!0;let g=M.geometry.attributes.position.array,y=0;if(o){y=(f[0]+f[2]+f[4]+f[6])/4;let v=o.R,S=o.V;for(let p=0;p<4;p++){let d=f[p*2]-y,_=u-f[p*2+1];g[p*3]=y+d*v[0]+_*S[0],g[p*3+1]=u+d*v[1]+_*S[1],g[p*3+2]=_*S[2]}}else for(let v=0;v<4;v++)g[v*3]=f[v*2],g[v*3+1]=u,g[v*3+2]=u-f[v*2+1];M.geometry.attributes.position.needsUpdate=!0;let b=M.material.uniforms;b.map.value=c(h,m),b.footY.value=o?-o.depth(y,u,o.cx,o.cy):u,b.sink.value=x||0,b.camY.value=o?0:r,b.depthR.value=a;let w=o&&o.pz;w?b.pz.value.set(w[0],w[1],w[2],w[3]):b.pz.value.x=0},end(){for(let h=s;h<t.length;h++)t[h].visible=!1},dispose(){t.forEach(h=>{h.geometry.dispose(),h.material.dispose()})}}}var ke={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0},wdir:{value:new Jt(-Math.SQRT1_2,Math.SQRT1_2)},push:{value:Array.from({length:8},()=>new ge(0,0,0,0))},wade:{value:Array.from({length:8},()=>new ge(0,0,0,0))}},sn={z:()=>0,stand:()=>0,water:0,wet:()=>!1},gi={hero:{value:new Jt(-1e6,-1e6)},on:{value:1},se:{value:Math.sin(40*Math.PI/180)},ce:{value:Math.cos(40*Math.PI/180)}},Zh=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`,Qc=Math.SQRT1_2,Gx=`vec2(${Qc},${-Qc})`,Hx=`vec2(${-Qc},${-Qc})`,Vx=`{vec2 d=vWx.xy-uHero;float u=dot(d,${Hx}),a=abs(dot(d,${Gx})),up=u*uFSe+vWx.z*uFCe;
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;function js(n,{sway:t=!1,fade:e=!1,ground:i=!1,grain:s=i,lit:r=!0}={}){return n.onBeforeCompile=a=>{Object.assign(a.uniforms,{uSnow:ke.snow,uWet:ke.wet,uRain:ke.rain,uWind:ke.wind,uWDir:ke.wdir,uT:ke.time,uPush:ke.push,uHero:gi.hero,uFadeOn:gi.on,uFSe:gi.se,uFCe:gi.ce}),a.vertexShader=`varying vec3 vWx;uniform float uT,uWind;
`+(t?`attribute float sway;uniform vec4 uPush[8];uniform vec2 uWDir;
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
#ifdef USE_INSTANCING
mat3 wxIm=mat3(instanceMatrix);mat3 toL=transpose(wxIm)/max(dot(wxIm[0],wxIm[0]),1e-4);
#else
mat3 toL=mat3(1.);
#endif
/* Wind (2026-12-08). Every plant bends the same way, downwind (uWDir), never each its own way. Gusts roll across the land
   downwind, so a row of trees bends one after another; each plant also rocks back and forth, and its leaves flutter more as
   the wind rises. Calm weather is a gentle rock. sway above 3 marks a short plant (grass, ferns, flowers, reeds): it bends
   from 14 units up rather than 60, so it moves as much as a tree does. */
{float sw=sway,H=60.,HP=60.;if(sw>3.){sw-=4.;H=14.;HP=30.;}
float z=max(transformed.z,0.),wh=min(z/H,H<20.?1.5:9.),prof=(wh*wh+wh*.12)*sw;
vec2 wd=uWDir;float wl=length(wd);vec2 wn=wl>.001?wd/wl:vec2(.7071,-.7071),pp=vec2(-wd.y,wd.x);
float ph=dot(wp,wn)*.011,gu=.5+.5*sin(uT*(1.1+uWind*.9)-ph),g2=.5+.5*sin(uT*(2.3+uWind*1.4)-ph*2.3+wp.x*.004);gu*=gu;
float os=sin(uT*(1.5+uWind*1.8)+wp.x*.031+wp.y*.023)*(.9+uWind*1.3),lean=uWind*(1.+4.*gu+1.*g2)+smoothstep(.4,1.3,uWind)*(3.+6.*gu);
vec2 bw=wd*(lean+os*.55)+pp*os*.25+(1.-wl)*vec2(.7071,-.7071)*os*.6;
vec3 lb=toL*vec3(bw*prof,0.);transformed.xy+=lb.xy;transformed.z-=min(dot(lb.xy,lb.xy)/(2.*max(z,4.)),z*.3);
float fl=sw*smoothstep(.12,.45,wh)*(uWind*uWind*.9+uWind*.35);
if(fl>0.){vec3 q=transformed*.37+vec3(wp*.05,0.);
transformed+=vec3(sin(uT*(5.+uWind*6.)+q.x+q.y*1.3),sin(uT*(5.7+uWind*6.)+q.y+q.z*1.7),.6*sin(uT*(6.3+uWind*5.)+q.z+q.x*1.1))*fl;}
vec2 pw=vec2(0.);for(int i=0;i<8;i++){vec4 q=uPush[i];if(q.w<=0.)continue;vec2 d=wp-q.xy;float l=length(d);if(l<q.z&&l>.001)pw+=d/l*(1.-l/q.z)*q.w;}
if(dot(pw,pw)>0.){vec3 lp=toL*vec3(pw,0.);float hp=z/HP,k=(hp*hp*1.6+hp*.3)*sw*18.;transformed.xy+=lp.xy*k;transformed.z-=length(lp.xy)*k*.25;}}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`),a.fragmentShader=`varying vec3 vWx;uniform float uSnow,uWet,uRain,uT,uFadeOn,uFSe,uFCe;uniform vec2 uHero;
`+Zh+`
`+a.fragmentShader.replace("void main() {",`void main() {
`+(e?Vx:"")),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${s?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${i?".87+.26*gr":".48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))"};`:""}
${i?"{float hz=clamp(vWx.z/5.,-1.,1.);diffuseColor.rgb*=hz>0.?mix(vec3(1.),vec3(1.12,1.09,.94),hz):mix(vec3(1.),vec3(.84,.9,.94),-hz);}":""}
diffuseColor.rgb*=1.-uWet*(${i?".24":".14"});
${i?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25+smoothstep(-1.,-3.5,vWx.z)*.32)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:""}
float sn=uSnow*smoothstep(.28,.62,up${i?"":"*.9"}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${i?s?"mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)":"(.5+.2*n)":".94"});}`))},n.customProgramCacheKey=()=>"land"+(t?1:0)+(e?1:0)+(i?1:0)+(s?1:0)+(r?1:0),n}var Wx=new ue().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),Ba=new Ot,Xx=new Ot,qx=new Ot,ka=(n,t,e)=>"#"+Xx.set(n).lerp(qx.set(t),e).getHexString(),nt=(n,t,e=0,i=0,s=0,r={})=>((r.sx||r.sy||r.sz)&&n.scale(r.sx||1,r.sy||1,r.sz||1),(r.rx||r.ry||r.rz)&&n.applyMatrix4(new ue().makeRotationFromEuler(new hn(r.rx||0,r.ry||0,r.rz||0))),n.translate(e,i,s),{geo:n,col:t,glow:!!r.glow,sway:(r.sway!==void 0?r.sway:1)+(r.short?4:0),soft:!!n.userData.soft,lit:r.lit||0,round:r.round?1:0}),Me=(n,t,e,i=5)=>new Yi(n,t,e,i,1),jh=(n,t,e=6)=>new Os(n,t,e,1);var Wd=(n,t,e)=>new Kn(n,t,e);function Xd(n){if(!n.length)return null;let t=[],e=[],i=[],s=[];for(let a of n){let o=a.geo.index?a.geo.toNonIndexed():a.geo;a.soft||o.computeVertexNormals(),o.applyMatrix4(Wx);let c=o.attributes.position.array,l=o.attributes.normal.array;Ba.set(a.col);for(let h=0;h<c.length;h+=3){t.push(c[h],c[h+1],c[h+2]),e.push(l[h],l[h+1],l[h+2]);let f=1+a.lit+(a.round?.17*l[h+2]-.04+.09*(ee(Math.round(c[h]),Math.round(c[h+1]*3+c[h+2]))-.5):0);i.push(Math.min(1,Ba.r*f),Math.min(1,Ba.g*f),Math.min(1,Ba.b*f)),s.push(a.sway)}a.geo.dispose()}let r=new be;return r.setAttribute("position",new Zt(t,3)),r.setAttribute("normal",new Zt(e,3)),r.setAttribute("color",new Zt(i,3)),r.setAttribute("sway",new Zt(s,1)),r}var xi=0,ee=(n,t=0)=>{let e=Math.sin(n*127.1+t*311.7+7.3)*43758.5453;return e-Math.floor(e)};function ae(n,t=0,e=.14,i=2){let s=new zs(1,Math.max(0,i-xi)),r=s.attributes.position,a=s.attributes.normal,o=ee(t)*6.28,c=ee(t,2)*6.28;for(let l=0;l<r.count;l++){let h=r.getX(l),f=r.getY(l),u=r.getZ(l),m=1+e*(Math.sin(h*3.1+o)+Math.sin(f*3.7+c)+Math.sin(u*3.3+o+c))*.55+e*.45*Math.sin(h*7+u*6+c)*Math.cos(f*6+o);a.setXYZ(l,h,f,u),r.setXYZ(l,h*m*n,f*m*n,u*m*n)}return s.userData.soft=!0,s}function In(n,t=0,e=.3,i=1){let s=ae(n,t,e,i+xi),r=s.attributes.position;for(let a=0;a<r.count;a++)r.getY(a)<-n*.35&&r.setY(a,-n*.35);return s.userData.soft=!1,s}function Pe(n,t,e,{bend:i=0,seed:s=0,flare:r=.7,seg:a=8}={}){let o=new Yi(t,n,e,Math.max(5,a-xi*2),4),c=o.attributes.position,l=ee(s,5)*6.28;for(let h=0;h<c.count;h++){let f=c.getX(h),u=c.getZ(h),m=c.getY(h)+e/2,x=m/e,M=Math.atan2(u,f),g=1+r*Math.exp(-x*9)*(1+.35*Math.cos(M*3+l))+.05*Math.sin(M*5+x*7+l);f=f*g+Math.cos(l)*i*x*x,u=u*g+Math.sin(l)*i*x*x,c.setXYZ(h,f,m,u)}return o.computeVertexNormals(),o.userData.soft=!0,o}function Ks(n,t,e,i,s=.75){let r=[],a=[],o=xi?2:3,c=Math.cos(i),l=Math.sin(i),h=(m,x)=>{let M=n*(1-m*m)*.5*x,g=e*m*m,y=t*m*(1-.18*m*Math.min(1,Math.abs(e)/t));return[g*c-M*l,y,g*l+M*c]},f=(m,x,M)=>{for(let g of[m,x,M,m,M,x])r.push(...g),a.push(c*(1-s),s,l*(1-s))};for(let m=0;m<o;m++){let x=m/o,M=(m+1)/o,g=h(x,-1),y=h(x,1),b=h(M,1),w=h(M,-1);f(g,y,b),m<o-1&&f(g,b,w)}let u=new be;return u.setAttribute("position",new Zt(r,3)),u.setAttribute("normal",new Zt(a,3)),u.userData.soft=!0,u}function qd(n,t,e){let i=Math.max(7,13-xi*4),s=[],r=[];for(let o=0;o<i*2;o++){let c=o/(i*2)*6.283+ee(e)*6,l=(o%2?.74:1)*(1+.12*(ee(e,o)-.5));r.push([Math.cos(c)*n*l,(o%2?.16:0)*t+ee(o,e)*t*.06,Math.sin(c)*n*l])}for(let o=0;o<i*2;o++){let c=r[o],l=r[(o+1)%(i*2)];s.push(0,t,0,...l,...c,0,t*.22,0,...c,...l)}let a=new be;return a.setAttribute("position",new Zt(s,3)),a.computeVertexNormals(),a}function $i(n,t,e=0,i=.05){let s=new ba(1,Math.max(8,16-xi*6),Math.max(4,7-xi*2),0,Math.PI*2,0,Math.PI*.56),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),c=r.getY(a),l=r.getZ(a),h=1+i*Math.sin(Math.atan2(l,o)*5+e);r.setXYZ(a,o*n*h,Math.max(-.12,c)*t,l*n*h)}return s.computeVertexNormals(),s.userData.soft=!0,s}var Qs=(n,t,e,i,s,r,a,{flat:o=1,size:c=3.6,sway:l=1}={})=>xi?[]:Array.from({length:n},(h,f)=>{let u=ee(a,f),m=f*2.39996,x=1-1.65*u,M=Math.sqrt(Math.max(0,1-x*x)),g=c*(.7+.7*ee(f,a));return nt(new va(g,0),r[f%r.length],e+Math.cos(m)*M*t,i+x*t*o,s+Math.sin(m)*M*t,{sy:.55,rz:Math.cos(m)*.7*M,rx:-Math.sin(m)*.7*M,sway:l,lit:.12*x})}),Ki=(n,t,e,i={})=>e.flatMap(([s,r,a,o],c)=>[nt(ae(s,t*7+c,i.wob||.13),n.canopy[(t+c)%3],r,a,o,{sy:i.sy||.88,sway:i.sway,round:1}),...Qs(i.n||Math.round(s*1.1),s*1.02,r,a,o,n.canopy,t*3+c,{flat:i.sy||.88,size:s*.21,sway:i.sway})]),He=(n,t,e,i,s,r,a,o,c=0,l={})=>nt(Pe(n,t,e,{flare:0,bend:l.bend||2,seed:l.seed||e,seg:6}),i,s,r,a,{rz:o,rx:c,sway:l.sway===void 0?.3:l.sway}),tl={oak:(n,t)=>[nt(Pe(5,3.2,32,{bend:3,seed:t}),n.trunk,0,0,0,{sway:0}),He(2,1,17,n.trunk,0,20,0,.8),He(1.8,.9,15,n.trunk,0,22,0,-.85,.3),...Ki(n,t,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],pine:(n,t)=>{let e=[nt(Pe(3.8,1.4,56,{bend:1.5,seed:t}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<6;i++){let s=i/5;e.push(nt(qd(20-s*14.5,17-s*4,t*9+i),n.canopy[(t+i)%3],Math.sin(i*2+t)*.8,10+i*9.6,Math.cos(i*2+t)*.8,{sway:.35+s*.65,ry:i*.7,lit:-.05+s*.14}))}return e},willow:(n,t)=>{let e=[nt(Pe(6.4,4,30,{bend:6,seed:t+2}),n.trunk,0,0,0,{sway:0}),He(2.4,1.2,18,n.trunk,0,22,0,.9),He(2.2,1.1,18,n.trunk,0,22,0,-.9,.4),...Ki(n,t,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];for(let i=0;i<26;i++){let s=i*2.39996,r=13+9*ee(i,t),a=20+14*ee(t,i);e.push(nt(Ks(4.2,a,4,s,.4),n.canopy[(t+i)%3],Math.cos(s)*r,43-r*.18,Math.sin(s)*r,{rx:Math.PI,sway:1.2,lit:-.04}))}return e},dead:(n,t)=>{let e=[nt(Pe(5,2,42,{bend:7,seed:t+1}),n.trunk,0,0,0,{sway:0})],i=ee(t,3)*6;for(let s=0;s<6;s++){let r=i+s*1.9,a=18+s*4.4,o=20-s*1.6,c=Math.cos(r),l=Math.sin(r);e.push(He(1.9-s*.2,.6,o,n.canopy[(t+s)%3],0,a,0,-c*.95,l*.95,{bend:4,seed:s+t})),e.push(He(.9,.3,o*.55,n.trunk,c*o*.5,a+o*.42,l*o*.5,-c*.2+.5,l*.3,{bend:2,seed:s}))}return e},shroom:(n,t)=>{let e=[nt(Pe(7.5,5,36,{bend:4,seed:t,flare:.5,seg:10}),n.trunk,0,0,0,{sway:0}),nt($i(26,19,t),n.canopy[t],2,32,1,{sway:.2,round:1}),nt(Me(22,15,2.5,14),"#e8dcc4",2,31,1,{sway:.2}),nt($i(9,7,t+3),n.canopy[(t+1)%3],-13,13,8,{sway:.1}),nt(Pe(2.4,1.8,14,{bend:2,flare:.3}),n.trunk,-13,0,8,{sway:0})];for(let i=0;i<9;i++){let s=i*2.4+t,r=6+i*1.9,a=33+19*Math.sqrt(Math.max(0,1-(r/26)**2));e.push(nt(ae(2.1+ee(i,t)*1.6,i,0,1),n.glow,2+Math.cos(s)*r,a,1+Math.sin(s)*r,{sy:.4,glow:!0,sway:.2}))}return e},cypress:(n,t)=>[nt(Pe(3.4,2.4,14,{bend:0,seed:t}),n.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([e,i,s,r,a],o)=>[nt(ae(e,t*5+o,.12),n.canopy[(t+o)%3],i,s,r,{sy:a,sway:.3+o*.15,round:1}),...Qs(9,e,i,s,r,n.canopy,o+t,{flat:a,size:2.2,sway:.3+o*.15})])],maple:(n,t)=>[nt(Pe(4.4,2.6,32,{bend:4,seed:t+4}),n.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(e=>nt(ae(1.5,e,.2,1),"#2a211a",Math.cos(e*2.2)*3.5,6+e*6,Math.sin(e*2.2)*3.5,{sy:.55,sway:0})),He(1.8,.8,16,n.trunk,0,20,0,.8),He(1.6,.8,15,n.trunk,0,21,0,-.8,-.4),...Ki(n,t,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],root:(n,t)=>{let e=[nt(Pe(9,5.5,24,{bend:4,seed:t,flare:.9,seg:10}),n.trunk,0,0,0,{sway:0}),...Ki(n,t,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];for(let i=0;i<6;i++){let s=i/6*6.283+ee(t)*2;e.push(nt(new ms(9+i%2*3,1.9,5,Math.max(5,9-xi*3),Math.PI),n.trunk,Math.cos(s)*12,-1,Math.sin(s)*12,{ry:-s,sway:0}))}for(let i=0;i<4;i++)e.push(nt(ae(2,i,0,1),n.glow,Math.cos(i*1.7+t)*11,41-i*1.2,Math.sin(i*1.7+t)*11,{glow:!0,sway:.3}));return e},thorn:(n,t)=>{let e=[nt(Pe(4.6,2.6,28,{bend:9,seed:t}),n.trunk,0,0,0,{sway:0})],i=ee(t,5)*6.28,s=Math.cos(i)*9,r=Math.sin(i)*9;e.push(nt(Pe(2.6,1,30,{bend:-12,seed:t,flare:0}),n.trunk,s,27,r,{sway:.3}),He(1.9,.6,22,n.trunk,s*.6,20,r*.6,.9),He(1.7,.5,20,n.trunk,s*.5,18,r*.5,-.8,.6));for(let a=0;a<16;a++){let o=a*2.4,c=8+a*3,l=Math.min(1,c/28)**2;e.push(nt(jh(1.3,8+4*ee(a,t),5),n.canopy[(t+a)%3],s*l*(c>28?1-(c-28)/40:1)+Math.cos(o)*4,c,r*l*(c>28?1-(c-28)/40:1)+Math.sin(o)*4,{rz:-Math.cos(o)*1.25,rx:Math.sin(o)*1.25,sway:.2}))}return e},birch:(n,t)=>{let e="#e8e4d0",i=[ka(n.canopy[2],n.grass[0],.45),ka(n.canopy[1],n.grass[0],.3),n.canopy[2]],s=[nt(Pe(2.6,1.3,50,{bend:2.5,seed:t+7,flare:.4}),e,0,0,0,{sway:0})];for(let r=0;r<8;r++){let a=4+r*5.6,o=2.6-1.3*a/50+.15,c=r*2.1+t;s.push(nt(Wd(1.9,.6,.5),"#2a2438",Math.cos(c)*o,a,Math.sin(c)*o,{ry:-c+Math.PI/2,sway:0}))}return s.push(He(1,.5,14,e,0,30,0,.7,.2,{seed:t}),He(.9,.4,12,e,0,34,0,-.8,-.3,{seed:t+1})),s.concat(Ki(Object.assign({},n,{canopy:i}),t,[[9,1,52,0],[7,-8,44,4],[7,8,46,-3],[6,2,40,-8],[6.5,-3,59,2]],{sy:.95,n:10,wob:.2,sway:1.1}))},bloom:(n,t)=>{let e=[n.flower[1],"#f8f4e4",n.flower[0]],i=[e[t%3],ka(e[t%3],"#f8f4e4",.45),e[(t+1)%3]],s="#4a3524";return[nt(Pe(4,2.4,26,{bend:5,seed:t+3}),s,0,0,0,{sway:0}),He(1.8,.8,15,s,0,17,0,.9),He(1.6,.7,14,s,0,19,0,-.9,.5),...Ki(Object.assign({},n,{canopy:i}),t,[[14,0,36,0],[10,-11,31,4],[10,10,32,-4],[9,2,29,10],[8.5,0,46,0]],{wob:.18,n:18}),...Array.from({length:6},(r,a)=>nt(ae(1.3,a,0,1),i[a%3],Math.cos(a*2.3+t)*(11+a),.6,Math.sin(a*2.3+t)*(9+a),{sy:.22,sway:0}))]},poplar:(n,t)=>{let e=[nt(Pe(3,1.6,22,{bend:1,seed:t+5}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<5;i++){let s=20+i*10.5,r=7.6-Math.abs(i-1.6)*1.25,a=.25+i*.18;e.push(nt(ae(r,t*4+i,.16),n.canopy[(t+i)%3],Math.sin(i+t)*.8,s,Math.cos(i*1.3+t)*.8,{sy:1.5,sway:a,round:1}),...Qs(8,r,0,s,0,n.canopy,t+i*3,{flat:1.5,size:2,sway:a}))}return e},sapling:(n,t)=>{let e=[ka(n.canopy[1],n.grass[0],.5),n.canopy[2],ka(n.canopy[0],n.grass[1],.4)];return[nt(Pe(1.6,.8,22,{bend:3,seed:t+9,flare:.3}),n.trunk,0,0,0,{sway:.15}),He(.6,.3,8,n.trunk,0,14,0,.8,0,{sway:.4}),...Ki(Object.assign({},n,{canopy:e}),t,[[7,0,26,0],[5,-5,22,3],[5,5,23,-2]],{sway:1.2,n:8})]},fir:(n,t)=>{let e=[nt(Pe(3,1,66,{bend:.8,seed:t+2}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<8;i++){let s=i/7;e.push(nt(qd(13-s*10,12-s*3,t*7+i),n.canopy[(t+i)%3],0,8+i*7.6,0,{sway:.3+s*.6,ry:i*1.1,lit:-.1+s*.16}))}return e.push(nt(jh(1.6,9,5),n.canopy[t],0,71,0,{sway:1})),e},twist:(n,t)=>{let e=ee(t+11,5)*6.28,i=Math.cos(e),s=Math.sin(e);return[nt(Pe(4.4,2,30,{bend:14,seed:t+11}),n.trunk,0,0,0,{sway:0}),He(2,.9,20,n.trunk,i*8,22,s*8,-i*1.1,s*1.1,{bend:5,seed:t}),He(1.6,.7,14,n.trunk,i*4,18,s*4,i*1.2,-s*1.2,{bend:3,seed:t+2}),...Ki(n,t,[[12,i*20,33,s*20],[9,i*6,40,s*6],[8,-i*10,29,-s*10],[7,i*30,29,s*30]],{sy:.42,wob:.2,n:12})]},mangrove:(n,t)=>{let e=[nt(Pe(3.4,2.2,26,{bend:2,seed:t,flare:0}),n.trunk,0,8,0,{sway:0})];for(let i=0;i<7;i++){let s=i/7*6.283+ee(t)*2,r=8+3*ee(i,t);e.push(nt(new ms(r,1.1,4,Math.max(4,7-xi*3),Math.PI/2),n.trunk,0,0,0,{rz:Math.PI/2,ry:s,sway:0}))}return e.concat(Ki(n,t,[[15,0,40,0],[10,-11,35,5],[10,11,36,-5],[9,2,46,-6]],{sy:.7,wob:.16}))},stalk:(n,t)=>{let e=ee(t+4,5)*6.28,i=[nt(Pe(2.6,1.8,48,{bend:6,seed:t+4,flare:.6}),n.trunk,0,0,0,{sway:.1})];for(let s=0;s<3;s++){let r=22+s*12,a=6*(r/48)**2,o=12-s*3.2,c=.2+s*.15;i.push(nt($i(o,o*.55,t+s),n.canopy[(t+s)%3],Math.cos(e)*a,r,Math.sin(e)*a,{sway:c,round:1}),nt(Me(o*.85,o*.6,1.2,10),n.glow,Math.cos(e)*a,r-.4,Math.sin(e)*a,{glow:!0,sway:c}))}return i},crystal:(n,t)=>{let e=[nt(Pe(4,1.8,34,{bend:5,seed:t+6}),n.trunk,0,0,0,{sway:0}),He(1.6,.6,16,n.trunk,0,22,0,.9,.3,{seed:t}),He(1.5,.6,15,n.trunk,0,25,0,-.85,-.4,{seed:t+1})];for(let i=0;i<9;i++){let s=i*2.4+t,r=4+7*ee(i,t),a=26+12*ee(t,i),o=2+2.5*ee(i+3,t);e.push(nt(Me(0,o*.6,o*2.6,5),i%3?n.glow:"#a8dce4",Math.cos(s)*r,a,Math.sin(s)*r,{rz:-Math.cos(s)*.5,rx:Math.sin(s)*.5,glow:!0,sway:.15}))}return e},ashen:(n,t)=>{let e=[nt(Pe(5,2.2,36,{bend:4,seed:t+8}),"#1a1626",0,0,0,{sway:0}),He(1.8,.5,18,"#2a2438",0,20,0,.9,0,{seed:t}),He(1.6,.5,15,"#2a2438",0,26,0,-1,.5,{seed:t+3}),He(1.2,.4,10,"#1a1626",0,31,0,.3,-.9,{seed:t+5})];for(let i=0;i<6;i++){let s=i*2.1+t,r=4+i*5,a=4.6-i*.4;e.push(nt(Wd(.9,2.6,.6),i%2?"#ff6a5f":"#f0a040",Math.cos(s)*a,r,Math.sin(s)*a,{ry:-s,glow:!0,sway:0}))}for(let i=0;i<3;i++)e.push(nt(ae(1.2,i,.3,1),"#ff6a5f",Math.cos(i*2+t)*12,1,Math.sin(i*2+t)*10,{sy:.4,glow:!0,sway:0}));return e},spire:(n,t)=>{let e=(i,s,r,a,o,c,l)=>{let h=new Os(i,s,7,4),f=h.attributes.position;for(let u=0;u<f.count;u++){let m=f.getY(u),x=m/s+.5,M=1+.22*(ee(Math.round(m),Math.round(Math.atan2(f.getZ(u),f.getX(u))*3)+l)-.5)*(1-x);f.setX(u,f.getX(u)*M+Math.sin(x*3+l)*i*.2),f.setZ(u,f.getZ(u)*M)}return nt(h,c,r,s/2,a,{rz:o,sway:0})};return[e(11,76,0,0,.03,n.canopy[t],t),e(7.5,44,11,4,-.16,n.canopy[(t+1)%3],t+3),e(6,30,-10,6,.2,n.canopy[(t+2)%3],t+5),nt(ae(2,1,.3,1),n.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:!0,sway:0,rz:.08}),nt(ae(1.6,2,.3,1),n.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:!0,sway:0,rz:-.2})]}},Jc=(n,t,e,i,s,r,a=2.6,o=0)=>Array.from({length:n},(c,l)=>{let h=l/n*6.283;return nt(ae(a*.62,l,0,1),e,i+Math.cos(h)*t,s,r+Math.sin(h)*t,{sy:.4,sx:1.25,ry:-h,short:o})}),$s=(n,t,e,i,s,r,a=0,o=0)=>Array.from({length:e},(c,l)=>{let h=l*2.39996+t,f=i*Math.sqrt((l+.4)/e),u=.65+.6*ee(l,t+e);return nt(Ks(r,s*u,s*.45*ee(t+3,l),h),n.grass[(t+l)%3],a+Math.cos(h)*f,0,o+Math.sin(h)*f,{lit:.05*(l%3),short:1})}),Yd={shrub:(n,t)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([e,i,s,r],a)=>[nt(ae(e,t*5+a,.15),n.shrub[(t+a)%3],i,s,r,{sy:.86,sway:.4,round:1}),...Qs(8,e,i,s,r,n.shrub,t+a,{flat:.86,size:1.9,sway:.4})]),...t===1?[0,1,2,3,4].map(e=>nt(ae(1.1,e,0,1),n.flower[e%3],Math.cos(e*2.4)*7,9+e%3*2,Math.sin(e*2.4)*6,{sway:.4})):[]],thicket:(n,t)=>{let e=[];for(let i=0;i<13;i++){let s=i*2.4+t,r=14*Math.sqrt((i+.5)/13),a=28+ee(i,t)*16;e.push(nt(Ks(4.4,a,5+7*ee(t,i),s,.55),n.canopy[(i+t)%3],Math.cos(s)*r,0,Math.sin(s)*r*.7,{sway:1.1}))}return e.concat($s(n,t,7,13,14,2.4))},grass:(n,t)=>$s(n,t,9,5,11,1.9),fern:(n,t)=>Array.from({length:8},(e,i)=>{let s=i/8*6.283+t*.4,r=9+3*ee(i,t);return nt(Ks(4.2,r,10+2*ee(t,i),s),n.grass[(t+i)%2],0,0,0,{lit:.04*(i%3),short:1})}),flower:(n,t)=>[0,1,2].flatMap(e=>{let i=e*2.1+t,s=Math.cos(i)*3.6,r=Math.sin(i)*3.6,a=7+e*1.6;return[nt(Me(.4,.5,a,4),n.grass[0],s,a/2,r,{short:1}),nt(Ks(1.8,5,3.4,i),n.grass[1],s,0,r,{short:1}),...Jc(5,1.9,n.flower[(t+e)%3],s,a,r,2.3,1),nt(ae(1.05,e,0,1),n.flower[(t+e+1)%3],s,a+.4,r,{sy:.7,short:1})]}),mush:(n,t)=>{let e=["#a8302a","#c88a30","#6a4c9a"][t];return[nt(Pe(1.7,1.1,5.5,{bend:.6,flare:.3}),"#e8e4d0",0,0,0,{sway:0}),nt($i(5.2,4.2,t),e,0,5,0,{sway:0}),nt(Pe(1.1,.8,3.4,{bend:.4,flare:.3}),"#e8e4d0",5,0,2.5,{sway:0}),nt($i(3.1,2.6,t+1),e,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>nt(ae(.75,i,0,1),"#f8f4e4",Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},rock:(n,t)=>{let e=["#7c7886","#928e80","#625e6e"][t];return[nt(In(9,t+1,.2),e,0,2.6,0,{sy:.68,sz:.86,sway:0}),nt(In(4.6,t+4,.2),e,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),nt(In(3,t+7,.2),e,-8,.8,5,{sy:.7,sway:0,lit:-.05}),nt(ae(5,t,.2,1),n.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},reed:(n,t)=>[...Array.from({length:6},(e,i)=>{let s=i*2.4+t;return nt(Ks(2,20+8*ee(i,t),5*ee(t,i)+1,s,.5),n.grass[(t+i)%3],Math.cos(s)*3.4,0,Math.sin(s)*3.4,{short:1})}),...[0,1].flatMap(e=>[nt(Me(.45,.55,23+e*4,4),n.grass[(t+1)%3],e*4-2,11.5+e*2,e*2-1),nt(ae(1.5,e,0,1),"#6a4c34",e*4-2,24+e*4,e*2-1,{sy:2})])],lily:(n,t)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([e,i,s],r)=>nt(new Yi(e,e*.9,.7,12,1,!1,.35+r,5.8),n.grass[(t+r)%3],i,.6,s,{sway:0,lit:.05})),...Jc(6,1.9,n.flower[t],1,1.9,.5,2.4),...Jc(4,.9,n.flower[t],1,2.8,.5,1.9),nt(ae(.9,1,0,1),"#f0e070",1,3.2,.5)],house:null},Kh="#a67c4e",$h="#c69c66",Zd="#7c5836",bs={stone:(n,t)=>[nt(In(7.5,t+2,.16,2),["#7c7886","#8f8b7e","#625e6e"][t],0,11,0,{sy:2.1+t*.3,sz:.62,rz:(t-1)*.09,sway:0}),nt(ae(4.6,t,.2,1),n.grass[0],2,1,4,{sy:.4,sway:0}),nt(In(3.2,t+5,.2),"#6e6a78",8,1,2,{sy:.7,sway:0})],flowerbed:(n,t)=>[0,1,2,3,4,5,6].flatMap(e=>{let i=e*2.4,s=2.6*Math.sqrt(e)+1,r=Math.cos(i)*s*1.5,a=Math.sin(i)*s*1.3,o=5+3*ee(e,t);return[nt(Me(.35,.45,o,3),n.grass[0],r,o/2,a,{short:1}),...Jc(5,1.6,n.flower[(t+e)%3],r,o,a,2,1),nt(ae(.9,e,0,1),"#f0e070",r,o+.3,a,{sy:.7,short:1})]}).concat($s(n,t,8,10,7,1.6)),stump:(n,t)=>[nt(Pe(7.6,6.2,9,{seed:t,flare:.45,seg:12}),n.trunk,0,0,0,{sway:0}),nt(Me(6.1,6.1,.5,14),"#d09a50",0,9.1,0,{sway:0}),nt(Me(3.9,3.9,.5,12),"#b8803c",0,9.3,0,{sway:0}),nt(Me(1.6,1.6,.5,9),"#d8a860",0,9.5,0,{sway:0}),...t?[nt($i(3,1.6,t),"#e0a050",7,4,2,{sway:0})]:[]],log:(n,t)=>[nt(Me(4.6,5,34,12),n.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),nt(Me(4,4,.6,12),"#d09a50",17.2,4.2,0,{rz:Math.PI/2,sway:0}),nt(Me(4.3,4.3,.6,12),"#d09a50",-17.2,4.2,0,{rz:Math.PI/2,sway:0}),He(1.6,.9,7,n.trunk,4,7,0,-.5,.4,{sway:0}),nt(ae(5,t,.2,1),n.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],fernbed:(n,t)=>[-8,0,8].flatMap((e,i)=>Array.from({length:6},(s,r)=>{let a=r/6*6.283+i;return nt(Ks(3.6,8,9,a),n.grass[(t+r)%3],e,0,i*5-5,{short:1})})),mound:(n,t)=>[nt($i(27,10,t,.08),n.gnd,0,0,0,{sway:0,round:1}),nt(In(4.4,t,.2),"#7c7886",4,13,0,{sy:1.7,sway:0}),...$s(n,t,8,20,9,1.8)],web:(n,t)=>[nt(Pe(1.5,.9,25,{bend:3,seed:t}),"#4a3524",-13,0,0,{sway:0}),nt(Pe(1.5,.9,25,{bend:3,seed:t+2}),"#4a3524",13,0,0,{sway:0}),...[0,1,2,3].map(e=>nt(Me(.3,.3,27,4),"#e8e4d0",0,15,0,{rz:Math.PI/2+e*Math.PI/4,sway:.2})),...[4,7.5,11].map(e=>nt(new ms(e,.28,4,10),"#e8e4d0",0,15,0,{sway:.2}))],bones:(n,t)=>[nt(ae(3.6,t,.08,2),"#ece6d4",0,3,0,{sway:0}),nt(ae(.9,1,0,1),"#2a2430",1.3,3.2,3,{sway:0}),nt(ae(.9,1,0,1),"#2a2430",-1.3,3.2,3,{sway:0}),...[[6,2,.5+t,9],[-5,-2,-.4,7]].flatMap(([e,i,s,r])=>[nt(Me(.7,.7,r,6),"#d4cebc",e,1,i,{rz:Math.PI/2,ry:s,sway:0}),nt(ae(1.2,1,0,1),"#d4cebc",e+Math.cos(s)*r/2,1,i-Math.sin(s)*r/2,{sway:0}),nt(ae(1.2,1,0,1),"#d4cebc",e-Math.cos(s)*r/2,1,i+Math.sin(s)*r/2,{sway:0})])],glowshroom:(n,t)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([e,i,s,r],a)=>[nt(Pe(1.7*r/6+.4,1.1*r/6+.3,s,{bend:.8,seed:a+t,flare:.3}),"#e8e4d0",e,0,i,{sway:0}),nt($i(r,r*.75,a+t),a===1?n.flower[t]:n.glow,e,s,i,{glow:!0,sway:0})]),column:(n,t)=>{let e=t===2?40:t===1?28:18,i=[nt(Me(8,8.6,4,14),"#b8b09c",0,2,0,{sway:0})];for(let s=0;s<Math.round(e/9);s++)i.push(nt(Me(5.9,6.1,8.4,12),s%2?"#b0a48a":"#a69a80",Math.sin(s*5+t)*.5,8+s*8.8,Math.cos(s*3+t)*.5,{ry:s*.4,sway:0}));return i.push(t===2?nt(Me(8.4,6.4,4,14),"#c8c0ac",0,e+6,0,{sway:0}):nt(In(5.8,t,.22),"#b0a48a",0,e+3,0,{sy:.5,sway:0}),nt(Me(5,5.4,8,12),"#a69a80",13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),nt(ae(4.6,t,.2,1),n.shrub[t],-5,2,5,{sy:.6,sway:.1})),i},rubble:(n,t)=>[0,1,2,3,4].map(e=>nt(In(5-e*.7,e+t*5,.24),["#928e80","#b0a48a","#7a7684"][(t+e)%3],Math.cos(e*2.4)*e*3.2,1,Math.sin(e*2.4)*e*2.6,{sy:.75,ry:e+t,sway:0})),ivy:(n,t)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([e,i,s],r)=>[nt(ae(e,t+r,.18),n.shrub[(t+r)%3],i,2,s,{sy:.42,sway:.2,round:1}),...Qs(7,e,i,2,s,n.shrub,r+t,{flat:.45,size:1.8,sway:.2})]),leafpile:(n,t)=>[nt(ae(10,t,.14),n.canopy[t],0,.6,0,{sy:.32,sway:0,round:1}),nt(ae(6,t+2,.14),n.canopy[(t+1)%3],8,.5,3,{sy:.34,sway:0}),...Qs(16,10,0,.6,0,n.canopy,t,{flat:.34,size:1.8,sway:0})],gear:(n,t)=>[nt(new ms(7,1.9,6,16),"#b0743a",0,8.6,0,{sway:0}),...Array.from({length:8},(e,i)=>{let s=i/8*6.283;return nt(Me(1.3,1.6,3.4,5),"#a8682a",Math.cos(s)*9.4,8.6+Math.sin(s)*9.4,0,{rz:s-Math.PI/2,sway:0})}),nt(Me(2.6,2.6,3.6,10),"#7a5a38",0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(e=>nt(Me(.8,.8,13,6),"#9a6632",0,8.6,0,{rz:e*Math.PI/2,sway:0})),nt(In(5,t,.2),"#6a5848",4,1,5,{sy:.5,sway:0})],crystal:(n,t)=>[0,1,2,3,4].map(e=>{let i=e*2.5+t,s=[5,3.8,3.2,2.6,2][e];return nt(Me(0,s*.62,s*1.5,6),[n.glow,"#a8dce4",n.flower[t]][e%3],Math.cos(i)*e*2,s*3.1,Math.sin(i)*e*2,{rz:-Math.cos(i)*.09*e,rx:Math.sin(i)*.09*e,glow:!0,sway:0})}).concat([0,1,2,3,4].map(e=>{let i=e*2.5+t,s=[5,3.8,3.2,2.6,2][e];return nt(Me(s*.62,s*.5,s*2.4,6),[n.glow,"#a8dce4",n.flower[t]][e%3],Math.cos(i)*e*2,s*1.2,Math.sin(i)*e*2,{rz:-Math.cos(i)*.09*e,rx:Math.sin(i)*.09*e,glow:!0,sway:0,lit:-.14})}),[nt(In(6.4,t,.22),"#3b3350",0,.6,0,{sy:.4,sway:0})]),burrow:(n,t)=>[nt($i(21,11,t,.1),n.gnd,0,0,0,{sway:0,round:1}),nt(ae(8,t,.06),"#0d0b14",0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(e=>nt(In(3,e+t,.2),"#55505e",Math.cos(e*.8-.1)*11,1+Math.sin(e*.8-.1)*7,17,{sway:0})),...$s(n,t,6,14,8,1.8)],voidpool:(n,t)=>[nt(Me(16,17,.8,20),"#2a2438",0,.5,0,{sway:0}),nt(Me(13.5,13.5,.9,20),n.glow,0,.8,0,{glow:!0,sway:0}),nt(Me(8,8,.9,16),"#e0b8ff",1,1,1,{glow:!0,sway:0}),...Array.from({length:9},(e,i)=>{let s=i/9*6.283;return nt(In(2.6+1.5*ee(i,t),i,.25),"#3a2f5a",Math.cos(s)*16.4,1,Math.sin(s)*16.4,{sway:0})})],thornbush:(n,t)=>[nt(ae(8,t,.18),n.shrub[t],0,6,0,{sway:.3,round:1}),nt(ae(5.6,t+2,.18),n.shrub[(t+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(e,i)=>{let s=i*2.4;return nt(jh(.95,8+3*ee(i,t),5),n.canopy[(t+i)%3],Math.cos(s)*7,5+i%4*2.2,Math.sin(s)*7,{rz:-Math.cos(s)*1.15,rx:Math.sin(s)*1.15,sway:.3})})],lava:(n,t)=>[nt(ae(11,t,.16),"#2a1c20",0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(e=>nt(ae(5.2-e*.7,e+t,.22,1),e%2?"#f0a040":n.glow,Math.cos(e*2.1+t)*e*3,1,Math.sin(e*2.1+t)*e*2.2,{sy:.12,sx:1.7,ry:e*.9+t,glow:!0,sway:0}))],spike:(n,t)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([e,i,s,r],a)=>{let o=new Os(e,i,7,3);return nt(o,n.canopy[(t+a)%3],s,i/2,r,{sway:0,rz:(t-1)*.12-s*.02})}).concat([nt(In(5.5,t,.25),n.canopy[(t+1)%3],0,.4,1,{sy:.4,sway:0})]),rail:(n,t)=>[...[-20,20].flatMap(e=>[nt(Me(2.3,2.7,16,9),Kh,e,8,0,{sway:0}),nt(ae(2.9,1,0,1),$h,e,16.4,0,{sy:.75,sway:0})]),nt(Me(1.5,1.5,40,7),$h,0,13,0,{rz:Math.PI/2,sway:0}),nt(Me(1.2,1.2,40,7),Kh,0,7.4,0,{rz:Math.PI/2,sway:0}),nt(Me(.9,.9,12,6),Zd,t*8-8,10,0,{rz:.5,sway:0})],shore:(n,t)=>{let e=n.tree==="spire",i=e?["#3b3350","#4a3a48","#2a2438"]:["#8d8a84","#a29d90","#77747c"];return Array.from({length:6},(r,a)=>{let o=3.9+1.7*ee(a,t+2);return nt(In(o,a+t*6,.15,1),i[(a+t)%3],-17+a*6.9+ee(t,a),2.2,ee(a+3,t)*2.4-1.2,{sy:.95,sx:1.05,ry:a,sway:0,lit:.08*(ee(a,t)-.5)})}).concat(e?[nt(ae(2,t,.2,1),n.glow,4,1.2,4.4,{sy:.5,sx:3,glow:!0,sway:0})]:[nt(ae(3.4,t,.2,1),n.grass[t],-6+t*7,1.6,-4,{sy:.6,sway:.2}),...$s(n,t,4,4,8,1.7,10-t*9,-5)])}};bs.bush=(n,t)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([e,i,s,r],a)=>[nt(ae(e,t*7+a,.17),n.canopy[(t+a)%3],i,s,r,{sy:.6,sway:.14,round:1}),...Qs(a?7:12,e,i,s,r,n.canopy,t*3+a,{flat:.62,size:2.6,sway:.2})]);bs.crag=(n,t)=>{let e=n.crag||["#8a8678","#5c584e"];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(t===1?1:0).map(([i,s,r,a,o],c)=>nt(In(i*(.86+.24*ee(c,t)),t*9+c,.26),new Ot(e[0]).lerp(new Ot(e[1]),(c*.37+t*.2)%1),s,r,a,{sy:o,ry:ee(t,c)*3,rz:(ee(c+4,t)-.5)*.5,sway:0}))};bs.cobble=(n,t)=>{let e=[],i=new Ot(n.gnd).lerp(new Ot("#9a958a"),.62);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=ee(r+t*5,s),o=ee(s+3,r+t),c=-15+r*10+(s%2?1.6:-1.6)+(a-.5)*1.4,l=-15+s*10+(o-.5)*1.4;e.push(nt(ae(5.1+a*.7,r*4+s+t*16,.07,1),i,c,.1,l,{sy:.24,sx:.96+.1*o,sway:0,lit:(a-.5)*.2}))}return e.concat(t===1?[]:$s(n,t,4,1.5,3.4,1.2,t?5:-5,t?-5:5))};bs.deck=(n,t)=>[-13,13].map(e=>nt(Me(2,2,40,7),Zd,0,.4,e,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(e=>{let i=new Yi(3.7,3.7,40.6+ee(e,t)*1.6,8,1);return i.scale(1,1,.36),nt(i,[Kh,$h,"#b48a58","#9a7044"][(e+t*2)%4],-16+e*8,2.5+ee(t,e)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));var Qh=["tree","shrub","thicket","grass","fern","flower","mush","rock","reed","lily"],Yx=[...Object.keys(bs),"reed","lily"],Zx=Object.keys(tl),jx=new Set(["shroom","root","spire","stalk","crystal","ashen"]),Kx=new Set(["tree","bush","thicket","crag","shrub","column","mound","stone","thornbush","web"]),Qi=(n,t,e)=>{let i=n*374761393+t*668265263+e*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Jh=n=>{xi=n?1:0},$x=(n,t,e,i)=>t==="tree"?()=>tl[tl[i]?i:n.tree](n,e):t==="ruin"?()=>bs.column(n,e):Yd[t]?()=>Yd[t](n,e):bs[t]?()=>bs[t](n,e):null;function jd(n,t,e,{small:i=new Set(["grass","flower","lily"]),tint:s=.1}={}){let r=new Yt,a=new Map,o=[],c=new ue,l=new Ee,h=new q,f=new q,u=new q(0,0,1),m=0,x=0;for(let g of t){let y=((g.v|0)%3+3)%3,b=g.t==="tree"?tl[g.k]?g.k:n.tree:"",w=g.t+"|"+y+"|"+b,v=a.get(w);if(!v){let S=$x(n,g.t,y,b);if(!S)continue;v={kind:g.t,tk:b,v:y,build:S,list:[]},a.set(w,v)}v.list.push(g)}for(let g of a.values()){let y=g.list.length,b=g.build(),w=[[Xd(b.filter(v=>!v.glow)),e.solid],[Xd(b.filter(v=>v.glow)),e.glow]].filter(v=>v[0]);g.mat=new Float32Array(y*16),g.xy=new Float32Array(y*2),g.col=new Float32Array(y*3),x+=y,g.list.forEach((v,S)=>{let p=Qi(v.x|0,v.y|0,7),d=v.sc||.85+Qi(v.x|0,v.y|0,3)*.3,_=v.rot===void 0?1+(Qi(v.x|0,v.y|0,5)-.5)*2*s:1+(Qi(v.x|0,v.y|0,5)-.5)*s;l.setFromAxisAngle(u,v.rot===void 0?p*Math.PI*2:v.rot),h.set(d,d,d),f.set(v.x,v.y,v.z||0),c.compose(f,l,h),g.mat.set(c.elements,S*16),g.xy[S*2]=v.x,g.xy[S*2+1]=v.y,g.col[S*3]=_*(1+(p-.5)*s*.6),g.col[S*3+1]=_,g.col[S*3+2]=_*(1-(p-.5)*s*.6),g.kind==="tree"&&jx.has(g.tk)?o.push({x:v.x,y:v.y,z:30+(v.z||0),col:g.tk==="ashen"?"#ff6a5f":n.glow}):(g.kind==="glowshroom"||g.kind==="crystal"||g.kind==="voidpool"||g.kind==="lava")&&S%2===0&&o.push({x:v.x,y:v.y,z:12,col:n.glow})}),g.list=null,g.ims=w.map(([v,S])=>{let p=new Rn(v,S,y);return p.castShadow=S===e.solid&&!i.has(g.kind),p.receiveShadow=S===e.solid,Kx.has(g.kind)||(p.renderOrder=6),p.frustumCulled=!1,p.count=0,p.setColorAt(0,Ba.set("#fff")),m+=y*v.attributes.position.count/3,r.add(p),p})}let M=0;return r.userData.update=g=>{M=0;for(let y of a.values()){let b=y.xy.length/2,[w]=y.ims,v=0,S=w.instanceMatrix.array,p=w.instanceColor.array;for(let d=0;d<b;d++)g(y.xy[d*2],y.xy[d*2+1])&&(S.set(y.mat.subarray(d*16,d*16+16),v*16),p.set(y.col.subarray(d*3,d*3+3),v*3),v++);for(let d of y.ims)d!==w&&(d.instanceMatrix.array.set(S.subarray(0,v*16)),d.instanceColor.array.set(p.subarray(0,v*3))),d.count=v,d.visible=v>0,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0;M+=v}},r.userData.glows=o,r.userData.count=x,r.userData.tris=m,r.userData.info=()=>({items:x,drawn:M}),r.userData.dispose=()=>{for(let g of a.values())for(let y of g.ims)y.geometry.dispose(),y.dispose()},r}function Kd(n,{deck:t=!0}={}){let{map:e,ground:i,MW:s,MH:r,T:a}=n,o=[];if(!i)return o;let c=(f,u)=>f>=0&&u>=0&&f<s&&u<r&&!e[u*s+f],l=(f,u)=>c(f,u)&&i[u*s+f]===3,h=n.deckEW;for(let f=0;f<r;f++)for(let u=0;u<s;u++){if(!c(u,f)||i[f*s+u]===3)continue;let m=i[f*s+u]===4,x=(u+.5)*a,M=(f+.5)*a,g=Math.floor(Qi(u,f,31)*3);m&&t&&o.push({t:"deck",x,y:M,v:g,sc:a/40,rot:!h||h[f*s+u]?0:Math.PI/2});for(let[y,b,w]of[[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(l(u+y,f+b)){let v=m?a/2-1.5:a/2-2.5;o.push({t:m?"rail":"shore",x:x+y*v,y:M+b*v,v:(g+y+2*b+3)%3,sc:a/40,rot:w,dx:y,dy:b})}}return o}function tf(n,t,e=[]){let i=[],{map:s,ground:r,MW:a,MH:o,T:c}=t,l=a*o,h=u=>r&&r[u]===3,f=(u,m)=>e.every(x=>Math.hypot(x.x-u,x.y-m)>x.r);return n.extras.forEach(([u,m],x)=>{let M=u==="reed"||u==="lily",g=0;for(let y=0;y<m*30&&g<m;y++){let b=Math.floor(Qi(y,x,a)*l),w=b%a,v=b/a|0;if(s[b])continue;if(M){if(u==="lily"?!h(b):!(h(b)||[b-1,b+1,b-a,b+a].some(d=>d>=0&&d<l&&h(d))))continue}else if(h(b)||r&&(r[b]===2||r[b]===4||r[b]>=5))continue;let S=(w+.2+Qi(w,v,x+11)*.6)*c,p=(v+.2+Qi(w,v,x+13)*.6)*c;f(S,p)&&(i.push({t:u,x:S,y:p,v:Math.floor(Qi(w,v,x)*3)}),g++)}}),i}var $e=(n,t)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Ha=new Float32Array(65536);for(let n=0;n<65536;n++)Ha[n]=$e(n&255,(n>>8)+911);function Nn(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,c=(i&255)<<8,l=(i+1&255)<<8,h=Ha[c+a],f=Ha[l+a];return(h+(Ha[c+o]-h)*s)*(1-r)+(f+(Ha[l+o]-f)*s)*r}function Jd(n,t,e){let i=n/e,s=t/e,r=Math.floor(i),a=Math.floor(s),o=9;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=r+l,f=a+c,u=h+.15+.7*$e(h,f)-i,m=f+.15+.7*$e(h+77,f-31)-s,x=u*u+m*m;x<o&&(o=x)}return Math.sqrt(Math.max(0,1-o*.95))}var Be=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},wn=n=>{let t=new Ot(n);return[t.r,t.g,t.b]},Ye=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],el={oak:{h:25,lump:24,up:11,rough:2,side:["#6b5238","#8a6a46"],leaf:1,dot:[["shrub",.22],["flower",.12]]},pine:{h:26,lump:20,up:12,rough:3,side:["#4c4a3e","#6a6854"],leaf:1,dot:[["shrub",.2],["fern",.2]]},willow:{h:23,lump:26,up:8,rough:2,side:["#3e3022","#5a4630"],leaf:1,dot:[["reed",.2],["shrub",.14]]},dead:{h:23,lump:30,up:7,rough:7,side:["#4a4654","#6e6a78"],top:["#7a7686","#5c5868"],moss:.25,dot:[["bones",.04],["rock",.14]]},shroom:{h:20,lump:28,up:8,rough:3,side:["#4a3a2a","#6a563c"],top:["#7a7038","#5f6a34"],moss:.5,dot:[["glowshroom",.2],["mush",.16]]},cypress:{h:21,lump:34,up:5,rough:8,side:["#7a7466","#a49c88"],top:["#aaa290","#8a8474"],moss:.45,dot:[["rubble",.16],["ivy",.2]]},maple:{h:25,lump:23,up:11,rough:3,side:["#5c3c26","#8a5a34"],leaf:1,dot:[["leafpile",.16],["shrub",.16]]},root:{h:24,lump:26,up:8,rough:6,side:["#221d30","#3b3350"],top:["#37304a","#274648"],moss:.3,dot:[["crystal",.1],["fern",.12]]},thorn:{h:22,lump:24,up:8,rough:8,side:["#241e34","#3a2f5a"],top:["#45386a","#2e264a"],moss:.2,dot:[["thornbush",.2]]},spire:{h:24,lump:22,up:9,rough:10,side:["#15111e","#2a2438"],top:["#2e273e","#1a1626"],moss:0,dot:[["spike",.16],["lava",.07]]}};function Qx(n,t,e=1){let{map:i,MW:s,MH:r,T:a}=n,o=el[t.tree]||el.oak,c=(f,u)=>f<0||u<0||f>=s||u>=r||i[u*s+f]?1:0,l=(f,u)=>{let m=f/a-.5,x=u/a-.5,M=Math.floor(m),g=Math.floor(x),y=m-M,b=x-g;return(c(M,g)*(1-y)+c(M+1,g)*y)*(1-b)+(c(M,g+1)*(1-y)+c(M+1,g+1)*y)*b};return{mass:l,height:(f,u,m=l(f,u))=>{if(m<.3)return-3;let x=Nn(f*.06,u*.06),M=m+(x-.5)*.1,g=Be(.36,.56,M),y=Be(.44,.72,M);return-3+e*((o.h+3)*g+y*o.up*Jd(f,u,o.lump)+(Nn(f*.11+40,u*.11)-.5)*o.rough*g+(m>.9?Nn(f*.02,u*.02)*5:0))},L:o,k3:e}}var Jx=16;function ty(n,t,e,i){let{map:s,ground:r,MW:a,MH:o,T:c}=n,l=e?10:Jx,h=a*l,f=o*l,u=document.createElement("canvas");u.width=h,u.height=f;let m=u.getContext("2d"),x=m.createImageData(h,f),M=x.data,g=new Uint8Array(a*o);for(let U=0;U<g.length;U++)g[U]=n.bld&&n.bld[U]?7:s[U]?0:r?r[U]===4?3:r[U]:0;let y=n.chunks.map(U=>({c:U,w:U.canvas.width,h:U.canvas.height,d:U.canvas.getContext("2d").getImageData(0,0,U.canvas.width,U.canvas.height).data,s:U.canvas.width/((U.tx1-U.tx0)*c)})),b=(U,k)=>{let Y=U/c,j=k/c;for(let et of y)if(Y>=et.c.tx0&&Y<et.c.tx1&&j>=et.c.ty0&&j<et.c.ty1){let W=(Math.min(et.h-1,Math.floor((k-et.c.ty0*c)*et.s))*et.w+Math.min(et.w-1,Math.floor((U-et.c.tx0*c)*et.s)))*4;return[et.d[W]/255,et.d[W+1]/255,et.d[W+2]/255]}return[.4,.45,.35]},w={};for(let U=0,k=0;U<g.length;U+=7){if(s[U])continue;let Y=g[U],j=w[Y]||(w[Y]=[0,0,0,0]);if(!(j[3]>900))for(let et=0;et<3;et++){let W=b((U%a+.2+.6*$e(U,et))*c,((U/a|0)+.2+.6*$e(et,U))*c);j[0]+=W[0],j[1]+=W[1],j[2]+=W[2],j[3]++}}let v=(U,k)=>{let Y=w[U];return Y&&Y[3]?[Y[0]/Y[3],Y[1]/Y[3],Y[2]/Y[3]]:k},S=v(0,wn(t.gnd)),p=v(1,Ye(wn(t.gnd),wn("#8a6a46"),.5)),d=v(2,wn("#a89a7c")),_=S.map(U=>Math.min(1,U*1.08)),A=Ye(S,p,.28),E=S.map(U=>U*.84),T=t.tree==="spire",C=T?wn("#241a22"):Ye(wn(t.gnd),wn("#4e3c28"),.6),D=T?wn("#3a2a30"):Ye(p,wn("#c8b48a"),.45),R=p.map(U=>U*.8),N=Ye(p,wn("#d8c8a0"),.28),O=wn(t.water.deep).map(U=>U*.7),z=d.map(U=>U*.66),G=new Float32Array(8);for(let U=0;U<f;U++){let k=(U+.5)/l-.5,Y=Math.floor(k),j=k-Y,et=Math.max(0,Y),W=Math.min(o-1,Y+1),st=(U+.5)/l*c;for(let pt=0;pt<h;pt++){let wt=(pt+.5)/l-.5,bt=Math.floor(wt),zt=wt-bt,ie=Math.max(0,bt),I=Math.min(a-1,bt+1),V=(pt+.5)/l*c,J=et*a+ie,Z=et*a+I,$=W*a+ie,lt=W*a+I,gt=g[J],rt=g[Z],xt=g[$],mt=g[lt],dt=gt,at=1,At=gt===3?1:0,B=Nn(V*.045,st*.045),kt=Nn(V*.13+31,st*.13+9);if(gt!==rt||gt!==xt||gt!==mt){G.fill(0),G[gt]+=(1-zt)*(1-j),G[rt]+=zt*(1-j),G[xt]+=(1-zt)*j,G[mt]+=zt*j,At=G[3];let Dt=-9,Gt=-9;for(let F=0;F<8;F++){if(!G[F])continue;let L=G[F]+(F===3?0:(Nn(V*.07+F*37,st*.07)-.5)*.3);L>Dt?(Gt=Dt,Dt=L,dt=F):L>Gt&&(Gt=L)}at=Dt-Gt}let vt;if(dt===0){let Dt=Nn(V*.011+5,st*.011);vt=Ye(S,_,Be(.35,.8,B)),vt=Ye(vt,E,Be(.52,.85,Dt)*.6),vt=Ye(vt,A,Be(.62,.9,kt)*.7);let Gt=.95+.1*kt;vt=[vt[0]*Gt,vt[1]*Gt,vt[2]*Gt]}else dt===1?(vt=Ye(p,R,Be(.4,.85,B)*.7),vt=Ye(vt,N,Be(.55,.9,kt)*.7),at<.3&&(vt=Ye(vt,R,(1-at/.3)*.45))):dt===3?vt=At<.62?Ye(C,O,Be(.5,.62,At)):O:dt===2?vt=Ye(z,S,Be(.6,.85,B)*.35):vt=b(V,st);if(dt!==3&&At>.1){let Dt=Be(.14,.46,At+(kt-.5)*.12);vt=Ye(vt,At>.34?C:D,Dt*.85)}let Xt=s[J]*(1-zt)*(1-j)+s[Z]*zt*(1-j)+s[$]*(1-zt)*j+s[lt]*zt*j,yt=1-.36*Be(.04,.45,Xt),fe=(U*h+pt)*4;M[fe]=vt[0]*yt*255,M[fe+1]=vt[1]*yt*255,M[fe+2]=vt[2]*yt*255,M[fe+3]=dt===0?255:196}}return m.putImageData(x,0,0),u}var ey=640,Br={hill:.2,hollow:.2,water:.2,share:.2,scale:420};function ny(n,t,e,i){let{map:s,ground:r,MW:a,MH:o,T:c}=n,l=n.bld,h=e.k3,f=e.L.h,u=Math.ceil(a*(i?1.5:3)),m=Math.ceil(o*(i?1.5:3)),x=a*c/u,M=o*c/m,g=-Br.water*f*h,y=Br.hill*f*h,b=Br.hollow*f*h,w=g-4*h,v=a*o,S=new Uint8Array(v),p=new Uint8Array(v),d=new Uint8Array(v);for(let U=0;U<v;U++){if(s[U])continue;let k=r?r[U]:0;S[U]=k===3||k===4?1:0,p[U]=k===4?1:0,d[U]=k===2||l&&l[U]?1:0}let _=(U,k,Y)=>{let j=k/c-.5,et=Y/c-.5,W=Math.floor(j),st=Math.floor(et),pt=j-W,wt=et-st,bt=(zt,ie)=>zt<0||ie<0||zt>=a||ie>=o?0:U[ie*a+zt];return(bt(W,st)*(1-pt)+bt(W+1,st)*pt)*(1-wt)+(bt(W,st+1)*(1-pt)+bt(W+1,st+1)*pt)*wt},A=(U,k,Y)=>{let j=k/c|0,et=Y/c|0;return j>=0&&et>=0&&j<a&&et<o&&U[et*a+j]===1},E=Br.scale,T=(U,k)=>Nn(U/E+13.7,k/E+5.1)*.62+Nn(U/(E*.45)+3.3,k/(E*.45)+71.9)*.38,C=[];for(let U=0;U<4e3;U++){let k=Math.floor($e(U,77)*v);!s[k]&&!S[k]&&C.push(T((k%a+.5)*c,((k/a|0)+.5)*c))}C.sort((U,k)=>U-k);let D=C.length?C[Math.floor(C.length*Br.share)]:.4,R=C.length?C[Math.floor(C.length*(1-Br.share))]:.6,N=(U,k)=>{let Y=e.mass(U,k),j=_(S,U,k),et=_(d,U,k),W=T(U,k),st=y*Be(R-.012,R+.045,W)-b*Be(D+.012,D-.045,W)+(Nn(U/95+8,k/95+2)-.5)*1.8*h;st*=(1-Be(.04,.3,Y))*(1-Be(0,.3,j))*(1-Be(.1,.45,et));let pt=0;if(j>.12&&(pt=j<.42?(g+.4)*Be(.12,.42,j):j<.58?g+.4-.8*(j-.42)/.16:g-.4+(w-g+.4)*Be(.58,.85,j),!A(S,U,k))){let wt=_(p,U,k);wt>.04&&(pt*=1-Be(.04,.3,wt))}return st+pt},O=new Float32Array((u+1)*(m+1));for(let U=0;U<=m;U++)for(let k=0;k<=u;k++)O[U*(u+1)+k]=N(k*x,U*M);let z=(U,k)=>{let Y=Math.max(0,Math.min(u-1e-6,U/x)),j=Math.max(0,Math.min(m-1e-6,k/M)),et=Math.floor(Y),W=Math.floor(j),st=Y-et,pt=j-W,wt=W*(u+1)+et;return(O[wt]*(1-st)+O[wt+1]*st)*(1-pt)+(O[wt+u+1]*(1-st)+O[wt+u+2]*st)*pt},G=(U,k)=>A(S,U,k)&&!A(p,U,k);return{z,wet:G,stand:(U,k)=>A(p,U,k)?0:G(U,k)?g:z(U,k),water:g,H:O,nx:u,ny:m,sx:x,sy:M,lo:D,hi:R}}function iy(n,t,e,i){let{MW:s,MH:r,T:a}=n,{H:o,nx:c,ny:l,sx:h,sy:f}=t,u=new Float32Array((c+1)*(l+1)*3),m=new Float32Array(u.length),x=new Float32Array((c+1)*(l+1)*2),M=[];for(let w=0;w<=l;w++)for(let v=0;v<=c;v++){let S=w*(c+1)+v,p=o[S],d=(o[w*(c+1)+Math.min(c,v+1)]-o[w*(c+1)+Math.max(0,v-1)])/(2*h),_=(o[Math.min(l,w+1)*(c+1)+v]-o[Math.max(0,w-1)*(c+1)+v])/(2*f),A=3.2,E=Math.hypot(d*A,_*A,1);u.set([v*h,w*f,p],S*3),m.set([-d*A/E,-_*A/E,1/E],S*3),x.set([v/c,1-w/l],S*2)}let g=(w,v)=>e.mass(w*h,v*f)>.92;for(let w=0;w<l;w++)for(let v=0;v<c;v++){if(g(v,w)&&g(v+1,w)&&g(v,w+1)&&g(v+1,w+1))continue;let S=w*(c+1)+v,p=S+c+1,d=p+1,_=S+1;M.push(S,p,_,p,d,_)}let y=new be;y.setAttribute("position",new Zt(u,3)),y.setAttribute("normal",new Zt(m,3)),y.setAttribute("uv",new Zt(x,2)),y.setIndex(new ds(M,1)),y.computeBoundingSphere();let b=new se(y,i);return b.receiveShadow=!0,b.renderOrder=6,b}function sy(n,t,e,i,s){let{MW:r,MH:a,T:o}=n,{mass:c,height:l,L:h}=i,f=e?o/3:o/5,u=Math.round(r*o/f),m=Math.round(a*o/f),x=new Float32Array((u+1)*(m+1)),M=new Float32Array((u+1)*(m+1)),g=new Yt,y=0;for(let d=0;d<=m;d++)for(let _=0;_<=u;_++){let A=_*f,E=d*f,T=c(A,E),C=d*(u+1)+_;M[C]=T,x[C]=l(A,E,T)}let b=h.side.map(wn),w=t.canopy.map(wn),v=(h.top||h.side).map(wn),S=Ye(wn(t.grass[0]),wn(t.shrub[0]),.5),p=ey/f|0;for(let d=0;d<m;d+=p)for(let _=0;_<u;_+=p){let A=[],E=[],T=[],C=[],D=new Map,R=(z,G)=>{let U=G*(u+1)+z,k=D.get(U);if(k!==void 0)return k;k=A.length/3,D.set(U,k);let Y=z*f,j=G*f,et=x[U],W=(x[Math.min(u,z+1)+G*(u+1)]-x[Math.max(0,z-1)+G*(u+1)])/(2*f),st=(x[z+Math.min(m,G+1)*(u+1)]-x[z+Math.max(0,G-1)*(u+1)])/(2*f),pt=Math.hypot(W,st,1);A.push(Y,j,et),E.push(-W/pt,-st/pt,1/pt);let wt=Math.max(0,Math.min(1,et/i.k3/(h.h+h.up*.5))),bt=1-1/pt,zt=Nn(Y*.05+9,j*.05),ie=Nn(Y*.17,j*.17+60),I=Jd(Y,j,h.lump),V,J=.5+.5*Math.sin(et/i.k3*.75+zt*5),Z=Ye(b[0],b[1],Math.min(1,wt*.75+J*.3));if(h.leaf){let xt=Ye(w[$e(Math.floor(Y/h.lump),Math.floor(j/h.lump))*3|0],w[0],.45);V=Ye(Z,xt.map(mt=>mt*(.66+.42*I+.16*(ie-.5))),Be(.34,.62,wt+(ie-.5)*.3))}else{let xt=Ye(v[0],v[1],Be(.3,.7,zt)).map(mt=>mt*(.76+.3*I+.2*(ie-.5)));V=Ye(Z,xt,Be(.5,.85,wt-bt*.25+.12)),h.moss&&(V=Ye(V,S,h.moss*Be(.45,.8,ie*.5+zt*.5+.1-bt*.3)*(wt>.3?1:.4)))}let $=(xt,mt)=>x[Math.max(0,Math.min(m,G+mt))*(u+1)+Math.max(0,Math.min(u,z+xt))],lt=($(-2,0)+$(2,0)+$(0,-2)+$(0,2)+$(-2,-2)+$(2,2)+$(-2,2)+$(2,-2))/8,gt=Math.max(-1,Math.min(1,(lt-et)/(5*i.k3))),rt=(.7+.3*Be(0,.35,wt))*(gt>0?1-.32*gt:1-.08*gt);return T.push(V[0]*rt,V[1]*rt,V[2]*rt),k};for(let z=d;z<Math.min(m,d+p);z++)for(let G=_;G<Math.min(u,_+p);G++){let U=z*(u+1)+G;if(M[U]<.3&&M[U+1]<.3&&M[U+u+1]<.3&&M[U+u+2]<.3)continue;let k=R(G,z),Y=R(G+1,z),j=R(G+1,z+1),et=R(G,z+1);C.push(k,j,Y,k,et,j),y++}if(!C.length)continue;let N=new be;N.setAttribute("position",new Zt(A,3)),N.setAttribute("normal",new Zt(E,3)),N.setAttribute("color",new Zt(T,3)),N.setIndex(new ds(C,1)),N.computeBoundingSphere(),N.boundingSphere.radius+=60;let O=new se(N,s);O.castShadow=!0,O.receiveShadow=!0,g.add(O)}return g.userData.quads=y,g.userData.dispose=()=>g.children.forEach(d=>d.geometry.dispose()),g}function ry(n){let{map:t,ground:e,isle:i,MW:s,MH:r,T:a}=n;if(!i)return null;let o=document.createElement("canvas");o.width=s,o.height=r;let c=o.getContext("2d"),l=c.createImageData(s,r);for(let x=0;x<s*r;x++){let M=!i[x]&&e[x]!==2&&e[x]!==4&&e[x]!==3;l.data[x*4]=78,l.data[x*4+1]=142,l.data[x*4+2]=172,l.data[x*4+3]=M||t[x]?255:0}c.putImageData(l,0,0);let h=new jn(o);h.magFilter=h.minFilter=Ke,h.generateMipmaps=!1,h.colorSpace=fn;let f=new Ie({map:h,transparent:!0,opacity:0,depthWrite:!1}),u=new $n(s*a,r*a).scale(1,-1,1),m=new se(u,f);return m.position.set(s*a/2,r*a/2,1.4),m.visible=!1,m.receiveShadow=!0,m.userData.set=x=>{m.visible=x>.02,f.opacity=.62*x,m.position.z=.8+1.2*x},m.userData.dispose=()=>{h.dispose(),f.dispose(),u.dispose()},m}function ay(n,t,e,i){let{map:s,MW:r,MH:a,T:o}=n,c=n.ground||[],l=[],h=(p,d)=>p>=0&&d>=0&&p<r&&d<a&&!s[d*r+p],f=(p,d)=>h(p,d)?c[d*r+p]||0:-1,u=n.avoid||[],m=(p,d)=>u.every(_=>Math.hypot(_.x-p,_.y-d)>_.r*.8),x=i.field,M=x?x.water:0,g=x?x.z:()=>0,y=(p,d)=>{let _=i.height(p,d);return _>1?_-1.5:g(p,d)},b=(p,d,_,A,E)=>l.push(Object.assign({t:p,x:d,y:_,v:A,z:p==="lily"?M+.3:p==="reed"?Math.max(g(d,_),M-2.5):y(d,_)},E)),w=t.trees||[[t.tree,1]],v=w.reduce((p,d)=>p+d[1],0),S=(p,d)=>{let _=(Nn(p/260+31,d/260+7)*.7+$e(p|0,d|0)*.3)*v*.999;for(let[A,E]of w)if((_-=E)<0)return A;return w[0][0]};for(let p of n.props)p.t!=="lamp"&&b(p.t,p.x,p.y,p.v,p.t==="tree"?{k:S(p.x,p.y)}:void 0);for(let p of tf(t,n,u))b(p.t,p.x,p.y,p.v);for(let p of Kd(n))p.t==="shore"&&(p.z=Math.max(M-.4,g(p.x,p.y))),l.push(p);for(let p=0;p<a;p++)for(let d=0;d<r;d++){let _=$e(d*7,p*13),A=$e(p*5+3,d*11),E=d*o,T=p*o,C=A*3|0;if(s[p*r+d]){if(i.L.leaf&&_<(e?.12:.86)&&b("bush",E+o*(.3+.4*A),T+o*(.3+.4*$e(d,p+9)),C,{sc:.8+.45*A}),!i.L.leaf&&_<(e?.1:.5)&&b("crag",E+o*(.3+.4*A),T+o*(.3+.4*$e(d,p+9)),C,{sc:.7+.6*$e(d+5,p)}),e&&_>.5||!(h(d+1,p)||h(d-1,p)||h(d,p+1)||h(d,p-1)))continue;let R=_;for(let[N,O]of i.L.dot){if(R<O){b(N,E+o*(.3+.4*A),T+o*(.3+.4*$e(d,p)),C,{sc:.7+.4*A});break}R-=O}continue}let D=c[p*r+d]||0;if(D===0){if(e)continue;let R=1+(_*3|0);for(let N=0;N<R;N++){let O=$e(d*31+N,p*17-N),z=$e(p*29+N,d*19+N);Nn((E+O*o)*.011+5,(T+z*o)*.011)<.34&&N||b("grass",E+O*o,T+z*o,(O*97|0)%3,{sc:.5+.45*z})}A>.965&&b("flower",E+o*.5,T+o*.4,C,{sc:.8}),_<.008&&m(E,T)&&b("log",E+o/2,T+o/2,C)}else if(D===1){if(e)continue;_<.3&&b("rock",E+o*(.15+.7*A),T+o*(.15+.7*$e(d+3,p)),C,{sc:.14+.16*A});for(let[R,N]of[[1,0],[-1,0],[0,1],[0,-1]])f(d+R,p+N)===0&&$e(d*3+R,p*3+N)<.7&&b("grass",E+o*(.5+R*.47+(N?$e(d,p+R)-.5:0)),T+o*(.5+N*.47+(R?$e(p,d+N)-.5:0)),C,{sc:.55+.3*A})}else D===2&&b("cobble",E+o/2,T+o/2,C,{sc:o/40,rot:(_*4|0)*Math.PI/2})}return ly(l,t)}var $d={oak:22,pine:18,willow:24,dead:17,shroom:24,cypress:12,maple:22,root:22,thorn:16,spire:15,birch:14,bloom:20,poplar:11,sapling:10,fir:14,twist:20,mangrove:21,stalk:13,crystal:15,ashen:15},oy={shrub:11,bush:12,thicket:15,crag:12,rock:7,thornbush:10,stone:8,stump:8,mound:12,flowerbed:9,fernbed:12,leafpile:10,column:9,rubble:9,ivy:8,glowshroom:6,crystal:7,burrow:10,voidpool:13,lava:13,spike:7,bones:7,web:9,gear:7,mush:5,fern:6,flower:5,grass:4,ruin:12},Qd=new Set(["deck","rail","shore","cobble","log","reed","lily"]),cy=new Set(["grass","fern","flower","mush"]),Ga={tree:.8,bush:.85,small:.9,under:.6};function ly(n,t){let i=new Map,s=[],r=l=>l.t==="tree"?($d[l.k]||$d[t.tree]||20)*(l.sc||1):(oy[l.t]||7)*(l.sc&&l.t!=="grass"?Math.max(.6,l.sc):1),a=l=>l.t==="tree"?0:cy.has(l.t)?2:1,o=n.filter(l=>!Qd.has(l.t)).map(l=>({p:l,r:r(l),k:a(l)})).sort((l,h)=>l.k-h.k||h.r-l.r),c=(l,h,f)=>{let u=Math.floor((l-90)/48),m=Math.floor((l+90)/48),x=Math.floor((h-90)/48),M=Math.floor((h+90)/48);for(let g=u;g<=m;g++)for(let y=x;y<=M;y++){let b=i.get(g+","+y);if(b){for(let w of b)if(f(w))return!0}}return!1};for(let l of o){let{p:h,r:f,k:u}=l,m=h.x,x=h.y;if(c(m,x,b=>{let w=Math.hypot(b.p.x-m,b.p.y-x);return u===0?b.k===0&&w<(f+b.r)*Ga.tree:u===1?w<(b.k===0?b.r*Ga.under+f*.5:(f+b.r)*Ga.bush):w<(b.k===0?b.r*Ga.under:b.k===1?(f+b.r)*Ga.small:(f+b.r)*.5)}))continue;l.x=m;let g=Math.floor(m/48)+","+Math.floor(x/48),y=i.get(g);y||i.set(g,y=[]),y.push(l),s.push(h)}for(let l of n)Qd.has(l.t)&&s.push(l);return s}function t0(n,t,e=!1,i=!1){n.bld&&n.bld.some(p=>p)&&(n=Object.assign({},n,{map:n.map.map((p,d)=>p&&!n.bld[d]?1:0)}));let{MW:s,MH:r,T:a}=n,o=new Yt,c=Qx(n,t,i?.66:1);Jh(e),c.field=ny(n,t,c,e),Object.assign(sn,{z:c.field.z,stand:c.field.stand,water:c.field.water,wet:c.field.wet});let l=new jn(ty(n,t,e,c));l.magFilter=Ke,l.minFilter=pi,l.anisotropy=4,l.colorSpace=fn;let h=js(new Ie({map:l}),{ground:!0}),f=iy(n,c.field,c,h),u=f.geometry;o.add(f);let m=new Xe({color:new Ot((el[t.tree]||el.oak).side[0]).multiplyScalar(.34)}),x=new $n(s*a*3,r*a*3).scale(1,-1,1);new se(x,m).position.set(s*a/2,r*a/2,c.field.water*2-8);let g=js(new Ie({vertexColors:!0}),{fade:!0,grain:!0}),y=sy(n,t,e,c,g);o.add(y);let b=js(new Ie({vertexColors:!0}),{sway:!0,fade:!0}),w=js(new Xe({vertexColors:!0}),{sway:!0,fade:!0,lit:!1}),v=jd(Object.assign({},t,{crag:c.L.top||c.L.side}),ay(n,t,e,c),{solid:b,glow:w},{small:new Set(["grass","flower","lily","cobble","deck"])});o.add(v),Jh(!1);let S=ry(n);return S&&o.add(S),o.userData.tide=p=>{S&&S.userData.set(p)},o.userData.pixel=!!i,o.userData.light=!!e,o.userData.blocks=v.userData.count+y.userData.quads,o.userData.glows=v.userData.glows,o.userData.info=v.userData.info,o.userData.update=v.userData.update,o.userData.ground=c.field,o.userData.dispose=()=>{sn.z===c.field.z&&Object.assign(sn,{z:()=>0,stand:()=>0,water:0,wet:()=>!1}),y.userData.dispose(),v.userData.dispose(),S&&S.userData.dispose();for(let p of[u,h,l,x,m,g,b,w])p.dispose()},o}var hy="varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fy=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;uniform vec4 wade[8];varying vec2 vW;
${Zh}
void main(){
  vec2 w=px>0.?floor(vW/px)*px:vW;
  float n=wxn(w*.045)*.65+wxn(w*.13)*.35,f=texture2D(field,w/size).r,e=f+(n-.5)*.09-.5;
  if(e<0.)discard;
  float sp=1.+wind*1.3,d=smoothstep(.02,.4,e);
  // two layers of drifting noise make the light on the surface
  vec2 a=w*.034+vec2(t*.11,-t*.07)*sp,b=w*.05+vec2(-t*.08,t*.1)*sp;
  float m=wxn(a)+wxn(b+3.7),caus=1.-smoothstep(.0,.1+.04*wind,abs(m-1.)),swell=wxn(w*.018+t*.05*sp);
  vec3 c=mix(shallow*1.12,deep,d*.85+swell*.15);
  c=mix(c,hi,caus*(.16+.2*(1.-d))*(1.-rain*.5));
  c+=hi*step(.965,wxn(w*.21+vec2(t*.6*sp,t*.35)))*.28*(1.-rain*.6);
  // wind: long streaks running with it
  c=mix(c,hi,wind*.22*smoothstep(.72,.86,wxn(vec2(dot(w,vec2(.9,.4))*.02-t*.9,dot(w,vec2(-.4,.9))*.11))));
  // the shore: a foam edge that breathes, and two thin lines rolling in
  float lap=.035+.022*sin(t*1.5+n*9.)+wind*.012;
  c=mix(c,foam,(1.-smoothstep(lap*.6,lap,e))*.85);
  for(int k=0;k<2;k++){float q=fract(t*.13*sp+float(k)*.5+n*.25),r=.3*(1.-q);c=mix(c,foam,smoothstep(.016,.0,abs(e-r))*q*.5);}
  // rings where rain lands
  if(rain>.01){for(int k=0;k<2;k++){vec2 g=w/(17.+float(k)*9.)+float(k)*5.3,i=floor(g),q=fract(g)-.5-.4*(vec2(wxh(i),wxh(i+7.))-.5);float ph=fract(t*(1.1+.3*float(k))+wxh(i+3.)),rr=length(q);
    c+=foam*smoothstep(.05,.0,abs(rr-ph*.4))*(1.-ph)*rain*.5;}}
  // anyone wading: a collar of foam round the body and rings spreading from it, bigger while it moves and just after it lands
  for(int k=0;k<8;k++){vec4 q=wade[k];if(q.z<=0.)continue;float dd=length(vW-q.xy);if(dd>60.)continue;
    c=mix(c,foam,smoothstep(2.2,0.,abs(dd-8.5-sin(t*5.+q.x)*.8))*.55*min(1.,q.z));
    for(int j=0;j<2;j++){float ph=fract(t*(.9+.4*q.z)+float(j)*.5+q.x*.013),r=9.+ph*(22.+18.*q.w);c=mix(c,foam,smoothstep(1.8,0.,abs(dd-r))*(1.-ph)*.5*min(1.,q.z+q.w));}}
  // ice creeping in from the shore in snow
  c=mix(c,vec3(.8,.89,.95),snow*(1.-glow)*(1.-smoothstep(.05,.2+.1*n,e))*.7);
  gl_FragColor=vec4(c*mix(light,1.,glow),.34);
}`;function uy(n){let{map:t,ground:e,MW:i,MH:s}=n,r=new Uint8Array(i*s);for(let a=0;a<r.length;a++)r[a]=!t[a]&&e&&(e[a]===3||e[a]===4)?255:0;return r}function e0(n,t,e){let{map:i,ground:s,MW:r,MH:a,T:o}=n;if(!s)return null;let c=uy(n),l=[],h=.8,f=(b,w)=>b>=0&&w>=0&&b<r&&w<a&&c[w*r+b]>0;for(let b=0;b<a;b++)for(let w=0;w<r;w++){let v=!1;for(let A=-1;A<=1&&!v;A++)for(let E=-1;E<=1;E++)if(f(w+E,b+A)){v=!0;break}if(!v)continue;let S=w*o,p=S+o,d=b*o,_=d+o;l.push(S,d,h,p,_,h,p,d,h,S,d,h,S,_,h,p,_,h)}if(!l.length)return null;let u=new be;u.setAttribute("position",new Zt(l,3));let m=new Si(c,r,a,qs,tn);m.minFilter=m.magFilter=Ke,m.wrapS=m.wrapT=qn,m.unpackAlignment=1,m.needsUpdate=!0;let x=b=>new q(...new Ot(b).toArray()),M=t.tree==="spire",g=new qe({vertexShader:hy,fragmentShader:fy,uniforms:{deep:new Le(x(t.water.deep)),shallow:new Le(x(t.water.shallow)),foam:new Le(x(t.water.foam)),hi:new Le(x(t.water.hi)),t:new Le(0),light:new Le(1),glow:new Le(M?1:0),wade:ke.wade,px:new Le(e||0),size:new Le(new Jt(r*o,a*o)),field:new Le(m),wind:ke.wind,rain:ke.rain,snow:ke.snow}}),y=new se(u,g);return y.frustumCulled=!1,y.receiveShadow=!1,y.renderOrder=6,y.userData.update=(b,w,v)=>{y.position.z=sn.water<0?sn.water-.8:0,g.uniforms.t.value=b,g.uniforms.light.value=w,g.uniforms.px.value=v?0:e||0},y.userData.dispose=()=>{u.dispose(),g.dispose(),m.dispose()},y}var dy=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`,py=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`,i0={butterflies:{n:26,cols:["#f0e070","#f08ab0","#e8e4d0","#6aa8c8"],size:[2,3],glow:!1,z:[8,40],move:"flutter"},pollen:{n:120,cols:["#fff6c0","#f0e070"],size:[1,2],glow:!0,z:[4,70],move:"drift",alpha:.55},fireflies:{n:70,cols:["#f0e070","#a8d060"],size:[2,3],glow:!0,z:[4,32],move:"blink",night:!0},dust:{n:90,cols:["#a89a7c","#c8c4b0"],size:[1,2],glow:!1,z:[2,50],move:"drift",alpha:.5},spores:{n:130,cols:["#90e040","#a8d060","#c080ff"],size:[1,3],glow:!0,z:[0,80],move:"rise",alpha:.7},leaves:{n:46,cols:["#2f7a3f","#4f8a3f","#5a9a48"],size:[2,3],glow:!1,z:[0,90],move:"fall"},autumn:{n:80,cols:["#c88a30","#a8682a","#e8463f","#f0a040"],size:[2,3],glow:!1,z:[0,90],move:"fall"},mist:{n:34,cols:["#a8dce4","#e8e4d0"],size:[14,22],glow:!1,z:[0,10],move:"drift",alpha:.13},ash:{n:150,cols:["#6a6574","#8a8678","#c080ff"],size:[1,2],glow:!1,z:[0,90],move:"fall",alpha:.75},embers:{n:150,cols:["#e8463f","#ff6a5f","#f0a040"],size:[1,3],glow:!0,z:[0,90],move:"rise"}},ef=900,Ji=(n,t)=>n+Math.random()*(t-n);function n0(n,t){let e=new be;e.setAttribute("position",new Zt(new Float32Array(n*3),3)),e.setAttribute("color",new Zt(new Float32Array(n*3),3)),e.setAttribute("size",new Zt(new Float32Array(n),1)),e.setAttribute("alpha",new Zt(new Float32Array(n),1));let i=new qe({vertexShader:dy,fragmentShader:py,transparent:!0,depthWrite:!1,blending:Qn,blendEquation:gn,blendSrc:Bn,blendDst:t?Dn:di,blendSrcAlpha:Jn,blendDstAlpha:Dn}),s=new Fs(e,i);return s.frustumCulled=!1,s.renderOrder=3,s}function s0(n){let t=n0(ef+260,!1),e=n0(ef+260,!0);n.add(t,e);let i=new Ot,s=null,r=[],a=[],o=(c,l,h,f,u,m,x,M)=>{let g=c.geometry.attributes;g.position.array.set([h,f,u],l*3),i.set(m),g.color.array.set([i.r,i.g,i.b],l*3),g.size.array[l]=x,g.alpha.array[l]=M};return{setWeather(c){s=i0[c]||null,r=[]},burst(c,l,h,f,{n:u=14,power:m=1,dir:x,up:M=60,life:g=.45,size:y=2,glow:b=!0,grav:w=220}={}){for(let v=0;v<u*m&&a.length<ef;v++){let S=x===void 0?Ji(0,Math.PI*2):x+Ji(-.9,.9),p=Ji(40,150)*m;a.push({x:c,y:l,z:h,fl:Math.min(h,sn.wet(c,l)?sn.water:sn.stand(c,l)),vx:Math.cos(S)*p,vy:Math.sin(S)*p*.7,vz:Ji(M*.4,M)*m,t:g*Ji(.6,1.2),m:g,c:Array.isArray(f)?f[v%f.length]:f,s:Math.round(Ji(y*.6,y+.5)),g:b,grav:w})}},update(c,l){let h=l.vw,f=l.vh,u=l.cx,m=l.cy,x=l.time,M=l.night||0,g=l.reduced,y=0,b=0;if(s){let w=s,v=Math.min(260,Math.round(w.n*(g?.35:1)*Math.min(1.6,h*f/(820*470))));for(;r.length<v;)r.push({ox:Math.random(),oy:Math.random(),z:Ji(w.z[0],w.z[1]),ph:Math.random()*6.28,s:Math.round(Ji(w.size[0],w.size[1])),c:w.cols[Math.random()*w.cols.length|0],sp:Ji(.6,1.4)});for(let S=0;S<v;S++){let p=r[S],d=g?.25:1,_=0,A=0,E=0,T=w.alpha||1;w.move==="flutter"?(_=Math.sin(x*.7*p.sp+p.ph)*60,A=Math.cos(x*.5*p.sp+p.ph)*40,E=Math.sin(x*6+p.ph)*4):w.move==="drift"?(p.ox+=c*.006*p.sp*d,A=Math.sin(x*.3+p.ph)*12,E=Math.sin(x*.8+p.ph)*3):w.move==="blink"?(_=Math.sin(x*.4+p.ph)*30,A=Math.cos(x*.33+p.ph)*24,T=Math.max(0,Math.sin(x*2*p.sp+p.ph))*(w.night?.25+M:1)):w.move==="rise"?(p.z+=c*14*p.sp*d,p.z>w.z[1]&&(p.z=w.z[0],p.ox=Math.random(),p.oy=Math.random()),_=Math.sin(x+p.ph)*6,T*=Math.min(1,(w.z[1]-p.z)/20)):w.move==="fall"&&(p.z-=c*22*p.sp*d,p.ox+=c*.01*d,p.z<w.z[0]&&(p.z=w.z[1],p.ox=Math.random(),p.oy=Math.random()),_=Math.sin(x*1.5+p.ph)*10);let C=u-h/2+((p.ox*h+_)%h+h)%h,D=m-f/2+((p.oy*(f+120)+A)%(f+120)+f+120)%(f+120);w.glow?o(e,b++,C,D,p.z+E,p.c,p.s,T):o(t,y++,C,D,p.z+E,p.c,p.s,T)}}a=a.filter(w=>(w.t-=c)>0);for(let w of a){w.x+=w.vx*c,w.y+=w.vy*c,w.z+=w.vz*c,w.vz-=w.grav*c,w.z<(w.fl||0)&&(w.z=w.fl||0,w.vz*=-.3,w.vx*=.6,w.vy*=.6);let v=Math.min(1,w.t/w.m*1.5);w.g?o(e,b++,w.x,w.y,w.z,w.c,w.s,v):o(t,y++,w.x,w.y,w.z,w.c,w.s,v)}for(let[w,v]of[[t,y],[e,b]]){let S=w.geometry;S.setDrawRange(0,v);for(let p of["position","color","size","alpha"])S.attributes[p].needsUpdate=!0}},counts:()=>({weather:r.length,bursts:a.length}),dispose(){for(let c of[t,e])c.geometry.dispose(),c.material.dispose()}}}var r0={transparent:!0,depthWrite:!1,blending:Qn,blendEquation:gn,blendSrc:Bn,blendDst:Dn,blendSrcAlpha:Jn,blendDstAlpha:Dn},my="attribute vec3 color;attribute float size;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}",gy="varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=r<.3?.9:r<.6?.45:.18;gl_FragColor=vec4(mix(vec3(1.),vC,smoothstep(.0,.35,r)),a);}",xy="attribute vec2 st;varying vec2 vSt;void main(){vSt=st;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",yy=`uniform vec3 col;uniform float t,power;varying vec2 vSt;
void main(){float w=abs(vSt.y),flick=.85+.15*sin(vSt.x*40.-t*50.);
  float core=step(w,.18),mid=step(w,.5),edge=step(w,1.);
  vec3 c=mix(col,vec3(1.),core);float a=(core*.9+mid*.35+edge*.15)*flick*power*smoothstep(0.,.04,vSt.x)*(1.-smoothstep(.92,1.,vSt.x));
  if(a<.02)discard;gl_FragColor=vec4(c,a);}`,nl=160,_y=6;function a0(n,t){let e=new be;e.setAttribute("position",new Zt(new Float32Array(nl*3),3)),e.setAttribute("color",new Zt(new Float32Array(nl*3),3)),e.setAttribute("size",new Zt(new Float32Array(nl),1));let i=new Fs(e,new qe(Object.assign({vertexShader:my,fragmentShader:gy},r0)));i.frustumCulled=!1,i.renderOrder=4,n.add(i);let s=[];for(let c=0;c<_y;c++){let l=new be;l.setAttribute("position",new Zt(new Float32Array(18),3)),l.setAttribute("st",new Zt([0,-1,1,1,1,-1,0,-1,0,1,1,1],2));let h=new se(l,new qe(Object.assign({vertexShader:xy,fragmentShader:yy,side:2,uniforms:{col:new Le(new q(1,1,1)),t:new Le(0),power:new Le(1)}},r0)));h.frustumCulled=!1,h.renderOrder=5,h.visible=!1,n.add(h),s.push(h)}let r=new Ot,a=[],o=c=>typeof c=="string"&&c[0]!=="#"&&c.indexOf(",")>0&&!c.startsWith("rgb")?"rgb("+c+")":c;return{update(c,l){let h=l.time||0,f=e.attributes,u=0;for(let M of l.shots||[]){if(u>=nl)break;r.set(o(M.col||"255,200,120")),f.position.array.set([M.x,M.y,M.z||18],u*3),f.color.array.set([r.r,r.g,r.b],u*3),f.size.array[u]=M.big?26:13,u++}e.setDrawRange(0,u),f.position.needsUpdate=f.color.needsUpdate=f.size.needsUpdate=!0;let m=l.beams||[];s.forEach((M,g)=>{let y=m[g];if(M.visible=!!y,!y)return;let b=y.z||24,w=Math.cos(y.a),v=Math.sin(y.a),S=y.full?16:11,p=-v*S,d=w*S,_=y.x+w*y.len,A=y.y+v*y.len;M.geometry.attributes.position.array.set([y.x+p,y.y+d,b,_-p,A-d,b,_+p,A+d,b,y.x+p,y.y+d,b,y.x-p,y.y-d,b,_-p,A-d,b]),M.geometry.attributes.st.array.set([0,1,1,-1,1,1,0,1,0,-1,1,-1]),M.geometry.attributes.st.needsUpdate=!0,M.geometry.attributes.position.needsUpdate=!0;let T=M.material.uniforms;r.set(o(y.col||"170,255,210")),T.col.value.set(r.r,r.g,r.b),T.t.value=h,T.power.value=y.full?1:.8,Math.random()<.5&&t&&t.burst(_,A,b,[o(y.col||"170,255,210"),"#fff6c0"],{n:2,power:.6,up:40,life:.3,size:2})});for(let M of l.hits||[]){let g=o(M.col||"255,220,150"),y=M.power||1;t&&t.burst(M.x,M.y,M.z||22,[g,"#fff6c0"],{n:M.k==="bossdie"?60:M.k==="gib"?20:10,power:Math.min(2,y),up:M.k==="bossdie"?160:70,life:M.k==="bossdie"?1:.4,size:M.k==="bossdie"?3:2}),a.push({x:M.x,y:M.y,z:30,col:g,r:M.k==="bossdie"?320:120,i:M.k==="bossdie"?2:.7,t:M.k==="bossdie"?.6:.14,m:M.k==="bossdie"?.6:.14})}a=a.filter(M=>(M.t-=c)>0);let x=a.map(M=>({x:M.x,y:M.y,z:M.z,col:M.col,r:M.r,i:M.i*M.t/M.m}));for(let M of m)x.push({x:M.x+Math.cos(M.a)*M.len*.5,y:M.y+Math.sin(M.a)*M.len*.5,z:30,col:o(M.col||"170,255,210"),r:Math.max(140,M.len*.6),i:M.full?1.4:.9});return x},dispose(){e.dispose(),i.material.dispose(),s.forEach(c=>{c.geometry.dispose(),c.material.dispose()})}}}var vy=["n","grade","sat","lift","ink","sun","sky","gnd","tree","trees","canopy","trunk","shrub","grass","flower","extras","water","weather","glow"],Gr=[{n:"Sunrise Hollow",grade:[1.025,1,.96],sat:1.05,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#f8f4e4",gnd:"#c8c4b0",tree:"oak",trees:[["oak",4],["birch",2],["bloom",2],["poplar",2],["maple",2],["sapling",1]],canopy:["#1f3e2a","#2a5f38","#2f7a3f"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#20504c"],grass:["#a8d060","#90e040","#e8c95c"],flower:["#f0e070","#f08ab0","#e8e4d0"],extras:[["stone",14],["flowerbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"butterflies",glow:"#fff6c0"},{n:"Noonshade Thicket",grade:[1,1.015,.97],sat:1.03,lift:[0,0,0],ink:"#1a1626",sun:"#f8f4e4",sky:"#f8f4e4",gnd:"#9c8e70",tree:"pine",trees:[["pine",4],["fir",3],["oak",2],["birch",2],["twist",1],["sapling",1]],canopy:["#1f3e2a","#20504c","#2a5f38"],trunk:"#5c4c3c",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#90e040"],flower:["#f0e070","#f0a040","#f8f4e4"],extras:[["stump",20],["fernbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f8f4e4",hi:"#a8dce4"},weather:"pollen",glow:"#fff6c0"},{n:"Duskwater Fen",grade:[1.04,.965,.93],sat:.95,lift:[.02,0,0],ink:"#2a2438",sun:"#e8c95c",sky:"#70c0a8",gnd:"#3e6a48",tree:"willow",trees:[["willow",4],["mangrove",3],["cypress",2],["dead",1],["poplar",2]],canopy:["#5a9a48","#4f8a3f","#7a7038"],trunk:"#4a3524",shrub:["#20504c","#1f3e2a","#2c4470"],grass:["#a8d060","#70c0a8","#e8c95c"],flower:["#9a7ad8","#70c0a8","#f0e070"],extras:[["reed",90],["lily",60],["stump",10]],water:{deep:"#20504c",shallow:"#2f6a60",foam:"#70c0a8",hi:"#a8dce4"},weather:"fireflies",glow:"#f0e070"},{n:"Webbed Barrow",grade:[.95,.975,1.04],sat:.72,lift:[0,0,.02],ink:"#0d0b14",sun:"#a8dce4",sky:"#8a8678",gnd:"#4e4a5a",tree:"dead",trees:[["dead",4],["twist",3],["thorn",2],["root",1],["birch",1]],canopy:["#5c4c3c","#4a3524","#6a6574"],trunk:"#4a3524",shrub:["#6a6574","#5c4c3c","#4e4a5a"],grass:["#9c8e70","#a89a7c","#8a8678"],flower:["#9a7ad8","#e8e4d0","#a8dce4"],extras:[["stone",40],["mound",18],["web",22],["bones",16]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#c8c4b0",hi:"#6aa8c8"},weather:"dust",glow:"#a8dce4"},{n:"Sporefall Marsh",grade:[1,1.03,.93],sat:1,lift:[0,.01,0],ink:"#1a1626",sun:"#a8d060",sky:"#c8c4b0",gnd:"#7a7038",tree:"shroom",trees:[["shroom",4],["stalk",3],["willow",2],["mangrove",2],["dead",1]],canopy:["#9a7ad8","#c25a66","#f0a040"],trunk:"#e8e4d0",shrub:["#7a7038","#6a4c9a","#8a7650"],grass:["#90e040","#a8d060","#70e0c0"],flower:["#90e040","#c080ff","#f0a040"],extras:[["glowshroom",70],["reed",40]],water:{deep:"#5c4c3c",shallow:"#7a7038",foam:"#90e040",hi:"#a8d060"},weather:"spores",glow:"#90e040"},{n:"Ruined Vale",grade:[1.01,.995,.97],sat:.88,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#e8e4d0",gnd:"#8a8678",tree:"cypress",trees:[["cypress",4],["poplar",2],["oak",2],["pine",2],["twist",2],["bloom",1]],canopy:["#1f3e2a","#2a5f38","#20504c"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#c8c4b0"],flower:["#e8e4d0","#f08ab0","#f0e070"],extras:[["column",34],["rubble",40],["ivy",20]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"leaves",glow:"#fff6c0"},{n:"Rustleaf Woods",grade:[1.05,.99,.92],sat:1.02,lift:[.01,0,0],ink:"#2a211a",sun:"#f2c9a0",sky:"#f0e070",gnd:"#a8682a",tree:"maple",trees:[["maple",4],["oak",2],["birch",2],["poplar",2],["bloom",1],["sapling",1]],canopy:["#a8302a","#c88a30","#f0a040"],trunk:"#e8e4d0",shrub:["#7a4a34","#a8682a","#5c4c3c"],grass:["#e8c95c","#a8d060","#9c8e70"],flower:["#e8463f","#f0a040","#f0e070"],extras:[["leafpile",50],["gear",16],["stump",14]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f0e070",hi:"#a8dce4"},weather:"autumn",glow:"#f0a040"},{n:"Midnight Warrens",grade:[.92,.96,1.08],sat:.85,lift:[0,0,.03],ink:"#0d0b14",sun:"#6aa8c8",sky:"#2c4470",gnd:"#2a2438",tree:"root",trees:[["root",4],["crystal",3],["stalk",2],["dead",1],["twist",1]],canopy:["#2c4470","#3d7486","#20504c"],trunk:"#2a211a",shrub:["#1c2a4a","#20504c","#2c2448"],grass:["#3a8a7a","#70c0a8","#4a879a"],flower:["#70c0a8","#6aa8c8","#9a7ad8"],extras:[["crystal",46],["burrow",16],["stone",18]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#a8dce4",hi:"#6aa8c8"},weather:"mist",glow:"#70c0a8"},{n:"Blightmoor",grade:[1,.94,1.05],sat:.9,lift:[.01,0,.02],ink:"#0d0b14",sun:"#9a7ad8",sky:"#6a4c9a",gnd:"#3a2f5a",tree:"thorn",trees:[["thorn",4],["dead",2],["twist",2],["ashen",2],["root",1]],canopy:["#6a4c9a","#9a7ad8","#4c3a70"],trunk:"#2a2438",shrub:["#2c2448","#3a1418","#2a2438"],grass:["#8a8678","#9a7ad8","#6a6574"],flower:["#c080ff","#ff70a0","#70e0c0"],extras:[["voidpool",22],["thornbush",40],["bones",14]],water:{deep:"#2c2448",shallow:"#3a2f5a",foam:"#c080ff",hi:"#9a7ad8"},weather:"ash",glow:"#c080ff"},{n:"The Last Night",grade:[1.03,.92,.92],sat:.78,lift:[.03,0,0],ink:"#0d0b14",sun:"#ff6a5f",sky:"#3a1418",gnd:"#1a1626",tree:"spire",trees:[["spire",4],["ashen",3],["thorn",2],["dead",1],["crystal",1]],canopy:["#1a1626","#2a2438","#3b3350"],trunk:"#0d0b14",shrub:["#3a1418","#6e1219","#2a2438"],grass:["#6a6574","#8a8678","#a8302a"],flower:["#e8463f","#ff6a5f","#f0a040"],extras:[["lava",34],["spike",30],["bones",16]],water:{deep:"#3a1418",shallow:"#a8302a",foam:"#f0a040",hi:"#ff6a5f"},weather:"embers",glow:"#e8463f"}];function nf(n,t,e){return t?Gr[[0,1,2,3,6,8][e]??0]:Gr[Math.max(0,Math.min(9,(n||1)-1))]}var we=Math.PI/2,by=new q(0,1,0),o0=new q(0,0,1),c0=new Ee,Hr=(n,t,e,i)=>n.setFromAxisAngle(o0,t).multiply(c0.setFromAxisAngle(by,-(we+e))).multiply(c0.setFromAxisAngle(o0,i)),My=["tw","ln","dz","fx","rx","lx","hy","sp"],tr=n=>[...n.R||[-.2,-1.2,0],...n.L||[.2,-1.2,0],...n.W||n.R||[0,0,0],...My.map(t=>n[t]||0)].map(t=>t||0),oe=(n,t,e,i,s={})=>({gait:n,wind:tr(t),hit:tr(e),end:tr(i),cast:tr(s.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),hold:s.hold?tr(s.hold):null,two:[t.two,e.two,i.two],twoCast:(s.cast||{}).two,twoHold:s.hold?s.hold.two:t.two,aim:!!(t.W||e.W),spin:s.spin||0,swap:!!s.swap,throws:!!s.throws}),sf={R:[-.2,1.15,0],W:[0,we,0],L:[.55,1.05,0],ln:-.1,dz:1},u0={Necromancer:oe("glide",{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.1,.15,0],W:[.05,.6,0],L:[.15,.3,0],lx:3,ln:.18,fx:2},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:sf}),"Blood Reaper":oe("prowl",{R:[-1.05,-.1,0],W:[-1.3,.1,-we],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-we],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-we],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),"Toxin Alchemist":oe("walk",{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),"Soul Stealer":oe("prowl",{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),"Shadow Monarch":oe("stride",{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),Puppeteer:oe("walk",{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),"Void Empress":oe("glide",{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),"Plague Doctor":oe("walk",{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),"Mad Scientist":oe("walk",{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),"Demon Knight":oe("stomp",{R:[-.75,.95,we],W:[-1.1,1.3,we],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,we],W:[0,-.18,we],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,we],W:[.05,-.36,we],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),"Gravity Weaver":oe("hover",{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),"Mecha Tyrant":oe("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),"Chrono Thief":oe("prowl",{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),"Swarm Queen":oe("fly",{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),"Ice Archmage":oe("glide",{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.08,.2,0],W:[.05,.45,0],L:[.2,.3,0],lx:2,ln:.18,fx:2},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:sf}),"Deep Siren":oe("swim",{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),"Ash Shaman":oe("walk",{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:sf}),"Soul Forger":oe("stomp",{R:[-.8,.75,we],W:[-1.25,1.2,we],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,we],W:[0,-.48,we],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,we],W:[0,-.4,we],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),"Mirror Jester":oe("skip",{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),"Cyber Priest":oe("glide",{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})},d0={"Wolf Form":oe("prowl",{R:[-.9,1.1,0],L:[.5,-.2,0],tw:-.45,ln:-.08,sp:.3},{R:[.35,-.5,0],L:[.6,-.6,0],tw:.5,ln:.28,fx:7,sp:.4},{R:[.5,-.8,0],L:[.7,-.8,0],tw:.35,ln:.2,fx:5,sp:.35},{hold:{R:[-.35,-.2,0],L:[.35,-.2,0],ln:.38,dz:-4,sp:.5},cast:{R:[-.7,.9,0],L:[.7,.9,0],ln:-.32,hy:-.6,dz:1}})},p0={Detective:oe("stride",{R:[0,.06,0],L:[.55,-.5,0],tw:-.22,ln:-.02},{R:[0,.62,0],L:[.55,-.62,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.14,0],L:[.5,-.6,0],tw:-.16},{hold:{R:[-.02,.05,0],L:[-.3,.02,0],lx:4,tw:-.1,ln:.08,sp:.25},cast:{R:[-.3,-.6,0],L:[.25,.85,0],ln:-.1,hy:-.1}}),Vigilante:oe("prowl",{R:[-1.2,.45,0],L:[.6,-.2,0],tw:-.45,ln:.06,dz:-1.4,sp:.3},{R:[.55,-.02,0],L:[.9,-.4,0],tw:.45,ln:.18,fx:4,dz:-1.4,sp:.35},{R:[1,-.3,0],L:[.9,-.6,0],tw:.5,ln:.12,fx:3,dz:-1},{hold:{R:[-.4,1.25,0],L:[.5,.1,0],tw:-.2,ln:-.04,dz:-1},cast:{R:[-.2,1.35,0],L:[.6,.2,0],ln:-.08}}),Guardian:oe("stomp",{R:[-.75,1.15,0],W:[-1,1.75,0],L:[.3,.12,0],tw:-.3,ln:-.1,dz:1,sp:.2},{R:[.12,-.05,0],W:[.4,-.2,0],L:[.3,.1,0],tw:.3,ln:.22,fx:5,dz:-1,sp:.4},{R:[.6,-.4,0],W:[.95,-.45,0],L:[.3,.08,0],tw:.35,ln:.16,fx:4,sp:.35},{hold:{R:[-1.25,.25,0],W:[-1.6,.35,0],L:[.15,.2,0],tw:-.35,ln:.06,dz:-1.5,sp:.4},cast:{R:[-.35,1.25,0],W:[-.2,1.9,0],L:[.15,.95,0],ln:-.12,dz:1}}),Ranger:oe("prowl",{R:[.05,.08,0],L:[-.25,.1,0],lx:-2,tw:.55,ln:-.02,sp:.25},{R:[.05,.32,0],L:[-.8,-.12,0],lx:-6,tw:.62,ln:-.08,sp:.25},{R:[.1,0,0],L:[-.3,-.35,0],tw:.35,sp:.2},{hold:{R:[.04,.1,0],L:[-.35,.12,0],lx:-7,tw:.6,ln:-.04,dz:-1,sp:.3},cast:{R:[-.45,-.75,0],L:[.45,-.75,0],ln:.2,dz:-3,hy:.3,sp:.3}}),Inventor:oe("walk",{R:[0,.1,0],L:[.45,-.25,0],tw:-.25,ln:-.02},{R:[0,.66,0],L:[.5,-.4,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.18,0],L:[.45,-.45,0],tw:-.18},{hold:{R:[-.02,.08,0],L:[-.25,.05,0],lx:4,tw:-.12,ln:.06,sp:.25},cast:{R:[-.25,.3,0],L:[.4,.55,0],ln:.08,fx:2}}),Firefighter:oe("stomp",{R:[-.6,1.15,we],W:[-.95,1.6,we],two:-6,tw:-.2,ln:-.12,dz:1,sp:.2},{R:[0,-.08,we],W:[0,-.25,we],two:-6,ln:.3,fx:5,dz:-2,sp:.4},{R:[0,-.4,we],W:[.05,-.4,we],two:-6,ln:.28,fx:5,dz:-2,sp:.4},{hold:{R:[-1,.9,we],W:[-1.5,1.05,we],two:-6,tw:-.4,ln:-.05,sp:.35},cast:{R:[-.3,.4,we],W:[-.1,1.4,we],two:-6,ln:-.08}}),Gunslinger:oe("stride",{R:[-.3,-.12,0],W:[.02,.02,0],two:9,rx:2,tw:-.3,ln:.06,sp:.3},{R:[-.32,.12,0],W:[.02,.5,0],two:9,rx:-3,tw:-.3,ln:-.16,fx:-3,sp:.35},{R:[-.3,-.08,0],W:[.02,.15,0],two:9,tw:-.25,sp:.3},{hold:{R:[-.2,.02,0],W:[0,.06,0],two:9,rx:4,tw:-.2,ln:.1,dz:-1,sp:.35},cast:{R:[-.35,.2,0],L:[.35,.2,0],ln:.06}}),Prodigy:oe("stride",{R:[-1.3,.55,0],W:[-1.75,.95,-we],two:-4,tw:-.6,dz:-1,sp:.35},{R:[-.1,.05,0],W:[.4,0,-we],two:-4,tw:.5,ln:.12,fx:3,sp:.4},{R:[.95,.3,0],W:[1.45,.55,-we],two:-4,tw:.85,ln:.06,sp:.35},{hold:{R:[-1.4,.7,0],W:[-1.9,1.1,-we],two:-4,tw:-.75,dz:-2,sp:.45},cast:{R:[-.4,1.3,0],W:[-.2,1.95,0],two:-4,ln:-.12}}),Sage:oe("walk",{R:[-.15,.25,0],L:[.5,.3,0],ln:-.06},{R:[-.02,.12,0],L:[.2,.2,0],rx:4,lx:2,ln:.14,fx:2},{R:[-.08,.05,0],L:[.4,-.1,0],rx:1,ln:.06},{hold:{R:[-.08,.3,0],L:[.2,.35,0],rx:2,lx:2,ln:-.04},cast:{R:[-.3,1.05,0],L:[.6,1.2,0],ln:-.14,dz:1}}),Patriot:oe("stride",{R:[-.5,-.05,0],L:[.35,.15,0],rx:-6,tw:-.5,sp:.3},{R:[.15,.05,0],L:[.9,-.3,0],rx:9,tw:.45,ln:.22,fx:6,sp:.45},{R:[.1,-.1,0],L:[.8,-.4,0],rx:5,tw:.3,ln:.16,fx:4,sp:.35},{swap:1,hold:{R:[-.6,-.1,0],L:[.3,.2,0],rx:-7,tw:-.6,dz:-1.5,sp:.4},cast:{R:[-.2,1.4,0],L:[.2,1.4,0],ln:-.18,dz:3}}),Phantom:oe("drift",{R:[-.45,.8,0],L:[.45,.6,0],ln:-.1,dz:1},{R:[-.05,.2,0],L:[.1,.15,0],rx:3,lx:3,ln:.22,fx:4},{R:[-.3,0,0],L:[.35,0,0],ln:.08},{hold:{R:[-.1,.3,0],L:[.1,.3,0],rx:2,lx:2,ln:.06},cast:{R:[-.6,-.6,0],L:[.6,-.6,0],ln:.35,fx:3}}),Pyromancer:oe("walk",{R:[-1.05,.95,0],L:[.6,.3,0],tw:-.3,ln:-.1},{R:[.1,.2,0],L:[.7,-.3,0],tw:.3,ln:.2,fx:3},{R:[.25,-.2,0],L:[.7,-.4,0],tw:.3,ln:.14},{hold:{R:[-.12,.25,0],L:[.12,.25,0],rx:2,lx:2,ln:.05},cast:{R:[-.5,1.35,0],L:[.5,1.35,0],ln:-.16,dz:1}}),Chronomancer:oe("walk",{R:[-.2,.6,0],L:[.5,.3,0],ln:-.06},{R:[0,.2,0],L:[.45,.15,0],rx:4,ln:.15,fx:2},{R:[0,.05,0],L:[.5,-.1,0],rx:1,ln:.06},{hold:{R:[-.05,.45,0],L:[.35,.45,0],ln:-.04},cast:{R:[-.1,1.3,0],L:[.75,.6,0],ln:-.12,dz:1}}),Beastmaster:oe("prowl",{R:[-1.1,-.8,0],W:[.45,.04,0],two:14,rx:-6,tw:-.45,ln:-.04},{R:[-.12,-.35,0],W:[-.2,-.02,0],two:9,rx:8,tw:.25,ln:.2,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5},{hold:{R:[-1.2,-.7,0],W:[.4,.08,0],two:14,rx:-8,tw:-.55,dz:-2.4,sp:.4},cast:{R:[-.3,-.5,0],W:[0,.3,0],two:12,ln:.32,dz:-4,sp:.4}}),Voidwalker:oe("drift",{R:[-.35,.75,0],L:[.5,.2,0],ln:-.1,dz:1},{R:[-.02,.2,0],L:[.55,0,0],rx:4,ln:.2,fx:3},{R:[-.2,0,0],L:[.5,-.2,0],rx:1,ln:.08},{hold:{R:[-.1,.55,0],L:[.25,.4,0],ln:-.06,dz:1},cast:{R:[-.6,1.2,0],L:[.6,1.2,0],ln:-.16,dz:2}}),Exorcist:oe("walk",{R:[-.65,-.35,0],L:[.35,.25,0],tw:-.3},{R:[.1,.4,0],L:[.35,.25,0],tw:.25,ln:.12,fx:2},{R:[.2,.15,0],L:[.35,.15,0],tw:.2,ln:.06},{hold:{R:[-.15,.7,0],L:[.35,.3,0],ln:-.04},cast:{R:[-.4,.4,0],L:[.15,1.2,0],ln:-.12,dz:1}}),"Gravity Mage":oe("drift",{R:[-.6,1.05,0],L:[.6,1.05,0],ln:-.12,dz:2},{R:[-.08,.12,0],L:[.08,.12,0],rx:3,lx:3,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08},{hold:{R:[-.5,.6,0],L:[.5,.6,0],ln:-.06,dz:2},cast:{R:[-.3,1.4,0],L:[.3,1.4,0],ln:-.2,dz:3}}),Druid:oe("walk",{R:[-.7,.5,0],L:[.7,.5,0],ln:-.08},{R:[-.1,.12,0],L:[.1,.12,0],rx:3,lx:3,ln:.18,fx:2},{R:[-.35,-.05,0],L:[.35,-.05,0],ln:.08},{hold:{R:[-.25,.35,0],L:[.25,.35,0],ln:-.02},cast:{R:[-.55,-.35,0],L:[.55,-.35,0],ln:.25,dz:-2,hy:.2}}),Cyborg:oe("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1,hold:{R:[-.7,-.05,0],L:[.4,.5,0],rx:-8,tw:-.6,dz:-2,sp:.4},cast:{R:[-.9,.6,0],L:[.9,.6,0],ln:-.1,dz:1,sp:.3}}),Illusionist:oe("stride",{R:[-1.1,.5,0],L:[.5,.4,0],tw:-.35},{R:[.2,.15,0],L:[.5,.3,0],tw:.3,ln:.12,fx:2},{R:[.3,0,0],L:[.5,.1,0],tw:.25,ln:.06},{hold:{R:[-.2,.5,0],L:[.4,.5,0],ln:-.04},cast:{R:[-1.1,.6,0],L:[1.1,.6,0],ln:-.1,dz:1}})},l0=tr({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),h0=tr({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2}),Js=(n,t,e,i)=>{for(let s=0;s<n.length;s++)n[s]=t[s]+(e[s]-t[s])*i},il=n=>n<0?0:n>1?1:n,f0=n=>n*n*(3-2*n),Ci={land:.14,end:.42,rest:.62};function rf(n,t,e,i,s){if(t==="wind"){let r=il((e-.5)*2);return Js(s,n.wind,n.wind,0),s[10]-=.05*r,s[9]+=Math.sin(i*41)*.025*r,1}if(t==="hit")return e<Ci.land?Js(s,n.wind,n.hit,f0(il(e/Ci.land))):Js(s,n.hit,n.end,f0(il((e-Ci.land)/(Ci.end-Ci.land)))),e<Ci.rest?1:0;if(t==="cast")return Js(s,n.cast,n.cast,0),s[11]+=Math.sin(i*5)*.6,1;if(t==="hold"){if(!n.hold)return rf(n,"wind",e,i,s);Js(s,n.hold,n.hold,0);let r=il(e);return s[9]+=Math.sin(i*43)*.03*r,s[11]-=r*.6,1}return t==="stun"?(Js(s,l0,l0,0),s[9]=Math.sin(i*2.6)*.22,s[10]+=Math.cos(i*2.1)*.07,1):t==="scared"?(Js(s,h0,h0,0),s[9]=Math.sin(i*34)*.05,1):0}var m0={walk(){},stride(n,t){n.body.rotation.y-=.03*t,n.inner.rotation.x*=1.5},prowl(n,t){n.inner.position.z-=1.6*t,n.body.rotation.y+=.13*t,n.head.rotation.y-=.1*t},glide(n,t,e,i){let s=.72*t;n.legL.rotation.y*=1-s,n.legR.rotation.y*=1-s,n.inner.position.z+=(-Math.abs(Math.sin(e))*1.3+Math.sin(i*2.2)*.7)*t,n.inner.rotation.x*=1-.8*t,n.inner.rotation.z*=1-.7*t,n.body.rotation.y+=.1*t},stomp(n,t,e){let i=Math.sin(e),s=Math.abs(i),r=Math.pow(1-s,5);n.legL.position.z+=Math.max(0,i)*2.6*t,n.legR.position.z+=Math.max(0,-i)*2.6*t,n.inner.position.z+=(s*1.5-r*1.8)*t,n.inner.rotation.x+=i*.075*t,n.body.rotation.y+=(.05+r*.06)*t},skip(n,t,e){let i=Math.sin(e),s=Math.abs(i);n.inner.position.z+=s*5*t,n.legL.rotation.y-=Math.max(0,i)*.75*t,n.legR.rotation.y-=Math.max(0,-i)*.75*t,n.inner.rotation.x+=Math.cos(e)*.1*t,n.armL.rotation.x+=.45*t*s,n.armR.rotation.x-=.45*t*s},swim(n,t,e,i){let s=Math.sin(e*.8);n.inner.rotation.z+=s*.2*t,n.inner.rotation.x+=Math.cos(e*.8)*.09*t,n.inner.position.z+=(2.2+Math.sin(i*3)*1.2)*(.4+.6*t),n.body.rotation.y+=.2*t,n.head.rotation.z-=s*.16*t,n.head.rotation.y-=.14*t},fly(n,t,e,i){n.inner.position.z+=4.5+Math.sin(i*5.2)*1.3,n.legL.rotation.y=.28+.4*t+Math.sin(i*2.3)*.06,n.legR.rotation.y=.4+.4*t-Math.sin(i*2.1)*.06,n.body.rotation.y+=.2*t,n.head.rotation.y-=.14*t,n.inner.rotation.x*=1-t,n.inner.rotation.z*=1-.6*t},drift(n,t,e,i){let s=1-.9*t;n.legL.rotation.y*=s*.3,n.legR.rotation.y*=s*.3,n.legL.position.z=n.legR.position.z=n.legZ||n.legL.position.z,n.body.position.z+=4+Math.sin(i*2.6)*1.2,n.inner.rotation.x*=1-t,n.inner.rotation.z*=1-.7*t,n.body.rotation.y+=.14*t,n.head.rotation.y-=.08*t},hover(n,t,e,i){n.legL.rotation.y*=1-.8*t,n.legR.rotation.y*=1-.8*t,n.inner.position.z-=Math.abs(Math.sin(e))*1.3*t,n.inner.rotation.x*=1-t,n.inner.rotation.z*=1-.8*t,n.body.rotation.y+=.16*t,n.head.rotation.y-=.1*t}},Va=17;var Li=(n,t,e)=>new Kn(n,t,e).scale(1,-1,1),y0=.75,wy=.88,Sy=.965,rl=n=>(n.userData.nomark=1,n.userData.mark={value:Sy},n.onBeforeCompile=t=>Ms(n,t),n);function Ms(n,t){t.uniforms.uMark=n.userData.mark||(n.userData.mark={value:y0}),t.fragmentShader=`uniform float uMark;
`+t.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
#ifdef OPAQUE
	gl_FragColor.a=uMark;
#endif`)}function Xa(n,t){let e=t?wy:y0;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material.userData;s.nomark||(s.mark?s.mark.value=e:s.mark={value:e})})}var Ay=.28,Ey=.55,Wa=Li(1,1,1),af=Wa.attributes.position.array,Vr=Wa.attributes.normal.array,Ty=Wa.index.array,g0=[0,1,2,3,4,5].map(n=>{let t=[Vr[n*12],Vr[n*12+1],Vr[n*12+2]],e=t.findIndex(i=>Math.abs(i)>.5);return e*2+(t[e]<0?1:0)}),x0=new Map,_0=new hn,of=new Ee,Ii=new q,nr=new Ot;function lf(n,t){let e=0;for(let f of n)for(let u=0;u<6;u++)(f.f===void 0||f.f>>g0[u]&1)&&e++;let i=new Float32Array(e*12),s=new Int8Array(e*12),r=new Uint8Array(e*12),a=new Uint8Array(e*8),o=new Uint32Array(e*6),c=0,l=0;for(let f of n){let u=f.rx||f.ry||f.rz;u&&of.setFromEuler(_0.set(f.rx,f.ry,f.rz)),nr.setHex(f.c);let m=t&&!f.g?t[f.lit===void 0?0:1]:1,x=nr.r*255*m,M=nr.g*255*m,g=nr.b*255*m,y=(f.lit===void 0?Ay:f.lit)*255,b=f.g?255:0;for(let w=0;w<6;w++)if(!(f.f!==void 0&&!(f.f>>g0[w]&1))){for(let v=0;v<4;v++){let S=(w*4+v)*3,p=(c+v)*3;Ii.set(af[S]*f.w,af[S+1]*f.d,af[S+2]*f.h),u&&Ii.applyQuaternion(of),i[p]=Ii.x+f.x,i[p+1]=Ii.y+f.y,i[p+2]=Ii.z+f.z,Ii.set(Vr[S],Vr[S+1],Vr[S+2]),u&&Ii.applyQuaternion(of),s[p]=Ii.x*127,s[p+1]=Ii.y*127,s[p+2]=Ii.z*127,r[p]=x,r[p+1]=M,r[p+2]=g,a[(c+v)*2]=y,a[(c+v)*2+1]=b}for(let v=0;v<6;v++)o[l++]=Ty[w*6+v]-w*4+c;c+=4}}let h=new be;return h.setAttribute("position",new mn(i,3)),h.setAttribute("normal",new mn(s,3,!0)),h.setAttribute("color",new mn(r,3,!0)),h.setAttribute("lit",new mn(a,2,!0)),h.setIndex(new mn(o,1)),h}function hf(){let n=new Ie({color:16777215,vertexColors:!0}),t={value:0};return n.userData.flash=t,n.onBeforeCompile=e=>{Ms(n,e),e.uniforms.uFlash=t,e.vertexShader=`attribute vec2 lit;varying vec2 vLit;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vLit=lit;`),e.fragmentShader=`uniform float uFlash;varying vec2 vLit;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*vLit.x+vec3(uFlash*.5);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLit.y);
#include <opaque_fragment>`)},n}function Ry(n){let t=new Xe({color:16777215,vertexColors:!0,transparent:!0,opacity:n,depthWrite:!1,blending:Qn,blendEquation:gn,blendSrc:Bn,blendDst:di,blendSrcAlpha:Jn,blendDstAlpha:Dn});return t.userData.solid=!1,t.userData.nomark=1,t}var ts=(n,t,e)=>n+(t-n)*e,sl=(n,t,e)=>Math.max(t,Math.min(e,n)),cf=n=>n-Math.floor(n),er=n=>cf(Math.sin(n*127.1+311.7)*43758.5453),Cy={idle:1,walk:.8,run:.5,jump:.25};function v0(n,t){let e=new Map,i=new Map,s=[],r=[],a=[],o=[],c=n.inner,l=hf();s.push(l);let h=(I,V,J)=>{let Z=I.get(V);return Z||(Z=[],I.set(V,Z)),Z.push(J),J},f=(I,V,J,Z,$,lt,gt,rt,xt,mt,dt,at)=>h(e,I,{w:V,d:J,h:Z,c:$,x:lt,y:gt,z:rt,g:xt?1:0,rx:mt||0,ry:dt||0,rz:at||0}),u=(I,V,J,Z,$,lt,gt,rt,xt,mt,dt)=>h(i,I,{w:V,d:J,h:Z,c:$,x:lt,y:gt,z:rt,g:1,rx:xt||0,ry:mt||0,rz:dt||0}),m=(I,V)=>{for(let J of V)f(I,...J)},x=(I,V,J,Z,$,lt,gt)=>{let rt=new Yt;return rt.position.set(V||0,J||0,Z||0),rt.rotation.set($||0,lt||0,gt||0),I.add(rt),rt};n.part=f,n.clear=(...I)=>I.forEach(V=>e.delete(V)),n.live=r,n.grips=a,n.own=o,n.flow=0,n.foe=void 0;let M=x(n.root,0,0,0);n.aura=M;let g=(I,V,J,Z)=>{let $=Z.k||1,lt=Z.d||1,gt=V.length,rt=Math.max(...V.map(mt=>mt.length)),xt=Z.back?-1:1;V.forEach((mt,dt)=>{for(let at=0;at<mt.length;){let At=mt[at],B=1;for(;mt[at+B]===At;)B++;let kt=J[At];if(kt!==void 0&&At!==" "){let vt=Array.isArray(kt)?kt:[kt,0];(Z.veil?u:f)(I,lt,B*$,$,vt[0],Z.x||0,(Z.y||0)+xt*((rt/2-at-B/2)*$),(Z.z||0)+(gt/2-dt-.5)*$,Z.veil?0:vt[1])}at+=B}})},y=(I,V,J)=>{let Z=(lt,gt)=>Math.abs((lt>>16)-(gt>>16))+Math.abs((lt>>8&255)-(gt>>8&255))+Math.abs((lt&255)-(gt&255))<70,$=V.seen.length;for(let lt=0;lt<$;lt++){let gt=lt*4,rt=n.headCol?n.headCol(V.list[gt+3]):V.list[gt+3],xt=(J||[]).some(mt=>Z(rt,mt))&&V.list[gt]>2;h(e,I,{w:V.size,d:V.size,h:V.size,c:rt,x:V.list[gt],y:V.list[gt+1],z:V.list[gt+2],g:xt?1:0,lit:Ey,f:V.seen[lt],rx:0,ry:0,rz:0})}},b=(I,V)=>{let J=V.n||5,Z=V.len/J,$=[],lt=x(I,V.x,V.y||0,V.z,V.rx||0,0,0);for(let gt=0;gt<J;gt++){let rt=ts(V.w,V.w2||V.w,J>1?gt/(J-1):0),xt=V.th||1.4;if(f(lt,xt,rt,Z+.5,gt%2&&V.c2?V.c2:V.c,0,0,-Z/2),V.lin!==void 0&&f(lt,.7,rt-1,Z+.5,V.lin,xt/2+.3,0,-Z/2),V.wrap)for(let mt of[1,-1])f(lt,V.wrap,1.2,Z+.5,V.c,V.wrap/2,mt*rt/2,-Z/2),V.lin!==void 0&&f(lt,V.wrap-.4,.6,Z+.5,V.lin,V.wrap/2,mt*(rt/2-.8),-Z/2);if(V.folds)for(let mt=-1;mt<=1;mt++)f(lt,.5,1.1,Z+.5,V.folds,-xt/2-.15,mt*rt*.3,-Z/2);if(gt===J-1&&V.rag)for(let mt=0,dt=Math.max(3,Math.round(rt/3));mt<dt;mt++){let at=1.4+er(mt*3+rt)*3.2;f(lt,xt,rt/dt-.5,at,V.c,0,-rt/2+(mt+.5)*rt/dt,-Z-at/2+.2)}$.push(lt),gt<J-1&&(lt=x(lt,0,0,-Z))}return r.push((gt,rt)=>{let xt=n.flow,mt=V.sway===void 0?1:V.sway;$.forEach((dt,at)=>{dt.rotation.y=at?xt*.1*mt+Math.sin(rt*(2+5*xt)-at*.95)*(.035+.07*xt)*mt+(V.curl||0):(V.rest||.06)+xt*.5*mt+Math.sin(rt*1.7)*.02,dt.rotation.x=Math.sin(rt*1.3-at*.7)*.02*mt+(at?0:V.rx||0)-(n.swS||0)*(at?.1:.38)*mt})}),$},w=I=>{let V=I.n||3,J=I.len/V,Z=[],$=x(c,0,0,I.z);for(let lt=0;lt<V;lt++){let gt=(lt+.5)/V,rt=ts(I.a[0],I.b[0],gt),xt=ts(I.a[1],I.b[1],gt);f($,rt,xt,J+.4,I.c,0,0,-J/2);let mt=Math.max(2,Math.round(xt/4.6)),dt=Math.max(2,Math.round(rt/5));for(let at of[1,-1]){for(let At=0;At<mt;At++)I.f!==void 0&&at>0&&Math.abs(-xt/2+(At+.5)*xt/mt)<I.fw/2||f($,.6,xt/mt*.42,J+.4,At%2?I.e:I.d,at*(rt/2+.1),-xt/2+(At+.5)*xt/mt,-J/2);for(let At=0;At<dt;At++)f($,rt/dt*.42,.6,J+.4,At%2?I.d:I.e,-rt/2+(At+.5)*rt/dt,at*(xt/2+.1),-J/2)}if(I.f!==void 0&&(f($,.8,I.fw,J+.4,I.f,rt/2+.2,0,-J/2),I.fe!==void 0))for(let at of[1,-1])f($,1,.9,J+.4,I.fe,rt/2+.25,at*(I.fw/2+.3),-J/2,I.feg);if(lt===V-1&&(I.hem!==void 0&&f($,rt+.8,xt+.8,1.3,I.hem,0,0,-J+.5,I.hemg),I.rag))for(let at of[1,-1]){let At=Math.round(xt/2.6),B=Math.round(rt/2.8);for(let kt=0;kt<At;kt++){let vt=.8+er(kt*5+at*3+xt)*I.rag;f($,1.4,xt/At-.5,vt,kt%2?I.c:I.d,at*(rt/2-.6),-xt/2+(kt+.5)*xt/At,-J-vt/2+.2)}for(let kt=0;kt<B;kt++){let vt=.8+er(kt*7+at*5+rt)*I.rag;f($,rt/B-.5,1.4,vt,kt%2?I.d:I.c,-rt/2+(kt+.5)*rt/B,at*(xt/2-.6),-J-vt/2+.2)}}Z.push($),lt<V-1&&($=x($,0,0,-J))}return r.push((lt,gt)=>{let rt=n.flow,xt=Math.abs(n.legL.rotation.y);Z.forEach((mt,dt)=>{mt.rotation.y=rt*.07+Math.sin(gt*(1.6+4*rt)-dt*.8)*(.012+.03*rt),mt.rotation.x=Math.sin(gt*1.2-dt*.6)*.012+n.legL.rotation.y*.04-(n.swS||0)*.06*(dt+1),mt.scale.x=1+(dt+1)*xt*.05})}),Z},v=(I,V,J={})=>{let Z=J.w||7.4;f(I,Z*.82,Z*.82,5,V,0,0,-7.6),f(I,Z,Z,3.6,V,0,0,-10.8),f(I,Z+.3,Z+.3,.9,J.e===void 0?V:J.e,0,0,-12.4,J.g),f(I,Z-1.6,Z-1.6,.6,J.in===void 0?789008:J.in,0,0,-12.7)},S=(I,V,J,Z={})=>{n.clear(I),f(I,Z.w||4.4,Z.w||4.4,Z.l||12,V,0,0,-(Z.l||12)/2),f(I,4,4,3.2,J,0,0,-13.5),f(I,1.5,1.5,2.2,J,2.2,0,-12.8)},p=(I,V,J={})=>{let Z=n.head;for(let $ of[1,-1])f(Z,13.5,1.3,16,I,1.6,$*10.9,7.4),f(Z,2.2,2,15,V,8.8,$*10,6.2,J.g);f(Z,2.2,18,2.2,V,9.8,0,14.4,J.g),f(Z,17,19,3,I,-1.6,0,20.2),f(Z,10,12,2.6,I,-4,0,22.6),J.flat||(f(Z,6,7,3,I,-7.6,0,24),f(Z,5,5,3.4,J.d===void 0?I:J.d,-11.4,0,22.6),f(Z,3.6,3.6,3.4,J.d===void 0?I:J.d,-14,0,19.6))},d=(I,V,J,Z,$=1,lt=1381918,gt=0)=>{f(I,4.4*$,4.6*$,3.6*$,14999496,V,J,Z),f(I,3.6*$,3.4*$,1.5*$,13420202,V+.3*$,J,Z-2.4*$);for(let rt of[-1,1])f(I,.6*$,1.3*$,1.4*$,lt,V+2.1*$,J+rt*1.1*$,Z-.1*$,gt);f(I,.5*$,.7*$,.7*$,2762788,V+2.1*$,J,Z-1.3*$);for(let rt of[-1,0,1])f(I,.4*$,.35*$,1.1*$,4867642,V+2.05*$,J+rt*.9*$,Z-2.6*$)},_=(I,V,J,Z={})=>{let $=rl(new Xe({color:16777215}));s.push($);let lt=new Rn(Wa,$,V),gt=new Ce,rt={x:0,y:0,z:0,s:1,c:16777215};nr.setHex(16777215);for(let xt=0;xt<V;xt++)lt.setColorAt(xt,nr);return lt.frustumCulled=!1,I.add(lt),(n.vmeshes||(n.vmeshes=[])).push(lt),lt.userData.motes=1,r.push((xt,mt)=>{for(let dt=0;dt<V;dt++)rt.sx=rt.sy=rt.sz=0,J(dt,mt,rt,xt),gt.position.set(rt.x,rt.y,rt.z),gt.scale.set(rt.sx||rt.s||1e-4,rt.sy||rt.s||1e-4,rt.sz||rt.s||1e-4),gt.updateMatrix(),lt.setMatrixAt(dt,gt.matrix),lt.setColorAt(dt,nr.setHex(rt.c));lt.instanceMatrix.needsUpdate=!0,lt.instanceColor.needsUpdate=!0}),lt},A=(I,V,J,Z,$={})=>{let lt=$.n||12,gt=$.r||2,rt=$.h||9,xt=$.s||2.6,mt=$.cols||[16762968,16751152,16737308,12595224],dt=$.sp||1.7;return _(I,lt,(at,At,B)=>{let kt=cf(At*dt+at/lt+er(at)*.2),vt=at*2.4+At*2,Xt=gt*(1-kt)*(.5+er(at+9)*.7);B.x=V+Math.cos(vt)*Xt+($.dx||0)*kt*rt,B.y=J+Math.sin(vt)*Xt+($.dy||0)*kt*rt,B.z=Z+kt*rt,B.s=xt*(1-kt*.85)*(.6+er(at+4)*.6),B.c=mt[Math.min(mt.length-1,Math.floor(kt*mt.length))]})},E=(I,V,J)=>{let Z=rl(J?new Xe({color:V}):new Ie({color:V}));s.push(Z);let $=new Rn(Wa,Z,I),lt=new Ce,gt=new q,rt=new q(0,0,1);$.frustumCulled=!1,n.root.add($),(n.vmeshes||(n.vmeshes=[])).push($);for(let xt=0;xt<I;xt++)lt.scale.setScalar(1e-4),lt.updateMatrix(),$.setMatrixAt(xt,lt.matrix);return{m:$,set(xt,mt,dt,at){gt.subVectors(dt,mt);let At=gt.length()||1e-4;lt.position.addVectors(mt,dt).multiplyScalar(.5),lt.quaternion.setFromUnitVectors(rt,gt.divideScalar(At)),lt.scale.set(at,at,At),lt.updateMatrix(),$.setMatrixAt(xt,lt.matrix),$.instanceMatrix.needsUpdate=!0}}},T=(I,V,J,Z,$=new q)=>{for($.set(V,J,Z);I&&I!==n.root;)I.updateMatrix(),$.applyMatrix4(I.matrix),I=I.parent;return $},C={along:new Ee().setFromEuler(new hn(0,Math.PI,0)),blade:new Ee,scythe:new Ee(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null},D=(I,V={})=>{let J=x(I,V.x===void 0?1:V.x,V.y||0,V.z===void 0?-13.6:V.z),Z=new Ee().setFromEuler(new hn(...V.carry||[0,0,0]));return a.push({G:J,a:I,c:Z,o:V,k:0,s:C[V.strike||"along"]}),J},R=(I,V)=>{n.stance={L:I,R:V}},N=new Ee,O=new Ee,z=new Ee,G=new Ee,U=new q,k=new q,Y=new q,j=I=>{U.set(I.o.x===void 0?1:I.o.x,I.o.y||0,I.o.z===void 0?-13.6:I.o.z),T(I.a,U.x,U.y,U.z,k),z.copy(I.a.quaternion);for(let $=I.a.parent;$&&$!==n.root;$=$.parent)z.premultiply($.quaternion);U.set(0,0,I.o.strike==="blade"?-1:1).applyQuaternion(N).applyQuaternion(z);let V=(2.4-k.z)/I.o.reach;if(U.z>=V||V>=.98)return;let J=Math.hypot(U.x,U.y),Z=Math.sqrt(1-V*V);J<.05?Y.set(Z,0,V):Y.set(U.x/J*Z,U.y/J*Z,V),G.setFromUnitVectors(U,Y),N.premultiply(z),N.premultiply(G),N.premultiply(z.invert())},et=u0[t.replace(/-$/,"")]||p0[t.replace(/-$/,"")]||d0[t.replace(/-$/,"")],W=new Array(Va).fill(0),st=new Array(Va).fill(0),pt=new Ee,wt=new Ee,bt=new Ee;n.mv=0,n.wk=0,n.gather=0,n.burst=0;let zt=(I,V)=>{I.quaternion.slerp(V,n.mv)},ie=(I,V,J,Z,$)=>{let lt=I.act,gt=I.u||0;lt===void 0&&(I.anim==="attack"?(lt=(I.q||0)<.2?"wind":"hit",gt=lt==="wind"?1:((I.q||0)-.2)/.8):I.anim==="cast"?lt="cast":I.anim==="charge"&&(lt="hold",gt=I.chg||0)),($||!et)&&(lt=null);let rt=lt==="hit",xt=lt?rf(et,lt,gt,V,st):0;if(et&&et.swap&&(I.n||0)%2===1&&(lt==="wind"||lt==="hit")){for(let Xt=0;Xt<3;Xt++){let yt=st[Xt],fe=st[3+Xt];st[Xt]=Xt===1?fe:-fe,st[3+Xt]=Xt===1?yt:-yt}st[9]*=-1;let vt=st[13];st[13]=st[14],st[14]=vt,st[16]*=-1}if(xt)if(Z||n.mv<.03)for(let vt=0;vt<Va;vt++)W[vt]=st[vt];else{let vt=J(rt?48:15);for(let Xt=0;Xt<Va;Xt++)W[Xt]+=(st[Xt]-W[Xt])*vt}n.mv=Z?xt:n.mv+(xt-n.mv)*J(xt?rt?40:15:8),n.mv<.004&&(n.mv=0);let dt=lt==="wind"||lt==="hold";n.gather=Z?dt?gt:0:n.gather+((dt?Math.min(1,gt*1.4):0)-n.gather)*J(dt?12:30),n.burst=lt==="hit"&&!$?Math.sin(Math.min(1,gt/Ci.rest)*Math.PI):0;let at=n.mv;if(n.inner.position.x=W[12]*at,n.armL.position.x=W[14]*at,n.legL.rotation.z=n.legR.rotation.z=0,!at)return null;n.inner.rotation.z=ts(n.inner.rotation.z,W[9],at),n.body.rotation.y+=W[10]*at,n.inner.position.z+=W[11]*at,n.armR.position.x+=W[13]*at,n.head.rotation.y+=W[15]*at,n.head.rotation.z=ts(n.head.rotation.z,-W[9]*.8,at);let At=-W[9]*.7*at,B=W[16]*at*(I.moving?.3:1);if(n.legL.rotation.z=n.legR.rotation.z=At,n.legL.rotation.y-=B,n.legR.rotation.y+=B,et.spin&&lt==="hit"&&!I.still){let vt=sl(gt/.5,0,1),Xt=(1-(1-vt)*(1-vt))*Math.PI*2;n.inner.rotation.z+=Xt,n.head.rotation.z*=1-Math.sin(vt*Math.PI)}Hr(bt,W[0],W[1],W[2]),zt(n.armR,bt),Hr(pt,W[6],W[7],W[8]);let kt=lt==="hold"?et.twoHold:lt==="wind"?et.two[0]:lt==="hit"?et.two[gt<Ci.land?0:1]:lt==="cast"?et.twoCast:n.lastTwo;if(n.lastTwo=kt,kt!==void 0&&lt!=="stun"&&lt!=="scared"){let vt=a.find(yt=>yt.a===n.armR);U.set(vt&&vt.o.x!==void 0?vt.o.x:1,0,vt&&vt.o.z!==void 0?vt.o.z:-13.6).applyQuaternion(n.armR.quaternion).add(n.armR.position),k.set(0,0,-kt).applyQuaternion(pt).add(U).sub(n.armL.position);let Xt=Math.hypot(k.x,k.y);n.armL.position.x+=sl(k.length()-13.6,-3,5)*at*k.x/(k.length()||1),Hr(bt,Math.atan2(k.y,k.x),Math.atan2(k.z,Xt),0)}else Hr(bt,W[3],W[4],W[5]);return zt(n.armL,bt),Hr(wt,W[3],W[4],W[5]),lt};return n.tick=(I,V)=>{let J=n.lt===void 0,Z=J?1:sl(V-n.lt,0,.1);n.lt=V;let $=I.still?0:V,lt=at=>1-Math.exp(-Z*at),gt=!!(I.dead||I.dash>=0);(!!I.foe!==n.foe||n.foeW!==n.wpnG)&&(n.foe=!!I.foe,n.foeW=n.wpnG,Xa(n,n.foe));{let at=(I.moving&&!I.dead?I.anim==="run"||I.sprint?1:.55:I.dash>=0?.8:0)+(n.swF||0)*.35;J?(n.flow=at,n.flowV=0):(n.flowV=(n.flowV||0)+(49*(at-n.flow)-7*(n.flowV||0))*Z,n.flow=sl(n.flow+n.flowV*Z,-.35,1.4))}let rt=I.moving&&!gt&&!(I.jump>=0)&&I.anim!=="hit"?1:0;n.wk=J?rt:n.wk+(rt-n.wk)*lt(9);let xt=gt?0:Cy[I.anim]||0;if(n.sw=J?xt:(n.sw||0)+(xt-(n.sw||0))*lt(11),n.stance)for(let[at,At]of[[n.armL,n.stance.L],[n.armR,n.stance.R]]){let B=at.rotation;B.set(ts(B.x,At[0],n.sw),ts(B.y,At[1]+B.y*.3,n.sw),ts(0,At[2]||0,n.sw))}et&&!gt&&m0[et.gait](n,n.wk,I.ph!==void 0?I.ph:(I.walk||0)/4*Math.PI*2,$),I.foe&&I.hit>0&&!gt&&(n.body.rotation.y-=Math.min(.2,I.hit)*1.1),ie(I,$,lt,J,gt);let mt=!et&&!gt&&(I.anim==="attack"||I.anim==="charge"||I.anim==="beam"||I.atk&&!I.anim),dt=(I.anim==="charge"||I.anim==="beam")&&!I.act;for(let at of a){let At=et&&!gt&&!dt,B=!!(gt||(et?dt:mt)&&!(at.o.calm&&(I.mk==="cast"||!I.mk))&&!(at.o.late&&(I.q||0)<at.o.late));if(at.k=J?+B:at.k+((B?1:0)-at.k)*lt(16),N.copy(at.c),at.o.hang){let kt=Math.sin($*2.1)*.1+n.flow*Math.sin($*9)*.14-n.burst*.5;N.multiply(O.setFromEuler(_0.set(Math.sin($*1.6)*.12,kt,0)))}(at.o.up||at.o.hang)&&(O.copy(at.a.quaternion).invert(),N.premultiply(O)),at.s&&N.slerp(at.s,at.k),At&&n.mv&&at.s&&!at.o.hang&&!(I.act==="stun"||I.act==="scared")&&(O.copy(at.a.quaternion).invert().multiply(at.a===n.armR?pt:wt),O.multiply(at.s),N.slerp(O,n.mv)),at.o.reach&&(at.k>.01||n.mv>.01)&&!gt&&j(at),at.G.quaternion.copy(N),At&&et.throws&&at.a===n.armR&&I.act==="hit"&&at.G.visible&&(at.G.visible=(I.u||0)<Ci.land||(I.u||0)>.85)}M.visible=!I.dead;for(let at of r)at(I,$)},n.join=()=>{let I=0,V=(Z,$,lt)=>Z.forEach((gt,rt)=>{let xt=t+"|"+$+I++,mt=x0.get(xt);mt||(mt=lf(gt,n.tone),x0.set(xt,mt));let dt=new se(mt,lt);dt.castShadow=$==="s",rt.add(dt)});if(V(e,"s",l),i.size){let Z=Ry(n.veilO||.62);s.push(Z),V(i,"v",Z)}(n.vmats||(n.vmats=[])).push(l),n.boxes=0,e.forEach(Z=>{n.boxes+=Z.length}),e.clear(),i.clear();let J=n.dispose;n.dispose=()=>{J(),s.forEach(Z=>Z.dispose())}},{M:n,p:f,A:m,g:x,I:c,get H(){return n.head},get L(){return n.armL},get R(){return n.armR},aura:M,live:r,veil:u,pix:g,hull:y,cape:b,robe:w,sleeve:v,arm:S,hood:p,skull:d,motes:_,flame:A,ropes:E,at:T,grip:D,stance:R,own:(...I)=>o.push(...I),eyes:(...I)=>{n.eyeCols=I},lerp:ts,fr:cf,rnd:er,v3:(I,V,J)=>new q(I,V,J)}}var ei=(n,t,e={})=>{let i=e.d||10,s=e.w||13.5;n.p(n.I,i,s,e.h||16,t,0,0,e.z||21)},ws=(n,t,e,i={})=>{let{p:s,I:r,rnd:a}=n,o=i.w||20,c=i.q||12.6;if(s(r,c,o,4.6,t,0,0,27.2),s(r,c+1.2,o+1.6,1.3,e,0,0,24.8),i.rag)for(let l of[1,-1]){for(let h=0,f=Math.round(o/2.5);h<f;h++){let u=1+a(h*3+l)*i.rag;s(r,1.4,o/f-.4,u,h%2?t:e,l*(c/2+.1),-o/2+(h+.5)*o/f,24.4-u/2)}for(let h=0;h<4;h++){let f=1+a(h*9+l)*i.rag;s(r,2.4,1.4,f,h%2?e:t,-c/2+2+h*2.9,l*(o/2+.3),24.4-f/2)}}},Un=(n,t,e=14.4,i={})=>{let{p:s,I:r}=n,a=i.w||14.4,o=i.d||10.9;s(r,o,a,2.2,t,0,0,e),i.buckle!==void 0&&(s(r,1,3.6,3,i.buckle,o/2+.3,0,e),s(r,1.1,1.8,1.4,t,o/2+.45,0,e))},al=(n,t,e,i={})=>{for(let s of[n.M.legL,n.M.legR])n.p(s,6.6,6,i.h||4.6,t,.2,0,-8.6),n.p(s,8.4,6.6,3,t,1.1,0,-11.6),n.p(s,8.8,7,.9,e,1.1,0,-12.8),n.p(s,7,6.4,1.1,e,.2,0,-6.6)},xn=(n,t)=>{t(n.M.legL,1),t(n.M.legR,-1)},Qe=(n,t)=>{t(n.L,1),t(n.R,-1)},ol=(n,t,e,i,s,r,a,o,c)=>{for(let[l,h]of[[1,.42],[.92,.7],[.72,.92],[.42,1]])n.p(t,i,e*2*l,e*2*h,s,r,a,o,c)},Pi=(n,t,e,i,s,r,a,o)=>{for(let[c,l,h]of[[1,.62,.62],[.62,1,.62],[.62,.62,1],[.85,.85,.5],[.85,.5,.85],[.5,.85,.85]])n.p(t,e*2*c,e*2*l,e*2*h,i,s,r,a,o)},qa=(n,t,e,i,s,r,a,o,c,l)=>{n.p(t,e,e,i*.55,s,a,o,c),n.p(t,e*.55,e*1.04,i*.5,r,a+e*.26,o,c,l),n.p(t,e*.62,e*.62,i*.28,r,a,o,c+i*.4,l),n.p(t,e*.3,e*.3,i*.2,16777215,a,o,c+i*.58,1),n.p(t,e*.62,e*.62,i*.22,s,a,o,c-i*.36),n.p(t,e*.3,e*.3,i*.16,r,a,o,c-i*.52,l)},b0={Necromancer(n,t){n.tone=[.82,.8];let{p:e,A:i,g:s,I:r,L:a,R:o,aura:c,live:l}=t,h=2899253,f=1779746,u=4546642,m=3860624,x=12124120,M=5937784;t.eyes(m,x),ei(t,h),i(r,[[1,3.4,14,f,5.2,0,20.5],[1,1.2,14,u,5.4,2.4,20.5],[1,1.2,14,u,5.4,-2.4,20.5]]),ws(t,3492159,u,{w:21,rag:2}),t.robe({c:h,d:f,e:u,z:15,len:13.4,a:[11.6,15],b:[16.6,22],n:3,rag:2.4,f,fw:4}),Un(t,f,15),t.skull(r,7.2,0,25.4,.95),t.skull(r,6.6,0,19.2,.95),t.hood(3029558,4874838,{d:f}),Qe(t,v=>{t.arm(v,h,M),t.sleeve(v,h,{w:8,e:u})}),t.stance([.75,-1],[-.35,-.75]);let g=t.grip(o,{up:1,calm:1,carry:[.06,.05,0]});i(g,[[1.7,1.7,30,8018486,0,0,3],[1.9,1.9,5,6046246,.5,.3,-9],[2.2,2.2,3,9070656,-.4,0,4],[2,2,6,9070656,.4,-.3,17],[3,3,2,6046246,0,0,20]]),t.skull(g,.4,0,25.4,1.7,m,1),i(g,[[3,5.6,1.2,6046246,-1,0,21.4]]),t.flame(g,-.6,0,28.6,{n:16,r:3.6,h:12,s:3.2,cols:[x,8060858,m,1743454]});let y=s(c,0,0,0);t.pix(y,["  GGG  "," GGGGG ","GGGGGGG","G  G  G","GG GGGG","GGG GGG","GGG GG "," GGGGG ","  GGG  ","   GG  ","    G  "],{G:[5959848,1]},{k:1,d:2.4,veil:1});let b=[[3,18,44,1],[-4,24,20,1.1],[5,-22,21,.8]].map(([v,S,p,d])=>{let _=s(c,v,S,p);return t.skull(_,0,0,0,d,m,1),{q:_,x:v,y:S,z:p}}),w=t.v3(0,0,0);l.push((v,S)=>{t.at(a,2,0,-20,w),y.position.set(w.x+1+n.burst*16,w.y+1,w.z+13+Math.sin(S*2.3)*1.2-n.burst*6),y.rotation.z=Math.sin(S*1.3)*.25,y.scale.setScalar(1+n.gather*.25+n.burst*.4),b.forEach((p,d)=>{p.q.position.set(p.x+Math.sin(S*.9+d*2)*2+n.burst*(18+d*6),(p.y+Math.cos(S*.7+d*2)*2)*(1-n.burst*.45),p.z+Math.sin(S*1.7+d*2.1)*2+(34-p.z)*n.burst*.5),p.q.rotation.z=Math.sin(S*.8+d)*.5})})},"Blood Reaper"(n,t){n.tone=[.64,.6];let{p:e,A:i,g:s,I:r,L:a,R:o}=t,c=9080730,l=6054252,h=3356223,f=9314091,u=6231840;t.eyes(16724016);for(let[b,w]of[[a,10.4],[o,-10.4]])b.position.y=w;i(r,[[10,14.5,15,h,0,0,21],[2,12.6,7.4,c,5.4,0,24.6],[2.4,1,7.4,l,5.5,0,24.6],[2.2,5,1,11844292,5.6,3.2,27],[2.2,5,1,11844292,5.6,-3.2,27]]);for(let b=0;b<3;b++)i(r,[[1.8,10-b*1.2,1.9,b%2?l:c,5.2,0,19.8-b*2.1]]);i(r,[[1.6,13,9,l,-5.4,0,24],[1.8,1.2,9,c,-5.6,0,24]]),Un(t,4862494,14,{w:15.4,buckle:c}),ws(t,f,u,{w:18,q:13}),i(r,[[6,11,3,f,4.5,0,29.2]]);let m=s(r,6.4,0,13);i(m,[[1,7,5,f,0,0,-2.6],[1,6,5,f,0,0,-7],[1,2,3,u,0,2,-10],[1,2.4,2,f,0,-1.6,-9.8],[1.2,1.2,9,u,.1,0,-4.6]]);let x=s(r,-6.2,0,13);i(x,[[1,8,6,f,0,0,-3],[1,7,4,u,0,0,-7.6]]),t.live.push((b,w)=>{let v=n.legL.rotation.y;m.rotation.y=-Math.abs(v)*.7-.04,x.rotation.y=Math.abs(v)*.7+n.flow*.2+Math.sin(w*2)*.03}),xn(t,b=>i(b,[[7,6.4,5,c,.2,0,-2.6],[7.4,6.8,1,l,.2,0,-5],[8,5,3.6,c,.6,0,-6.6],[6.8,6.2,4,l,.2,0,-9.2],[9,6.8,3,c,1.2,0,-11.6],[9.2,3,1.2,l,1.4,0,-10.4]])),Qe(t,(b,w)=>{t.arm(b,h,l,{w:5}),i(b,[[6.2,6.2,4.6,c,0,0,-8.6],[6.6,6.6,1,l,0,0,-6.6],[6.6,6.6,1,l,0,0,-10.8],[4.8,4.8,3.4,c,0,0,-13.4]])}),i(a,[[10,10,5,c,0,1.4,0],[10.6,10.6,1.4,l,0,1.4,-2.6],[7,7,2,11844292,0,1.6,3],[3,3,3,c,0,2.4,5],[1.8,1.8,3,13685980,0,2.8,7.6],[2,5,2,c,0,7,.6],[1.2,3,1.2,13685980,0,9.6,.8],[5,2,2,c,5.6,1.4,.6]]),i(o,[[8.6,8.6,4.6,c,0,-1,0],[9,9,1.2,l,0,-1,-2.4],[6,6,1.6,11844292,0,-1.2,2.6]]),t.hood(f,11020854,{d:u}),t.pix(n.head,["  MMM  "," MMMMM "," MBMBM ","  MMM  "],{M:6975612,B:h},{x:9.6,z:2.4,k:1.7,d:1.4}),t.stance([.1,-.72,0],[-.1,-1.05,0]);let M=t.grip(o,{up:1,strike:"scythe",late:.2,carry:[1.02,0,-.16],x:2});i(M,[[1.9,1.9,44,8018488,0,0,-5],[2.4,2.4,3,4862494,0,0,-26],[2.6,2.6,4,h,0,0,15.6],[3.4,3.4,2,c,0,0,18.4]]);let g=18,y=3;for(let b=0;b<=22;b++){let w=-1.62+b*.1190909090909091,v=1-Math.pow(Math.abs(w+.1)/1.75,1.7),S=1.2+4.8*Math.max(0,v),p=Math.sin(w)*g,d=y+Math.cos(w)*g,_=(S-1)/2;e(M,1.7,2.7,S,b%5?4869463:3948360,0,p*(1-_/g),y+(d-y)*(1-_/g),0,-w),e(M,1.9,2.7,1,13159894,0,p*(1+.5/g),y+(d-y)*(1+.5/g),0,-w),e(M,1.8,2.7,.8,16726600,0,p*(1-(S-.2)/g),y+(d-y)*(1-(S-.2)/g),1,-w)}},"Toxin Alchemist"(n,t){n.tone=[.85,.8];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l}=t,h=6054724,f=4475442,u=7370842,m=4911216,x=11599808;t.eyes(3852378,7331978),ei(t,5919808),i(r,[[1,13.6,1.2,4670002,4.6,0,24],[1,1,12,4670002,5.1,0,21]]),Un(t,6965806,14.6,{buckle:12106948});for(let y=0;y<6;y++)e(r,1.2,2.8,3,6965806,5.5,-5+y*2,27-y*2.1,0,.8);i(r,[[1.4,2,3,m,6.2,-2.6,25,1],[1.4,2,1,14210240,6.2,-2.6,27],[1.4,2,3,11591744,6.2,.8,21.4,1],[1.4,2,1,14210240,6.2,.8,23.4],[3,4,4,6965806,4.6,5.4,12.6],[3.2,4.2,1.4,9069632,4.6,5.4,14.4],[3,3,4.4,m,5.2,-5,12.4,1],[3.2,3.2,1,4862494,5.2,-5,13],[2,2,1.4,14210240,5.2,-5,15.2]]),ws(t,h,f,{w:20,q:12.4,rag:1.6}),i(r,[[4,6,4,14209208,3.6,7,26.4],[5,16,3.6,u,2.6,0,29.4]]),t.cape(r,{x:-7.4,z:26,len:20,w:19,w2:23,c:h,c2:5659968,lin:f,folds:f,n:5,wrap:4,rag:1});for(let y of[1,-1])i(r,[[5,5,13,10135200,-11,y*3.6,24],[5.3,5.3,1.2,6976622,-11,y*3.6,27],[5.3,5.3,1.2,6976622,-11,y*3.6,20],[3.4,3.4,2,6976622,-11,y*3.6,31.4],[1.4,1.4,2,14263872,-11,y*3.6,33.2],[.8,2,6,m,-13.6,y*3.6,23.6,1]]);i(r,[[2,14,2,3817018,-9,0,30]]),xn(t,y=>i(y,[[6,5.6,5,6182980,0,0,-3],[6.4,5.8,1.4,4867382,0,0,-6]])),al(t,6965806,4862494),Qe(t,y=>{t.arm(y,5919808,6965806),i(y,[[5.2,5.2,1.6,4862494,0,0,-9],[4.8,4.8,3,6965806,0,0,-11.2]])}),i(a,[[3,6,5,4146239,10.4,0,3.4],[2,4.4,4,6975594,12.2,0,3.2],[.8,2.8,.8,2764330,13.3,0,4.2],[.8,2.8,.8,2764330,13.3,0,2.6]]);for(let y of[1,-1])i(a,[[4.4,4.4,4,5659734,10.6,y*5.4,1.8],[1,3.4,3.2,9081482,13,y*5.4,1.8],[2,5.4,5.4,3422260,9.8,y*4.4,7.4],[1.4,3.8,3.8,m,10.9,y*4.4,7.4,1],[1,1,1.4,15794164,11.4,y*4.4+.9,8.6,1],[14,1.2,2,4862494,2,y*10.2,7.4]]);t.stance([.35,-.95],[-.4,-.75]);let M=t.grip(c,{up:1,x:2,z:-15.4,strike:"blade"});i(M,[[2.2,2.2,3.6,14217432,0,0,0],[3,3,1,13166792,0,0,1.6],[2,2,1.2,10123850,0,0,2.6],[6.6,6.6,6.2,3124812,0,0,-5,1],[7.8,5,4.2,m,0,0,-5.2,1],[5,7.8,4.2,m,0,0,-5.2,1],[5.2,5.2,1.2,x,0,0,-2,1],[1,1.8,2.2,15794164,3.8,1.2,-3.8,1]]),t.motes(M,7,(y,b,w)=>{let v=t.fr(b*.8+y/7);w.x=Math.sin(y*2.4+b)*1.2,w.y=Math.cos(y*2.4+b)*1.2,w.z=3+v*11,w.s=1.5*(1-v)+.3,w.c=y%2?m:x});let g=s(o,2,0,-17);Pi(t,g,3.2,3820080,0,0,0),i(g,[[1.6,1.6,1.4,9083504,0,0,3.4],[.8,.8,2,14207120,.4,0,4.8],[1,1,1,10137722,2.6,1,1.4]]),t.motes(g,5,(y,b,w)=>{let v=t.fr(b*3+y/5);w.x=.4+Math.sin(y*2.4)*3*v,w.y=Math.cos(y*2.4)*3*v,w.z=6+v*2.5,w.s=1.1*(1-v),w.c=y%2?16769152:10157936})},"Soul Stealer"(n,t){n.tone=[.75,.72];let{p:e,A:i,g:s,I:r,L:a,R:o,aura:c,live:l}=t,h=5784422,f=3812167,u=7691400,m=12615935,x=15784191,M=11045512;t.eyes(13664511,13138687),ei(t,h),i(r,[[1,2.2,10,f,5.2,1.6,21],[1,2,8,u,5.2,-3,22]]),ws(t,6574202,f,{w:21,rag:4.6}),t.robe({c:h,d:f,e:u,z:14.4,len:9.6,a:[11.4,15],b:[14.6,19],n:2,rag:5}),Un(t,11047786,15),i(r,[[1.4,1.8,6.6,11047786,6.4,-2.4,11.4],[1.6,2.4,1.6,9074256,6.4,-2.4,8],[4.4,4.6,5,11045978,4.6,6.4,11.6],[4.8,5,1.4,13151352,4.6,6.4,13.6],[1,1.4,1.4,6968372,7,6.4,12]]),xn(t,p=>i(p,[[6,5.4,6,f,0,0,-4],[5.2,4.8,3,M,0,0,-8.6],[8,6.2,3,6966336,1,0,-11.6]])),t.hood(h,u,{d:f}),Qe(t,(p,d)=>{t.arm(p,h,M,{l:9}),i(p,[[7,7,4,h,0,0,-6.6],[4,4,3,M,0,0,-10.6]]);for(let _=0;_<4;_++)i(p,[[1.8,1.2,2+t.rnd(_+d)*2.6,_%2?h:f,-2.6+_*1.8,d*3.2,-9.6],[1.2,1.8,2+t.rnd(_*3+d)*2.4,_%2?f:h,_%2?3.2:-3.2,-2.6+_*1.8,-9.6]])}),t.stance([.22,-.18],[-.5,-1.42]);let g=t.grip(o,{hang:1,strike:"blade",x:1,z:-14.6}),y=3947082,b=6052464;for(let p=0;p<4;p++)i(g,[[p%2?.8:2,p%2?2:.8,2,9078936,0,0,-1.4-p*1.8]]);i(g,[[3.4,3.4,1.4,b,0,0,-9],[6.4,6.4,1.6,y,0,0,-10.4],[8.2,8.2,1.4,b,0,0,-11.8],[8.2,8.2,1.4,b,0,0,-20.6],[6,6,1.4,y,0,0,-21.8],[2,2,1.4,b,0,0,-23],[4.6,4.6,7,m,0,0,-16.2,1],[3,3,5,x,0,0,-16.2,1]]);for(let[p,d]of[[1,1],[1,-1],[-1,1],[-1,-1]])e(g,1.1,1.1,8,y,p*3.4,d*3.4,-16.2);t.motes(g,8,(p,d,_)=>{let A=d*2.2+p*.8,E=t.fr(d*.5+p/8);_.x=Math.cos(A)*(4+E*3),_.y=Math.sin(A)*(4+E*3),_.z=-19+E*14,_.s=1.5*(1-E)+.3,_.c=p%2?m:x});let w=["  GGGG  "," GGGGGG ","GGDGGDGG","GGDGGDGG","GGGGGGGG","GGGDDGGG","GGGDDGGG"," GGGGGG "," GGGGGGG","  GGGGGG","   GGGGG","    GGG ","     GG ","      G "],v=[[2,24,36,1],[-9,-15,52,1],[4,-25,10,.72]].map(([p,d,_,A],E)=>{let T=s(c,p,d,_);return t.pix(T,w,{G:[E%2?11571440:10514656,1],D:[3807836,1]},{k:A,d:2.6*A,veil:1}),{q:T,x:p,y:d,z:_}});n.veilO=.78;let S=t.v3(0,0,0);l.push((p,d)=>v.forEach((_,A)=>{let E=d*.8+A*2.1,T=n.gather*.55,C=n.burst;A||t.at(o,1,0,-26,S),_.q.position.set(t.lerp(_.x+Math.sin(E)*3,S.x,T)+C*(26+A*7),t.lerp(_.y+Math.cos(E*.8)*3,S.y,T)*(1-C*.5),t.lerp(_.z+Math.sin(E*1.6)*2.6,S.z,T)+(30-_.z)*C*.5),_.q.rotation.set(Math.sin(E)*.14,0,Math.sin(E*.7)*.45)}))},"Shadow Monarch"(n,t){n.headCol=b=>{let w=b>>16,v=b>>8&255,S=b&255,p=(w+v+S)/3;return Math.max(w,v,S)-Math.min(w,v,S)<26&&p>46&&p<182?p>150?7106170:p>120?3421503:2368814:b};let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,live:l}=t,h=2105644,f=3027006,u=11542058,m=8262688,x=15251514;t.eyes(13639728,16732256),ei(t,h),i(r,[[1.2,5.6,12.6,u,5.1,0,20.6],[1.3,.8,12.6,m,5.3,0,20.6],[1.5,4,3.6,15789284,5.4,0,28],[1.7,2.4,2.2,14209224,5.6,0,25.8],[1.4,2,13,f,5.3,3.8,21],[1.4,2,13,f,5.3,-3.8,21]]);for(let b=0;b<4;b++)e(r,.8,1,1,x,6.1,1.4,24-b*2.6);i(r,[[1.4,11,1.2,x,6,0,30],[1.8,2.6,2.6,x,6.6,0,29.6],[.6,1.4,1.4,13639728,7.6,0,29.6,1]]),xn(t,b=>i(b,[[6,5.4,9,2500660,0,0,-5],[8.4,6.2,3,1052696,1.2,0,-11.6],[2,5,1,3816522,4.6,0,-10.4]]));for(let b of[1,-1]){let w=s(r,-1,b*10,29,b*-.42,0,b*-.22);i(w,[[12,1.5,9,h,0,0,3.4],[10.6,.8,8,u,.4,b*-1.1,3.6],[6,1.5,4,h,-2.6,0,9],[5,.8,3.4,u,-2.4,b*-1.1,8.8],[2,1.8,3,h,5.4,0,6.6]])}i(r,[[1.5,20,9,h,-10.2,0,33],[.8,18.6,8,u,-9.2,0,33]]),t.cape(r,{x:-8.4,z:30,len:27,w:22,w2:31,c:h,c2:1842471,lin:u,folds:1316125,n:6,wrap:6,rag:.8,rest:.05}),Qe(t,b=>{t.arm(b,h,15789284),i(b,[[5,5,1.4,15789284,0,0,-11.4],[4.8,4.8,1,f,0,0,-10],[.8,1,1,x,2.6,0,-10]])}),t.stance([.45,-1],[-.2,-.35]);let M=t.grip(c,{x:2,carry:[-1.12,-.36,0],strike:"blade",reach:33}),g=2892352,y=4864112;i(M,[[1.9,1.9,6,3811920,0,0,2],[2.6,2.6,1.8,y,0,0,5.6],[2.2,9,1.6,y,0,0,-1.6],[2,2,3,y,0,4.4,-3],[2,2,3,y,0,-4.4,-3],[1.5,4,25,g,0,0,-15],[1.7,1,24,11029232,0,.2,-14.6,1],[1.5,3,3.4,g,0,0,-29],[1.5,1.6,3,y,0,0,-32],[1.5,2,2,g,0,2.6,-9],[1.5,2,2,g,0,-2.6,-14],[1.5,2,2,g,0,2.6,-20],[1.3,.7,25,8022184,.1,-2,-15]]);{let b=[[0,0],[16,24],[44,37],[64,13],[54,-8],[46,-2],[38,-16],[28,-8],[18,-20],[10,-10]],w=.72,v=1.9,S=22,p=(A,E)=>{let T=!1;for(let C=0,D=9;C<10;D=C++){let[R,N]=b[C],[O,z]=b[D];N>E!=z>E&&A<(O-R)*(E-N)/(z-N)+R&&(T=!T)}return T},d=(A,E)=>[[44,37],[64,13],[38,-16],[18,-20]].some(([T,C])=>{let D=Math.max(0,Math.min(1,(A*T+E*C)/(T*T+C*C)));return Math.hypot(A-T*D,E-C*D)<2.4}),_=[1,-1].map(A=>{let E=s(r,-9.4,A*3,28),T=s(E,0,A*S,0);for(let C=-15;C<28;C+=v){let D=null,R=()=>{if(!D)return;let N=D.n*v,O=D.y>=S;e(O?T:E,D.c===1?1.7:1,N+.1,v+.1,D.c===1?10099248:C<-2?4657182:3082259,0,A*(D.y+N/2-(O?S:0)),C),D=null};for(let N=1;N<48;N+=v){let O=(N+v/2)/w,z=C/w,G=p(O,z),U=G&&d(O,z)?1:0;D&&(!G||U!==D.c||D.y<S&&N>=S)&&R(),G&&(D?D.n++:D={y:N,n:1,c:U})}R()}return E.visible=!1,{a:E,b:T,s:A}});l.push((A,E)=>_.forEach(T=>{if(T.a.visible=!!A.bat,!A.bat)return;let C=A.still?.2:Math.sin(E*9),D=A.still?0:Math.sin(E*9-.9);T.a.rotation.set(T.s*(.12+C*.42),0,T.s*(.34-C*.12)),T.b.rotation.set(T.s*(-.1+D*.5),0,T.s*.22)}))}t.motes(o,18,(b,w,v)=>{let S=t.fr(w*.7+b/18),p=b*2.4+w*1.6;v.x=3+Math.cos(p)*(1+S*3.4),v.y=Math.sin(p)*(1+S*3.4),v.z=-17.5-S*15,v.s=3.2*(1-S)+.5,v.c=S<.25?10115808:b%3?2759228:4861040})},Puppeteer(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=3419188,u=2367272,m=4997192,x=10506456,M=13668607,g=3815492;t.eyes(10506456,12615920),ei(t,f),i(r,[[1.2,5.4,13,5913644,5.2,0,20],[1.4,3.6,3.4,9058976,5.8,0,27],[1.6,2,2.4,M,6,0,25.2]]);for(let _=0;_<4;_++)e(r,.8,1,1,15245376,6,0,23-_*2.2);for(let _ of[1,-1])i(r,[[1.8,2.6,13,m,5.4,_*4,21],[2,4,3.4,m,5.2,_*4.6,27.6]]);let y=[1,-1].map(_=>{let A=s(r,-1,_*4.4,14,0,0,0);return i(A,[[11,6.4,7,f,-.2,_*.9,-3.2],[9,6.2,5,u,-1.6,_*1,-8.6],[2.2,5,3,f,-5,_*1,-12],[.8,1.4,9,m,5.6,_*-2,-4.4]]),A});h.push((_,A)=>y.forEach((E,T)=>{let C=T?n.legR:n.legL;E.rotation.y=Math.max(-.12,C.rotation.y*.5)+n.flow*.14+Math.sin(A*2+T)*.02,E.rotation.x=-(n.swS||0)*.3})),xn(t,_=>i(_,[[5.9,5.3,9,3159624,0,0,-5],[8.2,6,2.8,1315868,1.2,0,-11.6]])),Qe(t,_=>{t.arm(_,f,15789284),i(_,[[5.4,5.4,2.4,m,0,0,-9.6],[4.6,4.6,1,15789284,0,0,-11.4]])});let b=s(a,-1.4,0,17,.05,-.06,0);i(b,[[26,27,1.8,g,0,0,0],[27,24,1.2,2894388,0,0,-.6],[17,17.6,13,g,0,0,7],[17.6,18.2,3.2,9058976,0,0,2.4],[18.2,18.8,1.2,g,0,0,13.4],[1,3,10,5657702,8.7,4,8]]),t.stance([1.28,-.42],[-1.28,-.42]);let w=8017464,v=[1,-1].map(_=>{let A=t.grip(_>0?o:c,{up:1,x:0,z:-15.4,strike:"keep",carry:[0,0,_*.3]});i(A,[[9,1.2,1.2,w,0,0,-1],[1.2,8,1.2,w,0,0,-1.2],[1.6,1.6,1.6,14263872,0,0,-1]]);let E=s(l,0,0,0),T=s(E,0,0,0),C=2499630;t.pix(T,[" KKKKK ","KKKKKKK","KWKKKWK","KWKKKWK","KKKKKKK","KWKWKWK"," KWWWK "],{K:C,W:[16047359,1]},{k:1.15,d:6.4,x:0,z:13.4}),i(T,[[4,5,6,3420220,0,0,6],[.6,1.4,4,x,2.2,0,6.6,1]]);let D=[[0,3.4,8.4],[0,-3.4,8.4],[0,1.5,3],[0,-1.5,3]].map(([R,N,O],z)=>{let G=s(T,R,N,O);return i(G,[[1.7,1.7,z<2?5.4:4.6,C,0,0,-2.2],[2.2,2.2,1.6,z<2?C:1315868,.3,0,z<2?-5.4:-4.8]]),G});return{s:_,bar:A,q:E,bo:T,li:D}}),S=t.ropes(8,12611839,1),p=t.v3(0,0,0),d=t.v3(0,0,0);h.push((_,A)=>v.forEach((E,T)=>{t.at(E.bar,0,0,-1.6,p);let C=Math.max(1,p.z-31),D=A*2.6+T*1.9;E.q.position.set(p.x+3+n.burst*17,p.y+E.s*1.5*(1-n.burst),C+Math.abs(Math.sin(D))*2.4+n.burst*9),E.q.rotation.z=Math.sin(D*.5)*.4,E.bo.rotation.x=Math.sin(D)*.12,E.li[0].rotation.x=1.5+Math.sin(D)*.7,E.li[1].rotation.x=-1.5+Math.sin(D+1)*.7,E.li[2].rotation.y=Math.sin(D)*.8,E.li[3].rotation.y=-Math.sin(D)*.8,E.q.visible=E.bar.visible,[[0,0,17,0,0],[0,0,9,4,0],[0,0,9,-4,1],[0,0,3,0,2]].forEach((R,N)=>{t.at(E.bar,N===0?4:N===3?-4:0,N===1?3.6:N===2?-3.6:0,-1.6,p),N===0?t.at(E.bo,0,0,17.4,d):N===3?t.at(E.li[2],0,0,-2,d):t.at(E.li[N-1],0,0,-5,d),E.bar.visible?S.set(T*4+N,p,d,.5):S.set(T*4+N,p,p,.01)})}))},"Void Empress"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=3420234,u=2367802,m=5393522,x=10123984,M=1578e4;t.eyes(10506456,12615920),i(r,[[8.6,11.4,9,f,0,0,23.4],[7.6,9.4,5,u,0,0,17],[1.2,6,4,M,4,0,27.4],[1.4,9.4,1.2,x,4.2,0,25],[1.2,1,8,x,4.4,0,20.6],[1.2,1.2,6,m,4.2,3,20.6],[1.2,1.2,6,m,4.2,-3,20.6],[8.6,10.4,1.4,x,0,0,14.6]]),t.robe({c:f,d:u,e:m,z:14.4,len:13.8,a:[9.6,12],b:[20,25],n:4,f:4472418,fw:5,fe:x,hem:6970520});for(let v of[1,-1]){let S=s(r,0,v*7.6,27.6);for(let p=0;p<5;p++)e(S,2.2,1.6,7.4-p*.7,p%2?6977704:5002884,3.4-p*2.2,v*(1.4+p*.2),2.6,0,v*-(.62+p*.08),(p-2)*.16);for(let p=0;p<4;p++)e(S,2,1.4,5,p%2?5002884:8293564,2.6-p*2,v*3.6,1,0,v*-1.05)}Qe(t,v=>{t.arm(v,f,M),i(v,[[4.8,4.8,1,x,0,0,-11.4],[4.7,1.2,9,m,0,0,-6]])});let g=s(a,-.4,0,16.4),y=8027796,b=11054276;i(g,[[20.6,21,2.6,y,0,0,0],[21,21.4,.9,b,0,0,1.2],[1.4,3.4,3.6,13648064,10.6,0,.8,1],[1.6,1.4,1.6,16761076,10.9,0,1.4,1]]);for(let[v,S,p,d]of[[9.6,0,13,2.6],[9,4.8,9.6,2.2],[9,-4.8,9.6,2.2],[7,9,11,2.2],[7,-9,11,2.2],[0,10,8,2.2],[0,-10,8,2.2],[-8,8,9,2.2],[-8,-8,9,2.2],[-10,0,9,2.4]])i(g,[[d,d,p*.55,y,v,S,1.2+p*.27],[d*.66,d*.66,p*.36,b,v*1.02,S*1.02,1.2+p*.7],[d*.36,d*.36,p*.2,15001848,v*1.04,S*1.04,1.2+p*.95]]);t.stance([.62,-1.02],[-.62,-1.02]);let w=[[3,23,38,1],[3,-23,38,1],[6,19,13,.68],[6,-19,13,.68]].map(([v,S,p,d],_)=>{let A=s(l,v,S,p),E=s(A,0,0,0);return Pi(t,E,2.4*d,8005856,0,0,0,1),Pi(t,E,1.2*d,14723327,0,0,.2*d,1),t.flame(A,0,0,-2.2*d,{n:22,r:3.8*d,h:22*d,s:2.6*d,sp:1.5+_*.13,cols:[14192895,11821311,9451760,7085776,4853920,2754664]}),t.flame(A,0,0,-1.2*d,{n:9,r:1.6*d,h:11*d,s:1.9*d,sp:2.3,cols:[16047359,13668607,11030776]}),t.motes(A,8,(T,C,D)=>{let R=t.fr(C*(.45+T*.04)+T/8+_*.3),N=T*2.4+_;D.x=Math.cos(N)*(2+R*6)*d,D.y=Math.sin(N)*(2+R*6)*d+Math.sin(C*5+T)*1.6*d,D.z=(8+R*26)*d,D.s=(1.3-R*1)*d+.2,D.c=R<.3?15251711:T%2?10504440:7348440}),{q:A,r:E,x:v,y:S,z:p}});h.push((v,S)=>{let p=v.atk||v.anim==="cast"?1.25:1;w.forEach((d,_)=>{let A=Math.max(n.gather*.8,n.burst*.9);d.q.position.set(t.lerp(d.x,20,A)+n.burst*16,t.lerp(d.y*(.96+.04*p),d.y*.62,A),t.lerp(d.z+Math.sin(S*1.4+_*1.6)*1.8,_<2?30:17,A)),d.q.scale.setScalar(p+Math.sin(S*3+_)*.04+n.burst*.25),d.r.scale.setScalar(1+Math.sin(S*9+_*1.7)*.12)})})},"Plague Doctor"(n,t){n.tone=[.9,.9];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,live:l}=t,h=4604728,f=3157542,u=6183498,m=14997684,x=3486510,M=4911216;t.eyes(3852378,7399568),ei(t,h),i(r,[[1,1.2,13,f,5.2,0,21]]);for(let w=0;w<3;w++)e(r,.8,1.2,1.2,11046992,5.8,1.8,22-w*3);ws(t,h,f,{w:21,q:13.4}),i(r,[[11,17,3,u,0,0,29.6],[14,22,1.2,u,0,0,23.8]]),Un(t,6965806,14.8,{buckle:12633292}),i(r,[[5,4,6,6965806,2,8.6,11.8],[5.4,4.4,1.6,9069632,2,8.6,14.2],[1,1.6,1.6,14263872,4.8,8.6,12.6],[3,3,3.4,9069632,4.8,5,12]]),t.robe({c:h,d:f,e:u,z:14,len:9,a:[11.4,14.8],b:[14.4,18.4],n:2,rag:3,f,fw:3.4}),xn(t,w=>i(w,[[5.8,5.2,6,3420714,0,0,-3.4]])),al(t,6965806,4862494),Qe(t,w=>{t.arm(w,h,4862494),i(w,[[5.6,5.6,1.6,f,0,0,-8.4],[5,5,4.4,6965806,0,0,-11],[5.4,5.4,1,9069632,0,0,-9.4]])});for(let w=0;w<9;w++){let v=6.6-w*.62,S=6.2-w*.52,p=10.4+w*1.75,d=6-w*w*.085;if(i(a,[[2.1,v,S,w>6?11048298:w%3===2?13944476:m,p,0,d],[2.1,.7,S+.3,11838586,p,0,d]]),w&&w<8&&w%2)for(let _ of[1,-1])e(a,.8,.5,1,8023114,p,_*(v/2+.1),d-.6)}for(let w of[1,-1])i(a,[[2,6,6,2762786,9.2,w*5,9],[1.6,4,4,3124812,10,w*5,9,1],[1,1.8,1.8,13172692,10.6,w*5+.7,9.6,1],[15,1.2,1.8,4862494,1.6,w*10,8]]);let g=s(a,-.6,0,15.8,.03,-.04,0);i(g,[[27,28,1.8,x,0,0,0],[17.4,18,9.4,x,0,0,5],[18,18.6,2.6,6969922,0,0,2.2],[18,18.6,1,2499615,0,0,9.6],[1.2,3.6,3,14263872,9.2,0,2.4],[1.4,1.8,1.4,6969922,9.4,0,2.4]]),t.stance([.3,-.98],[-.35,-.95]);let y=t.grip(c,{up:1,x:2,z:-15,strike:"blade"});i(y,[[2,2,7,13692120,0,0,1],[2.8,2.8,1,15269872,0,0,4.6],[6.4,6.4,6,3124812,0,0,-5.2,1],[7.4,5,4,M,0,0,-5.4,1],[5,7.4,4,M,0,0,-5.4,1],[5,5,1,11599808,0,0,-2.2,1],[1,1.8,2,15794164,3.6,1.2,-4,1]]),t.motes(y,8,(w,v,S)=>{let p=t.fr(v*.6+w/8);S.x=Math.sin(p*7+w)*1.8,S.y=Math.cos(p*6+w)*2.4,S.z=6+p*12,S.s=2*(1-p)+.4,S.c=w%2?7401616:3124812});let b=t.grip(o,{x:2.4,z:-15.4,carry:[0,1.2,0],strike:"blade"});i(b,[[2.6,2.6,8,12643536,0,0,-2],[2.8,2.8,4.4,3852378,0,0,-3.6,1],[3.4,3.4,1,10134190,0,0,2.2],[1,1,4,10134190,0,0,4.4],[3.2,3.2,1,10134190,0,0,6.4],[1.6,1.6,1.4,10134190,0,0,-6.8],[.7,.7,6,14739184,0,0,-10]])},"Mad Scientist"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=14999768,u=12367530,m=3420730,x=5941472,M=11593983,g=15777840,y=12088378,b=9344414;t.eyes(7329535,10151167),ei(t,4867408),i(r,[[1.2,4,12,15261904,4.9,0,21.4],[1.4,1.8,9,3824266,5.4,0,21.6],[1.4,2.8,2,3824266,5.4,0,26.6]]);for(let R of[1,-1])i(r,[[11.4,4.4,16.4,f,0,R*5.6,21],[1.6,2.8,9,16052972,5.9,R*3.9,24.6],[1,3,3,u,6,R*5.4,17]]);i(r,[[1.4,14.4,16.4,f,-5.6,0,21]]);let w=[1,-1].map(R=>{let N=s(r,0,R*4.6,13.6);return i(N,[[11.8,5.6,9.4,f,0,R*1,-4.2],[11.9,5.8,1.2,u,0,R*1,-8.4],[1,1,9,u,5.9,R*-1.4,-4.2],[1,3,2.6,u,6,R*1.4,-2]]),N}),v=s(r,-5.4,0,13.6);i(v,[[1.6,9,9.4,f,0,0,-4.2],[1.8,1,9.4,u,-.1,0,-4.2]]),h.push((R,N)=>{w.forEach((O,z)=>{let G=z?n.legR:n.legL;O.rotation.y=G.rotation.y*.45+n.flow*.1,O.rotation.x=(z?-1:1)*(.06+n.flow*.08+Math.sin(N*2+z)*.015)-(n.swS||0)*.25}),v.rotation.y=n.flow*.35+Math.sin(N*1.8)*.03,v.rotation.x=-(n.swS||0)*.3}),xn(t,R=>i(R,[[5.9,5.3,9,m,0,0,-5],[8.2,6,2.8,2761760,1.2,0,-11.6]])),Qe(t,R=>{t.arm(R,f,6965806),i(R,[[5.2,5.2,1.4,u,0,0,-9.6],[4.8,4.8,3.4,6965806,0,0,-11.8]])});for(let[R,N,O,z,G,U,k,Y]of[[-2,0,17.4,20,20,4,0,0],[-8.6,0,9,5,21,15,0,0],[2,0,20,8,10,7,0,-.3],[-3,5,21,7,6,9,-.35,-.5],[-3,-5,21,7,6,9,.35,-.5],[-8,0,21,7,8,9,0,-.8],[-9,7,17,6,6,10,-.7,-.7],[-9,-7,17,6,6,10,.7,-.7],[-5,10.6,14,8,5,9,-.8,-.2],[-5,-10.6,14,8,5,9,.8,-.2],[-8,11,8,6,4,8,-1,-.3],[-8,-11,8,6,4,8,1,-.3],[6,5.6,18.6,5,5,5,-.4,.1],[6,-5.6,18.6,5,5,5,.4,.1],[-12,0,13,5,10,9,0,-1]])e(a,z,G,U,(Math.abs(N)+O|0)%3?b:11844290,R,N,O,0,k,Y);for(let R of[1,-1])i(a,[[2,5.8,5.8,4864552,9.4,R*4.4,7],[1.4,4,4,x,10.4,R*4.4,7,1],[1,1.4,1.6,15794175,10.9,R*4.4+.8,8,1]]);i(a,[[1.4,3,1.2,4864552,10,0,7]]),i(r,[[5,13,12,5591116,-9,0,22],[1,11,3,3814964,-11.6,0,19],[.8,2,1.6,16732224,-11.9,3,19.2,1],[.8,2,1.6,5308272,-11.9,-3,19.2,1]]);for(let R of[1,-1]){for(let N=0;N<4;N++)e(r,4.4,4.4,1.2,N%2?y:14193740,-9.4,R*4.6,29+N*1.7);i(r,[[2,2,9,3814964,-9.4,R*4.6,31]]),Pi(t,r,2.6,M,-9.4,R*4.6,38,1)}t.stance([-.52,-1.1,0],[-.16,-1.02,0]);let S=t.grip(c,{up:1,strike:"blade",x:2,z:-13,carry:[-.5,-1.42,0],reach:24});i(S,[[4.4,4,11,x,0,0,-4],[4.8,2.4,12,3828376,.2,0,-3],[2.6,2.8,5,6965806,-3.2,0,1],[3.4,3.4,4,3817032,0,0,4],[2.8,2.8,12,6975608,0,0,-14],[1.4,1.4,8,M,2.4,0,-5,1]]);for(let R=0;R<4;R++)e(S,5.4,5.4,1.5,g,0,0,-10.6-R*2.5);i(S,[[4,4,2,16773280,0,0,-20.6,1],[2.4,2.4,2,16777215,0,0,-22,1]]),t.motes(S,8,(R,N,O)=>{let z=1+n.gather*.8+n.burst*3.4,G=t.fr(N*(3.2+n.gather*3)+R/8),U=R*2.4;O.x=Math.cos(U)*G*4.4*z,O.y=Math.sin(U)*G*4.4*z,O.z=-22.6-G*3*z,O.s=1.5*(1-G)*z,O.c=R%2?16769120:16775376});let p=t.ropes(22,9100543,1),d=t.ropes(7,2763828,0),_=t.v3(0,0,0),A=t.v3(0,0,0),E=t.v3(0,0,0),T=[t.v3(0,0,0),t.v3(0,0,0)],C=[[-9.4,4.6,38],[-9.4,-4.6,38]],D=(R,N,O,z,G,U,k)=>{T[0].copy(O);for(let Y=0;Y<N;Y++){let j=(Y+1)/N,et=Math.floor(G*14)+Y*7+U*31,W=Y===N-1?0:k;T[1].copy(O).lerp(z,j),T[1].x+=(t.rnd(et)-.5)*W,T[1].y+=(t.rnd(et+5)-.5)*W,T[1].z+=(t.rnd(et+9)-.5)*W,p.set(R+Y,T[0],T[1],.8),T[0].copy(T[1])}};h.push((R,N)=>{let O=Math.floor(N*14),z=G=>t.rnd(O+G*17)>.25;t.at(r,...C[0],_),t.at(r,...C[1],A),D(0,6,_,A,N,0,5);for(let G=0;G<2;G++){t.at(r,...C[G],_);let U=Math.floor(N*5)+G*9;if(E.set(_.x+(t.rnd(U)-.3)*12,_.y+(G?-1:1)*(8+t.rnd(U+3)*9),_.z-6+t.rnd(U+6)*16),z(G))D(6+G*8,8,_,E,N,G+1,5);else for(let k=0;k<8;k++)p.set(6+G*8+k,_,_,.01)}if(t.at(r,-7,-6.6,18,_),t.at(S,0,0,5.4,A),S.visible){T[0].copy(_);for(let G=0;G<7;G++){let U=(G+1)/7;T[1].copy(_).lerp(A,U),T[1].z-=Math.sin(U*Math.PI)*6,T[1].y-=Math.sin(U*Math.PI)*7,d.set(G,T[0],T[1],1.3),T[0].copy(T[1])}}else for(let G=0;G<7;G++)d.set(G,_,_,.01)})},"Demon Knight"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,live:l}=t,h=3947076,f=5591646,u=2499628,m=16742944,x=16760912,M=11035182;t.eyes(16747050,16760928);for(let[b,w]of[[o,10.6],[c,-10.6]])b.position.y=w;i(r,[[10.6,15,15,h,0,0,21],[2,13,7.6,f,5.2,0,24.4],[2.4,1,7.6,M,5.4,0,24.4],[1.6,10,1,M,5.8,0,20.6],[1.8,.8,4,m,6.4,3.6,25,1,.4],[1.8,.8,3,m,6.4,4.8,23,1,-.6],[1.8,.8,5,m,6.4,-4,24.4,1,-.35],[1.8,.8,3,x,6.5,-3,22.6,1,.7],[1.8,9,2.2,f,4.8,0,18.4],[1.8,8,2.2,u,4.8,0,16]]),i(r,[[1.8,13,10,f,-5.4,0,23.6],[2,1,7,m,-5.6,0,24,1,.2],[2,.8,4,m,-5.6,3,22,1,-.5]]),Un(t,u,13.8,{w:16,buckle:M}),i(r,[[1.2,2,1.6,m,6.6,0,13.8,1]]);for(let b of[1,-1]){let w=s(r,0,b*5,12.6);i(w,[[11.6,6,4.6,f,0,b*1,-2],[11.8,6.2,1,M,0,b*1,-4.4],[10.6,5.4,3,h,0,b*1,-5.8]]),l.push(()=>{w.rotation.y=(b>0?n.legL:n.legR).rotation.y*.55,w.rotation.x=b*.06})}let g=s(r,6.4,0,12.6);i(g,[[1.2,4.6,8,6036504,0,0,-4],[1.3,2,2.4,6036504,0,0,-8.6]]),l.push(()=>{g.rotation.y=-Math.abs(n.legL.rotation.y)*.6}),xn(t,b=>i(b,[[7,6.4,5,h,.2,0,-3],[8,5.4,3.8,f,.8,0,-6.2],[8.4,2,2,M,1,0,-6.2],[7,6.4,4,h,.2,0,-9.2],[7.4,.8,3,m,.4,1.4,-9.2,1],[9.2,7,3,f,1.2,0,-11.6],[9.4,7.2,.8,M,1.2,0,-12.7]])),Qe(t,(b,w)=>{t.arm(b,u,f,{w:5}),i(b,[[6.4,6.4,5,h,0,0,-8.8],[6.8,6.8,1,M,0,0,-6.6],[6.8,6.8,1,M,0,0,-11],[.8,1,4,m,3.4,.8,-8.8,1],[11,10.4,4.6,f,0,w*1.6,0],[9.6,9,2.4,h,0,w*1.8,3],[6.4,6,1.6,f,0,w*2,4.8],[11.4,10.8,1.2,M,0,w*1.6,-2.4],[1,.9,4.4,m,5.4,w*1.6,1,1,w*.5],[1,.9,3,x,5.5,w*3.4,.4,1,w*-.5]]),t.flame(b,-.6,w*2.4,5,{n:16,r:4.2,h:13,s:3.6,dy:w*.12})});for(let b of[1,-1]){let w=s(a,-.6,b*10.2,12,b*-.95,0,0);for(let v=0;v<7;v++){let S=5.4-v*.66;e(w,S,S,3.8,v<2?6964784:v<5?10120262:14203020,0,0,1.6),v<6&&e(w,S+.4,S+.4,.6,5913126,0,0,3),w=s(w,0,0,3.2,b*(v<1?-.1:v<4?.42:.06),-.03,0)}}i(a,[[2,20.8,1.4,M,9.4,0,13.4],[2,1.4,9,M,10,0,15.6]]),t.stance([.2,-.25],[-.25,-.4]);let y=t.grip(c,{x:2,carry:[-1.1,-.4,0],strike:"blade",reach:31});i(y,[[2.2,2.2,7,4862494,0,0,2.4],[3.2,3.2,2,M,0,0,6.6],[2.6,11,2,f,0,0,-1.8],[2.8,2,3.4,M,0,5.4,-2.4],[2.8,2,3.4,M,0,-5.4,-2.4],[1.8,5,24,15751704,0,0,-14.6,1],[2,2.6,24,16756800,0,0,-14.2,1],[2.1,1,20,16773296,0,0,-13,1],[1.8,3.4,3,16747050,0,0,-27.6,1],[1.8,1.6,2.6,16765040,0,0,-30,1]]),t.motes(y,22,(b,w,v)=>{let S=t.fr(w*1.6+b/22+t.rnd(b)*.3),p=-4-t.rnd(b+3)*24;v.x=Math.sin(b*3+w*4)*1.2,v.y=2+S*7,v.z=p-S*2,v.s=3.2*(1-S)*(.5+t.rnd(b+8)*.6)+.3,v.c=S<.3?16769152:S<.65?16748592:14170648})},"Gravity Weaver"(n,t){n.tone=[.82,.8];let{p:e,A:i,g:s,I:r,L:a,R:o,aura:c,live:l}=t,h=4600418,f=3022918,u=6703758,m=10510576,x=14729471,M=14198920;t.eyes(11563263,13672703),n.clear(n.legL,n.legR),ei(t,h),i(r,[[1,4.6,14,f,5.1,0,21],[1.2,.8,14,m,5.4,2.6,21,1],[1.2,.8,14,m,5.4,-2.6,21,1],[1.8,3,3,15259903,6.2,0,24.6,1],[1.6,4.4,1.2,14263872,6,0,27],[1.6,1.4,3,14263872,6.1,0,27.6]]),ws(t,5586296,u,{w:22,q:13.4}),Un(t,9075352,15.2),t.robe({c:h,d:f,e:u,z:15,len:17,a:[11.4,14.8],b:[17,23],n:4,f,fw:5,fe:m,feg:1,hem:u,rag:2.4}),t.hood(h,u,{d:f}),Qe(t,b=>{t.arm(b,h,M),t.sleeve(b,h,{w:9.4,e:m,g:1}),i(b,[[7,7,3,f,0,0,-9]])}),t.stance([.72,-1.02],[-.72,-1.02]);let g=[];for(let b=0;b<8;b++){let w=s(c,0,0,0),v=1.6+t.rnd(b+2)*2.8;i(w,[[v*1.3,v,v,8022648,0,0,0],[v,v*1.3,v*.7,6049374,0,0,-.2],[v*.8,v*.8,v*1.3,9338506,0,0,0]]),g.push({q:w,a:b*.785,r:21+t.rnd(b)*6,z:8+t.rnd(b+7)*42})}let y=[[4,25,38,14718010,16760928,10510576,-.5],[4,-25,38,5929688,10537215,14708896,.45]].map(([b,w,v,S,p,d,_])=>{let A=s(c,b,w,v,_,0,0),E=s(A,0,0,0,0,.42,0);Pi(t,A,3,S,0,0,0,1),i(A,[[1,2,2,p,2.8,.6,1,1]]);for(let T=0;T<22;T++){let C=T*Math.PI/11;e(E,1.2,2.7,1.2,T%5?d:16777215,Math.sin(C)*4.6,Math.cos(C)*8.6,0,1,0,0,Math.atan2(-Math.sin(C)*8.6,-Math.cos(C)*4.6)+Math.PI/2)}return{q:A,o:E,y:w,z:v,k:_}});l.push((b,w)=>{!b.dead&&!(b.dash>=0)&&(n.root.position.z+=(5+Math.sin(w*1.8)*1.4)*(b.size||1.55)),g.forEach((v,S)=>{let p=v.a+w*.35+n.gather*1.2,d=n.burst,_=n.gather*(1-d);v.q.position.set(Math.cos(p)*v.r*(.7-.3*_)*(1-d*.5)+d*34+_*10,Math.sin(p)*v.r*(1-.5*Math.max(_,d)),t.lerp(t.lerp(v.z+Math.sin(w*1.1+S)*2.4,60+S%3*4,_),30+S%4*3,d)),v.q.rotation.set(w*.6+S,w*.4+S,0)}),y.forEach((v,S)=>{v.q.position.z=v.z+Math.sin(w*1.3+S*2)*1.8,v.q.rotation.x=v.k+Math.sin(w*.7+S)*.1,v.o.rotation.x=Math.sin(w*.9+S)*.18})}),t.motes(c,12,(b,w,v)=>{let S=t.fr(w*.4+b/12),p=b*2.4+w*.6;v.x=Math.cos(p)*(6+b%3*3),v.y=Math.sin(p)*(8+b%4*3),v.z=-4+S*16,v.s=1.6*(1-S)+.3,v.c=b%3?m:x})},"Mecha Tyrant"(n,t){n.tone=[.64,.62];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,live:l}=t,h=10131084,f=7105124,u=10115636,m=3948100,x=16725028,M=16752768;t.eyes(16719904,16732224),n.clear(o,c,n.legL,n.legR),o.position.set(0,14,28),c.position.set(0,-14,28),n.legL.position.y=5.2,n.legR.position.y=-5.2,i(r,[[13,20,10,h,0,0,25],[13.6,1,10.4,f,0,0,25],[2,8,7.6,h,6.6,5.2,25.6],[2,8,7.6,h,6.6,-5.2,25.6],[2.3,2.6,2.2,u,6.7,6,23.4],[2.3,1.6,3,u,6.7,-7,27],[2.3,1,1,m,6.8,2.4,28.4],[2.3,1,1,m,6.8,-2.4,28.4],[10,12,7,m,0,0,17.6],[12,15.6,4,h,0,0,13.2],[12.4,4,2.4,u,0,4.6,12.6],[14,11,3,f,0,0,30.6]]);for(let y=0;y<4;y++)e(r,1.2,8.6-y*1,1.1,y%2?M:x,5.2,0,20.8-y*1.8,1);Pi(t,r,2.6,x,6.4,0,24.4,1),i(r,[[1.8,6.6,1,m,7.4,0,27.4],[1.8,6.6,1,m,7.4,0,21.4],[1.8,1,6.6,m,7.4,3.2,24.4],[1.8,1,6.6,m,7.4,-3.2,24.4]]);for(let y of[1,-1])i(r,[[2,2,8,12104874,1,y*6.6,18],[2.8,2.8,3,m,1,y*6.6,20.4]]);i(r,[[4.6,4.6,12,f,-5.6,8,35],[5.4,5.4,2,m,-5.6,8,41],[5,5,1.2,u,-5.6,8,36],[9,14,9,f,-8.6,0,25],[1,10,1,x,-13.2,0,27,1],[1,10,1,x,-13.2,0,24.6,1]]),t.motes(r,10,(y,b,w)=>{let v=t.fr(b*.6+y/10);w.x=-5.6-v*8+Math.sin(y*2+b)*1.4,w.y=8+Math.cos(y*3)*2*v,w.z=42+v*15,w.s=2+v*3.4*(1-v*.6),v>.8&&(w.s*=(1-v)*5),w.c=y%2?6052440:7828590}),i(a,[[2,16,3,f,9.4,0,11.6],[3,14,4,8289398,8.8,0,1.6],[1.4,10,1,m,10.6,0,2.2],[3.4,5,5,m,8.2,-4.4,7.2],[1.6,3.4,3.4,x,10.2,-4.4,7.2,1],[4,2,6,f,0,10.8,7],[4,2,6,f,0,-10.8,7],[1.2,1.2,7,m,-4,9.6,20],[1.8,1.8,1.8,x,-4,9.6,24,1]]),i(o,[[14,12,10,h,0,2.4,1.4],[11,9,2.4,h,0,2.6,7.4],[14.6,12.6,1.6,f,0,2.4,-3],[14.4,5,3.4,u,0,4,4],[2,2,5,f,3,5,9.6],[2,2,4,f,-3,5,9],[14.4,1.2,10,f,0,-1,1.4],[6,6,5,m,0,1.4,-6],[2,2,6,12104874,3.4,1.4,-6],[11,11,9,h,.6,1.8,-13.4],[11.6,11.6,1.6,u,.6,1.8,-9.8],[10.6,10.8,7,f,1.2,1.8,-20.6],[1,9.6,1,m,6.7,1.8,-19]]);for(let y=0;y<4;y++)e(o,3,2.2,4.4,h,6,-2.2+y*2.7,-22);i(o,[[4,3,4,h,3,-4.4,-19.4]]),i(c,[[12,10.6,9,h,0,-1.8,1],[9,8,2,h,0,-2,6.4],[12.6,11.2,1.4,f,0,-1.8,-3],[12.4,4,2.6,u,0,-3,-1],[1.8,1.8,5,13157562,2,-3,9],[1.8,1.8,4,13157562,-2,-4,8.4],[5.4,5.4,6,m,0,-1.2,-6],[1.8,1.8,6,12104874,-3,-1.2,-6],[8.6,8.6,6.4,h,0,-1.2,-11.6],[9,9,1.2,u,0,-1.2,-9.4],[6.4,6.4,3,m,.4,-1.2,-15.6]]),Pi(t,c,2.8,x,2.2,-1.2,-17,1);let g=[1,-1].map(y=>{let b=s(c,1,-1.2+y*3.6,-16);return i(b,[[3.6,2.8,5,f,0,y*1.4,-2],[3.2,2.6,5,h,.4,y*2.6,-6.4],[2.8,2.4,4,h,.8,y*1.4,-10],[2.2,2,3,14210250,1,y*-.6,-12.4]]),b});g.push((y=>(i(y,[[3,3,5,f,1.6,0,-2],[2.6,2.8,4,h,2.6,0,-6],[2.2,2,3,14210250,1.6,0,-9]]),y))(s(c,3.6,-1.2,-16))),l.push((y,b)=>{let w=y.anim==="attack"?.5-Math.sin(Math.min(1,y.q||0)*Math.PI)*.75:Math.sin(b*1.6)*.12+.1;g[0].rotation.x=w,g[1].rotation.x=-w,g[2].rotation.y=-w}),xn(t,(y,b)=>i(y,[[9,8,5.4,h,0,0,-2],[6,5.4,2.4,m,0,0,-5.6],[2,2,5,12104874,-3.6,0,-6],[10,8.4,5.6,h,0,0,-8.8],[10.4,3.4,2.4,u,0,b*2,-8],[10.2,1,5.6,f,0,0,-8.8],[12.4,9.6,3,f,1.4,0,-11.8],[3,9.8,1.6,h,6.6,0,-11.6]])),t.stance([.2,-.18],[-.22,-.4])},"Chrono Thief"(n,t){n.tone=[.85,.82];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=3290174,u=2237484,m=4737880,x=16765024,M=16051416;t.eyes(3852378,7401632),ei(t,f),i(r,[[1,1.2,13,u,5.1,0,21],[2,15,3.4,u,3.4,0,29]]);for(let v=0;v<7;v++)e(r,1.4,2.6,2.8,6965806,5.4,-5.4+v*1.8,27.4-v*1.9,0,.78),v<4&&e(r,1.4,2.6,2.8,6965806,5.4,5.4-v*1.8,27.4-v*1.9,0,-.78);i(r,[[1.8,3.6,3.6,14263872,6.1,.2,21.4],[1.9,1.8,1.8,u,6.3,.2,21.4],[1.8,2.6,2.6,14263872,6,5,26.6]]),Un(t,6965806,14.4,{buckle:14263872}),i(r,[[3,3.6,4,6965806,5,-5,13],[3.2,3.8,1.2,9069632,5,-5,14.8],[3,3.6,4,6965806,-1,7.6,12.6],[2,2.6,2.6,14263872,6,5,12.4],[1.4,1.4,1.4,M,7.2,5,12.4]]),xn(t,v=>i(v,[[6,5.4,6,2763830,0,0,-3.4],[6.2,5.6,1,4862494,0,0,-4]])),al(t,6965806,4862494,{h:5.6}),Qe(t,(v,S)=>{t.arm(v,f,6965806),i(v,[[5.6,5.6,2.6,m,0,0,-1.4]])}),i(o,[[6.6,6.6,6.4,14263872,0,0,-9.4],[7,7,1.2,11041320,0,0,-6.6],[7,7,1.2,11041320,0,0,-12],[1.2,3.4,3.4,7329535,3.6,0,-9.4,1],[1.4,1.2,1.2,15794175,3.8,.7,-8.6,1],[5.2,5.2,3.4,14263872,.2,0,-13.8],[3.4,1.6,3.4,15779944,0,3.8,-9.4],[2,2,2,11041320,-3.6,0,-9.4]]),i(c,[[5.4,5.4,4,4862494,0,0,-10],[5.7,5.7,1,14263872,0,0,-8.2]]);for(let v of[1,-1])i(a,[[2,5.8,5.8,9071156,9.6,v*4.4,7],[1.4,4,4,3124842,10.6,v*4.4,7,1],[1,1.6,1.6,13696992,11.1,v*4.4+.8,8,1],[14,1.2,2,4862494,2,v*10.2,7]]);i(a,[[1.4,20.4,6,2369070,9.7,0,1.6]]);let g=s(r,-9.4,11.4,33,0,0,0);ol(t,g,8.6,3,11041320,0,0,0),ol(t,g,7.6,3.6,14263872,0,0,0),ol(t,g,6,4.2,M,0,0,0);for(let v=0;v<12;v++){let S=v*Math.PI/6;e(g,4.6,v%3?.7:1.1,v%3?.7:1.4,3812380,0,Math.sin(S)*4.9,Math.cos(S)*4.9)}i(g,[[2,3,2.4,14263872,0,0,9.8],[1.4,4.4,1.2,14263872,0,0,11.4],[6,3,3,4862494,3,-4,-6]]);let y=[[1.2,3.2],[.8,4.6]].map(([v,S],p)=>{let d=s(g,0,0,0);return i(d,[[4.9+p*.3,v,S,2102284,0,0,S/2]]),d});i(g,[[5.6,1.4,1.4,11041320,0,0,0]]),t.stance([.15,-.3],[-.35,-1.15]);let b=t.grip(c,{strike:"keep",up:1,x:2,z:-15}),w=s(b,0,0,0);i(w,[[8.6,8.6,1.6,14263872,0,0,-7.4],[7,7,1,11041320,0,0,-6.2],[8.6,8.6,1.6,14263872,0,0,7.4],[7,7,1,11041320,0,0,6.2],[5.6,5.6,2.2,14218495,0,0,4.6],[4,4,1.8,14218495,0,0,2.6],[2,2,1.6,x,0,0,0,1],[4,4,1.8,x,0,0,-2.6,1],[5.6,5.6,2.2,x,0,0,-4.6,1],[3,3,1.4,16774336,0,0,2,1]]);for(let[v,S]of[[1,1],[1,-1],[-1,1],[-1,-1]])e(w,1,1,13,13146680,v*3.5,S*3.5,0);t.motes(b,12,(v,S,p)=>{let d=S*1.5+v*.524,_=t.fr(S*.4+v/12);p.x=Math.cos(d)*7.4,p.y=Math.sin(d)*7.4,p.z=2+_*22,p.s=1.5*(1-_)+.3,p.c=v%3?x:16774336}),h.push((v,S)=>{y[0].rotation.x=-S*.35,y[1].rotation.x=-S*2.1;let p=t.fr(S/6),d=p>.86?(p-.86)/.14:0;w.position.set(1+n.burst*9,0,12.6+Math.sin(S*2)*1+n.gather*3),w.scale.setScalar(1+n.gather*.2+n.burst*.3);let _=v.act==="hit"?Math.min(1,(v.u||0)/.6):d;w.rotation.set(0,_*_*(3-2*_)*Math.PI,S*.5+n.gather*2)})},"Swarm Queen"(n,t){n.tone=[.62,.6];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=9067572,u=5912604,m=15253546,x=13145660,M=4876836,g=11591744;t.eyes(7331936,9105520),n.clear(o,c,n.legL,n.legR),n.veilO=.72,i(r,[[9,11.4,9,f,0,0,23.6],[10.4,14,4.6,x,0,0,27.6],[11,12,2,14725216,0,0,29.8],[1.4,7,5,x,4.8,0,24],[1.2,4.4,1.2,m,5,0,20.6],[1.2,4,1.2,u,5,0,19.2],[5.6,6.4,5,u,0,0,17.4],[8.6,10,4,f,0,0,14]]);for(let _=0;_<6;_++)e(r,2,2,2.4,_%2?x:14725216,5.4,-6+_*2.4,25.6);let y=s(r,-3,2,14,0,.62,-.2);[[8,8.6,3.2,m],[10.4,11,3.2,M],[12,12.6,3.4,m],[12,12.4,3.4,M],[10.4,10.6,3.2,m],[7.6,7.6,3,M],[4.4,4.4,3,m],[1.6,1.6,4,2759696]].forEach(([_,A,E,T],C)=>{e(y,_,A,E+.3,T,-C*.5,0,-1.6-C*3.1),C>0&&C<6&&e(y,_+.4,A*.4,1,C%2?g:16773280,-C*.5,0,-1-C*3.1)}),h.push((_,A)=>{y.rotation.y=.62+Math.sin(A*2.2)*.07+n.flow*.2,y.rotation.z=-.2+Math.sin(A*1.3)*.08});let b=[];for(let _ of[1,-1]){let A=s(r,-5.4,_*3.4,28),E=s(r,-5.4,_*3.4,22);[[1,4],[4,5.6],[8,7.4],[12,8.6],[16,9],[20,8.4],[24,6.6],[27,4]].forEach(([C,D])=>t.veil(A,.8,4.2,D,14208188,0,_*C,D*.18)),i(A,[[1.2,28,1.1,9073760,0,_*14,4.8],[1.2,20,.8,11049088,0,_*11,1]]);for(let C=0;C<5;C++)e(A,1.2,.7,5,11049088,0,_*(5+C*4.6),1.6,0,_*.4);[[1,3],[4,4.6],[8,6],[12,6.4],[15.4,4.6]].forEach(([C,D])=>t.veil(E,.8,4.2,D,14734532,0,_*C,0)),i(E,[[1.2,17,1,9073760,0,_*8.6,2.6],[1.2,12,.7,11049088,0,_*7,-.4]]),b.push({w:A,u:E,s:_})}h.push((_,A)=>b.forEach(E=>{let T=Math.sin(A*34),C=.55+n.flow*.3;E.w.rotation.set(E.s*(.34+T*.24*C),0,E.s*(-.34+T*.3*C)),E.u.rotation.set(E.s*(-.24-T*.2*C),0,E.s*(-.3-T*.26*C))}));let w=(_,A,E)=>i(_,[[3.2,3.2,6,A,0,0,-2.6],[4,4,2,u,0,0,-6],[2.6,2.6,6.4,A,.5,0,-9.4],[3.4,2.8,2,u,.8,0,-12.8],[1,1,2.6,2759696,1.8,.9,-14.6],[1,1,2.6,2759696,1.8,-.9,-14.6]]);Qe(t,_=>w(_,f));let v=[1,-1].map(_=>{let A=s(r,1.4,_*6,21.4);return w(A,8015402),A.scale.setScalar(.86),{q:A,s:_}});h.push((_,A)=>v.forEach(E=>{let T=E.s>0?n.armL:n.armR;E.q.rotation.set(E.s*(.75+Math.sin(A*1.9)*.05),T.rotation.y*.55-.35,0)})),xn(t,_=>i(_,[[4.4,4.2,5.4,f,0,0,-2],[5,4.6,1.6,m,0,0,-4.8],[3,3,5,u,-1,0,-7.6],[3.4,3.2,1.4,f,-1.2,0,-10],[6.4,3.4,2,u,.8,0,-12],[2,1,1,2759696,4.6,1,-12.4],[2,1,1,2759696,4.6,-1,-12.4]]));let S=s(a,-.6,0,17.4);i(S,[[12,12.6,2.4,m,0,0,0],[12.4,13,.8,16773280,0,0,-.8],[1.2,2,2,13641784,6.4,0,.4,1]]);for(let[_,A]of[[6,0],[5.4,5],[5.4,-5],[0,6],[0,-6],[-5.4,5],[-5.4,-5],[-6,0]])i(S,[[1.9,1.9,_===6?5:3.6,m,_,A,_===6?3.4:2.8],[1.2,1.2,1.2,16774320,_,A,_===6?6.4:5]]);let p=[1,-1].map(_=>{let A=s(a,6.4,_*4,16);for(let E=0;E<6;E++)e(A,1.6-E*.1,1.6-E*.1,3.4,u,0,0,1.5),A=s(A,0,0,2.9,_*(E<2?-.22:.34),E<3?.1:.3,0);return i(A,[[2.2,2.2,2.2,3810320,0,0,.6]]),A});for(let _ of[1,-1])i(a,[[2.4,6,8,2775588,9.4,_*5,8.2],[1.8,4.6,6.4,7331936,10.6,_*5,8.6,1],[1,1.8,2,15794160,11.6,_*5+1,10.6,1],[3.4,2.2,4,u,10.6,_*2.2,.4],[2,1.4,2.4,3810320,11.6,_*1.4,-2]]);let d=[];for(let _=0;_<7;_++){let A=s(l,0,0,0),E=s(A,0,0,1.6);i(A,[[4.4,2.8,2.8,m,0,0,0],[1.1,3,3,2761752,.4,0,0],[1.1,3,3,2761752,-1.4,0,0],[1.4,2.2,2.2,2761752,2.6,0,0],[1,.7,.7,2761752,-2.8,0,0]]),i(E,[[1.8,6.4,.5,15267071,0,0,.4]]),d.push({q:A,w:E,i:_})}h.push((_,A)=>d.forEach(E=>{let T=E.i*.9+A*(.7+E.i%3*.14),C=20+E.i%3*5,D=n.burst,R=1-n.gather*.35*(1-D)-D*.6;E.q.position.set(Math.cos(T)*C*.75*R+D*(26+E.i*5),Math.sin(T)*C*R,12+E.i*6.4+Math.sin(A*3+E.i*2)*2.4+(24-E.i*5)*.6*D),E.q.rotation.z=(T+Math.PI/2)*(1-D),E.w.rotation.x=Math.sin(A*50+E.i)*.5})),t.stance([.5,-.55],[-.5,-.55])},"Ice Archmage"(n,t){n.tone=[.96,.92];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=10931690,u=7315402,m=13953786,x=4881588,M=3826842,g=16055039,y=9099519,b=14214384;t.eyes(5818623,11069695),ei(t,f),i(r,[[1.2,6,14,x,5,0,20.6],[1.4,1,14,M,5.2,0,20.6],[1.6,1.8,14,g,5.4,3.6,21],[1.6,1.8,14,g,5.4,-3.6,21]]),ws(t,m,g,{w:21,q:13.2}),Un(t,8034488,15,{buckle:g}),t.robe({c:f,d:u,e:m,z:14.6,len:13.4,a:[11.6,15],b:[16.4,21.6],n:3,f:x,fw:6,fe:g,hem:g}),i(r,[[1.6,1,10,y,7.6,1.6,8.4],[1.6,1,10,y,7.6,-1.6,8.4]]),xn(t,d=>i(d,[[8.4,6.2,3,M,1,0,-11.6]])),t.hood(f,g,{d:u});for(let d of[1,-1])i(a,[[2,5.4,1.6,g,9.8,d*4.6,10,0,d*.12]]);let w=s(a,9.6,0,3.4,0,.34,0);i(w,[[2.6,13,4,g,0,0,0],[2.8,11.4,4.4,15003898,.2,0,-3.6],[2.8,9.4,4.4,g,.2,0,-7.2]]);let v=s(w,.2,0,-9);i(v,[[2.6,7,4,15003898,0,0,-1.6],[2.4,4.6,4,g,0,0,-5],[2,2.4,3,15003898,0,0,-7.8]]),i(w,[[1,1.2,9,12901614,1.6,2.6,-4],[1,1.2,9,12901614,1.6,-2.6,-4],[1.6,6.4,1.8,g,1.6,3.4,2.4,0,-.3],[1.6,6.4,1.8,g,1.6,-3.4,2.4,0,.3]]),h.push((d,_)=>{w.rotation.y=.34+Math.sin(_*1.8)*.03+n.flow*.12,v.rotation.y=Math.sin(_*1.8-.8)*.07+n.flow*.16}),Qe(t,d=>{t.arm(d,f,b),t.sleeve(d,f,{w:8.6,e:g,in:M})}),t.stance([.55,-1],[-.35,-.72]);let S=t.grip(c,{up:1,calm:1,carry:[.05,.05,0]});i(S,[[1.8,1.8,34,13163754,0,0,2],[2.2,2.2,4,10139856,.5,0,-6],[2.2,2.2,4,15003898,-.4,.3,6],[2.6,2.6,3,10139856,0,0,17.6],[1.6,1.6,7,13163754,0,2.6,21,0,-.5],[1.6,1.6,7,13163754,0,-2.6,21,0,.5],[1.4,1.4,6,13163754,0,4,26,0,.1],[1.4,1.4,6,13163754,0,-4,26,0,-.1]]),qa(t,S,4.6,13,8045808,12119295,0,0,28,1),qa(t,S,2.6,7,8045808,12119295,0,4.6,31,1),qa(t,S,2.6,7,8045808,12119295,0,-4.6,31,1),t.motes(S,9,(d,_,A)=>{let E=t.fr(_*.5+d/9),T=d*2.4+_;A.x=Math.cos(T)*(3+E*5),A.y=Math.sin(T)*(3+E*5),A.z=34-E*16,A.s=1.3*(1-E)+.3,A.c=d%2?16777215:y});let p=[[2,23,44,1],[6,20,31,.8],[-4,28,30,1.05],[1,-24,42,.7],[5,25,16,.6],[-8,12,56,.7]].map(([d,_,A,E],T)=>{let C=s(l,d,_,A);return qa(t,C,4*E,12*E,7915764,12644607,0,0,0,1),{q:C,x:d,y:_,z:A,i:T}});h.push((d,_)=>p.forEach(A=>{let E=n.burst,T=Math.max(n.gather,E);A.q.position.set(A.x+T*6+E*(22+A.i*5),A.y*(1-.35*T),A.z+Math.sin(_*1.5+A.i*1.3)*1.8+(36-A.z)*T*.35),A.q.rotation.set(Math.sin(A.i)*.35*(1-T),T*1.5,(_*.7+A.i)*(1-T))})),t.motes(a,10,(d,_,A)=>{let E=t.fr(_*.45+d/10*.4),T=t.fr(_*.45)<.75;A.x=12+E*13,A.y=Math.sin(d*2.4)*(1+E*4),A.z=3.4-E*2+Math.cos(d*3)*(1+E*2),A.s=T?1.6*(1-E)+.2:0,A.c=d%2?15399167:12117247})},"Deep Siren"(n,t){n.tone=[.8,.78];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=4437146,u=8839360,m=2913416,x=3951744,M=6584496,g=13920432,y=10110088;t.eyes(7331968,10551216),n.clear(o,c,n.legL,n.legR),i(r,[[8,11,10,f,0,0,23],[7.2,9.4,4,f,0,0,17],[1.8,4.6,4,g,4.2,2.8,24.2],[1.8,4.6,4,g,4.2,-2.8,24.2],[1.6,11.2,1.2,y,4,0,25.6],[1.4,5,7,u,3.8,0,18.6]]);for(let A=0;A<3;A++)for(let E of[1,-1])e(r,1,2.4,.8,m,3.2,E*4.6,21-A*1.8);i(r,[[1.4,1.4,1.4,16773280,4.6,0,28.4,1],[1,8,.8,15255664,4.3,0,28.8]]);let b=[];[[0,0,13,10.6,13],[.8,.2,10,11,13.4],[1.4,1.2,7,11,13],[1.2,3.2,4.6,10.6,12],[.2,6.4,3.4,9.8,11],[-1.4,10,3,9,10],[-3.4,13.6,3,8,9],[-5.8,16.8,3.4,7,8],[-8,19.4,4.8,6,6.8],[-9.6,21.2,7.2,5,5.6],[-10.2,22.2,10.4,4,4.4],[-10.2,22.6,13.6,3.2,3.4]].forEach(([A,E,T,C,D],R)=>{let N=s(r,A,E,T),O=R<3?f:R<6?3710100:R<9?m:x;if(e(N,C,D,R<4?4.2:Math.max(4,C*.72),O,0,0,0),e(N,C*.8,D*.8,R<4?4.6:Math.max(4.4,C*.9),O,0,0,0),R<9)for(let z=0;z<4;z++)e(N,1,1.9,1.2,R%2?u:R<5?6605996:5810356,C/2+.15,-D*.38+z*D*.25+R%2*.8,R<4?.6:.4);if(R===0||R===1)for(let z of[1,-1])i(N,[[6,1.2,4,g,-1,z*(D/2+.6),-.4,0,z*-.5],[3.4,1,3,y,-4,z*(D/2+1.4),-1.6,0,z*-.6]]);(R===5||R===8)&&i(N,[[4,1.2,5,g,0,0,C*.5+1.6]]),b.push({q:N,x:A,y:E,z:T})});let v=s(b[11].q,0,0,1.6);for(let A of[1,-1])[[2,6,x],[4.8,8,M],[7.8,9,x],[10.6,7.4,M],[13,4.6,g]].forEach(([E,T,C],D)=>e(v,1.3,2.9,T,C,-D*.2,A*E,T*.36+D*1));i(v,[[1.6,2,5,M,0,0,1]]),h.push((A,E)=>{let T=1+n.flow*2.2,C=1.6+n.flow*5;b.forEach((D,R)=>{let N=Math.max(0,R-2)/9;D.q.position.set(D.x-n.flow*N*9+Math.sin(E*C-R*.5)*N*1.2*T,D.y*(1-n.flow*.45)+Math.sin(E*C*.9-R*.55)*N*2.2*T,D.z+Math.max(0,Math.sin(E*C-R*.6))*N*1.2)}),v.rotation.set(Math.sin(E*C-5)*.3,Math.sin(E*C*.8)*.2-.2,.3)}),Qe(t,(A,E)=>{i(A,[[4,4,12.4,f,0,0,-6],[3.8,3.8,3.4,u,0,0,-13.6],[1.4,1.4,2.2,u,2,0,-13],[6,1.1,7,g,-3.6,E*1,-8.6,0,0,.3],[3.4,1,5,y,-6,E*1,-7],[4.3,4.3,1.2,15255664,0,0,-3.4]])});for(let[A,E,T]of[[7,6,g],[3.6,10,y],[0,13,g],[-3.6,11,y],[-7,8,g],[-9.6,5,y]])e(a,3.4,1.8,E,T,A-E*.14,0,16+E/2,0,0,-.12);i(a,[[18,20.4,2.4,3843212,-.4,0,17]]);let S=[1,-1].map(A=>{let E=s(a,-1,A*10,8);[[0,9,g],[2.2,8,M],[4.4,7.4,g],[6.6,5,y]].forEach(([T,C,D],R)=>e(E,1.3,2.5,C,D,-R*.9,A*(1+T),R*1.1));for(let T=0;T<3;T++)e(E,1.6,8,.8,x,-.8,A*4.4,-3+T*3.4,0,A*(.1+T*.16));return{q:E,s:A}});h.push((A,E)=>S.forEach(T=>{T.q.rotation.z=T.s*(-.3+Math.sin(E*2.4)*.12)})),i(a,[[1.6,8,1.4,1854024,9.6,0,2.2],[1.8,1.1,1.8,16777215,9.9,2.4,1.6],[1.8,1.1,1.8,16777215,9.9,-2.4,1.6],[1.8,1.1,1.4,16777215,9.9,0,2.8]]),t.stance([.32,-.35],[-.36,-.78]);let p=t.grip(c,{up:1,late:.2,carry:[.07,.04,0],reach:38}),d=10137800,_=13952244;i(p,[[1.7,1.7,44,8163498,0,0,1],[2.1,2.1,2,d,0,0,-6],[2.1,2.1,2,d,0,0,8],[2.4,2.4,3,d,0,0,21],[2,13.4,1.9,d,0,0,23.4],[1.8,1.8,12,d,0,0,29],[1.8,1.8,9,d,0,5.8,28],[1.8,1.8,9,d,0,-5.8,28],[1.3,3.4,1.8,_,0,0,35],[1.2,1.6,2.6,_,0,0,37],[1.3,3,1.8,_,0,5.8,32.6],[1.2,1.4,2.4,_,0,5.8,34.6],[1.3,3,1.8,_,0,-5.8,32.6],[1.2,1.4,2.4,_,0,-5.8,34.6],[2.4,2.4,2,7332032,0,0,26,1]]),t.motes(l,12,(A,E,T)=>{let C=t.fr(E*.35+A/12),D=A*2.4+E*.9;T.x=Math.cos(D)*(14+A%3*4),T.y=Math.sin(D)*(16+A%4*3),T.z=4+C*40,T.s=1.7*(1-C*.6),T.c=A%3?10154216:14745594})},"Ash Shaman"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=11035966,u=9063982,m=3947072,x=5657436,M=14998724,g=11545632,y=6048314;t.eyes(16724e3,14688288),i(r,[[9.6,13.4,15,f,0,0,21],[1.2,5.4,3.8,12088392,4.6,3.2,25],[1.2,5.4,3.8,12088392,4.6,-3.2,25],[1.2,11.6,.8,u,4.7,0,22.8],[1.3,.8,10,u,4.7,0,20],[1.2,10,.8,u,4.7,0,19.6],[1.5,1,5,g,4.8,4.6,21,0,.5],[1.5,1,5,g,4.8,-4.6,21,0,-.5]]);for(let d=-2;d<=2;d++)i(r,[[1.2,1.1,2.8-Math.abs(d)*.3,M,5.9,d*2,27.4+Math.abs(d)*.5]]);i(r,[[1.3,10.6,.9,4862494,5.6,0,28.9]]);for(let d=0;d<2;d++)for(let _=0;_<18;_++){let A=_*Math.PI/9+d*.17,E=4+t.rnd(_*3+d)*2.6;e(r,3.4,3.4,E,(_+d)%3?m:x,Math.cos(A)*(6.4+d*1.6),Math.sin(A)*(9.4+d*1.4),28.4-d*2.2,0,-Math.sin(A)*.3,Math.cos(A)*.3)}i(r,[[11,17,3,m,0,0,29]]),Un(t,4862494,14.6,{w:14.8,d:11}),t.skull(r,6.8,0,14.2,1.2);for(let d of[1,-1])for(let _=0;_<3;_++)e(r,1.2,1.2,3.4-_*.5,M,5.8-_*.4,d*(4+_*1.5),12.2);let b=s(r,6,0,13);i(b,[[1.1,5.4,5,g,0,0,-2.6],[1.1,1.6,4.6,g,0,1.8,-6.6],[1.1,1.4,6,9052184,0,0,-7],[1.1,1.6,3.4,g,0,-1.8,-6.4]]);let w=s(r,-6,0,13);i(w,[[1.2,9,6,y,0,0,-3],[1.2,2.6,4,g,0,2,-7],[1.2,3,5,y,0,-2,-7.4]]),h.push((d,_)=>{let A=Math.abs(n.legL.rotation.y);b.rotation.y=-A*.7+Math.sin(_*2)*.03,w.rotation.y=A*.6+n.flow*.2});for(let d of[1,-1]){let _=s(r,0,d*5.6,13);for(let A=0;A<4;A++)e(_,2.5,2.4,6+t.rnd(A+d)*3.4,A%2?y:7232070,-4+A*2.6,d*1,-3.6);h.push(()=>{_.rotation.y=(d>0?n.legL:n.legR).rotation.y*.4})}xn(t,d=>i(d,[[6,5.4,5,y,0,0,-2.6],[5.4,5,4.4,f,0,0,-7.4],[5.8,5.4,1.2,4862494,0,0,-9.6],[8,6,2.8,u,1,0,-11.8],[2,1.2,1.4,f,5,1.8,-12.2],[2,1.2,1.4,f,5,-1.8,-12.2],[2,1.2,1.4,f,5.2,0,-12.2]])),Qe(t,(d,_)=>{t.arm(d,f,u),i(d,[[5.2,5.2,3.4,m,0,0,-9.4],[5,5,1,4862494,0,0,-4.4],[5,1.2,1,g,0,0,-6.4]])});for(let d=0;d<4;d++){for(let _ of[1,-1])for(let A=0;A<4;A++)e(a,3.8,2.4,5+t.rnd(A*7+d*3+_)*3,(A+d)%3?m:x,-8.6+A*3.7,_*(10.5+t.rnd(A+d)*.8),15.4-d*4.4,0,_*.16);for(let _=0;_<6;_++)e(a,2.4,3.9,5+t.rnd(_*5+d)*3,(_+d)%3?m:x,-10.2-t.rnd(_*2+d)*.8,-9.4+_*3.8,15.4-d*4.4,0,0,.16)}for(let d=0;d<5;d++)e(a,17,3.8,2,d%2?m:x,-1.6,-8+d*4,18.2+t.rnd(d)*.8);for(let d of[1,-1]){let _=s(a,-1,d*9.4,13.4,d*-1.15,0,0);for(let A=0;A<7;A++){let E=4.6-A*.54;e(_,E,E,3.6,A<3?3812906:A<5?6048834:9074794,0,0,1.5),A<5&&e(_,E+.4,E+.4,.6,2366490,0,0,2.8),_=s(_,0,0,3,d*(A<2?.16:.36),-.03,0)}}i(a,[[2,15,2.4,M,9.6,0,13.4],[2.4,4,4,M,10,0,3.4],[2.6,1.6,1.6,2761760,10.2,0,4.4]]);for(let d of[1,-1])i(a,[[1.2,4.4,4.2,1840146,10,d*4.6,7],[1.2,2,2,16724e3,10.4,d*4.4,7,1],[1.4,1.2,5,g,10.2,d*1.6,13]]);for(let d=-2;d<=2;d++)e(a,1.6,1.3,2.4,M,10.2,d*1.9,.2);t.stance([.25,-.12],[-.38,-.72]);let v=t.grip(c,{up:1,calm:1,carry:[.06,.04,0]}),S=6966324,p=4994596;i(v,[[1.9,1.9,30,S,0,0,0],[2.3,2.3,5,p,.5,0,-6],[2.3,2.3,4,8544318,-.4,.3,6],[2.8,2.8,3,p,0,0,15],[1.8,1.8,8,S,0,3,18.6,0,-.5],[1.8,1.8,8,S,0,-3,18.6,0,.5],[1.6,1.6,7,p,0,4.4,24.6,0,.35],[1.6,1.6,7,p,0,-4.4,24.6,0,-.35],[1.6,1.6,6,S,2.6,0,19,0,0,.5],[1.4,2.6,1,g,1.6,0,12.6],[1,1,4,M,1.6,1.4,10.6],[1,1,3.4,M,1.6,-1.4,10.8]]),Pi(t,v,2.6,16756800,0,0,23,1),t.flame(v,0,0,22,{n:20,r:4.2,h:16,s:4}),t.motes(l,18,(d,_,A)=>{let E=t.fr(_*.45+d/18+t.rnd(d)*.3),T=d*2.4+_*.3;A.x=Math.cos(T)*(8+d%4*4)+Math.sin(_+d)*2*E,A.y=Math.sin(T)*(10+d%5*3.6),A.z=2+E*56,A.s=d%4===3?3*(1-E)+.6:1.5*(1-E)+.3,A.c=d%4===3?4867144:E<.4?16760912:16738848})},"Soul Forger"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,live:l}=t,h=4211276,f=5658980,u=2632242,m=16751146,x=16766072,M=11037236;t.eyes(16769162,16760928);for(let[b,w]of[[o,11],[c,-11]])b.position.y=w;i(r,[[11,15.6,15,h,0,0,21],[2,14,8,f,5.4,0,24.4]]),t.pix(r,["AAAAAAAAAA ","AAAAAAAAAAA"," AAAAAAA   ","   AAAA    ","   AAAA    ","  AAAAAA   "," AAAAAAAA  "],{A:[m,1]},{x:6.5,y:0,z:23.8,k:1,d:.9}),t.pix(r,[" YYYYYY "],{Y:[x,1]},{x:7,y:.4,z:26.8,k:1,d:.6}),i(r,[[1.8,10,2.2,f,5,0,18.6],[1.9,6,.8,m,5.3,0,18.6,1],[1.8,9,2.2,u,5,0,16.2],[1.8,14,10,f,-5.6,0,23.6]]),t.pix(r,["O   O","OO OO"," OOO ","  O  ","  O  "," OOO "],{O:[m,1]},{x:-6.8,z:24,k:1.3,d:.7}),Un(t,u,14,{w:16.4,d:11.6,buckle:M}),i(r,[[1.2,2,1.6,x,6.7,0,14,1]]);let g=s(r,6.6,0,13);i(g,[[1.4,9,6,4862494,0,0,-3],[1.4,8,3,4862494,0,0,-7],[1.5,9.2,1,M,0,0,-.6]]),t.pix(g,["O O O","OOOOO"],{O:[m,1]},{x:.9,z:-4.6,k:1,d:.5}),l.push(()=>{g.rotation.y=-Math.abs(n.legL.rotation.y)*.65}),xn(t,b=>i(b,[[7.2,6.6,5,h,.2,0,-3],[8.4,5.6,3.8,f,.8,0,-6.2],[.8,2.4,2.4,m,5.2,0,-6.2,1],[7.2,6.6,4,h,.2,0,-9.2],[7.6,6.9,.7,m,.2,0,-8,1],[9.6,7.4,3,f,1.2,0,-11.6],[9.8,7.6,.8,u,1.2,0,-12.8]])),Qe(t,(b,w)=>{t.arm(b,u,f,{w:5.4}),i(b,[[12,11,5,f,0,w*1.8,.4],[10.4,9.6,2.6,h,0,w*2,3.8],[7,6.4,1.4,f,0,w*2.2,5.6],[12.4,11.4,1,m,0,w*1.8,-2.4,1],[7,7,6,h,0,0,-9.4],[7.4,7.4,.9,m,0,0,-6.8,1],[7.4,7.4,.9,M,0,0,-12],[5.6,5.6,3.6,f,0,0,-14]]),t.pix(b,["O O","OOO"," O ","O O"],{O:[x,1]},{x:6.2,y:w*1.8,z:1.4,k:1,d:.6}),t.pix(b,["OO","O ","OO"],{O:[m,1]},{x:3.7,y:0,z:-9.4,k:1,d:.5})}),i(a,[[2,1.6,8,14193210,10.2,0,15.4],[19,2.2,2.6,14193210,-.4,0,19.6]]),t.stance([.2,-.55],[-.28,-.8]);let y=t.grip(c,{up:1,carry:[.16,-.12,0],reach:34});i(y,[[2.3,2.3,36,5001050,0,0,2],[3,3,2.4,M,0,0,-16],[2.8,2.8,1.4,M,0,0,-4],[2.8,2.8,1.4,M,0,0,4],[3.4,3.4,3,u,0,0,18],[11.4,17,10.4,h,0,0,25],[11.8,2.4,10.8,f,0,6.4,25],[11.8,2.4,10.8,f,0,-6.4,25],[12,5,5,m,0,0,25,1],[12.3,2.4,2.4,x,0,0,25,1],[9.4,1,8.4,m,0,8.7,25,1],[9.4,1,8.4,m,0,-8.7,25,1],[7,1.2,6,x,0,8.8,25,1],[7,1.2,6,x,0,-8.8,25,1],[7,7,1.4,M,0,0,30.6]]),t.motes(y,14,(b,w,v)=>{let S=t.fr(w*1.1+b/14+t.rnd(b)*.2),p=b%2?1:-1;v.x=Math.sin(b*2.4)*4,v.y=p*(8.6+S*3),v.z=26+S*13,v.s=(b%3?1.3:2.2)*(1-S)+.2,v.c=S<.35?16773296:S<.7?m:14176284})},"Mirror Jester"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=3421247,u=2368558,m=12595328,x=9314400,M=15777840,g=15789284;t.eyes(14688304,16732256);for(let p of[1,-1]){let d=p>0?f:m,_=p>0?u:x;i(r,[[10,6.75,16,d,0,p*3.4,21],[1.2,1.8,1.8,p>0?m:f,5.1,p*3.6,24.6,0,.78],[1.2,1.8,1.8,p>0?m:f,5.1,p*3.6,19.4,0,.78],[10.2,1,16,_,0,p*6.5,21]])}for(let p=0;p<3;p++)e(r,1.2,1.5,1.5,M,5.6,0,25-p*3.6);Un(t,u,14.4,{buckle:M});for(let p=0;p<14;p++){let d=p*Math.PI/7,_=Math.cos(d)*7.4,A=Math.sin(d)*10.4,E=p%2?m:f;e(r,3.6,4,3.6,E,_,A,27.6),e(r,2,2,2.2,E,_*1.12,A*1.1,25),p%2===0&&e(r,1.4,1.4,1.4,M,_*1.18,A*1.14,23.4)}i(r,[[10,14,2.6,x,0,0,29.6]]);let y=[];for(let p=0;p<10;p++){let d=p*Math.PI/5+.31,_=s(r,Math.cos(d)*4.6,Math.sin(d)*6.4,13.6),A=p%2?f:m;i(_,[[3.2,3.6,3,A,0,0,-1.4],[2,2.2,2.4,A,0,0,-4],[1.2,1.2,1.2,M,0,0,-5.6]]),y.push({q:_,a:d})}h.push((p,d)=>y.forEach((_,A)=>{let E=n.flow*.3+.16+Math.sin(d*3+A)*.04;_.q.rotation.set(Math.sin(_.a)*E,-Math.cos(_.a)*E,0)})),n.clear(n.legL,n.legR),xn(t,(p,d)=>{let _=d>0?f:m;i(p,[[5.6,5.2,11,_,0,0,-5.5],[1,2,2,d>0?m:f,2.6,0,-4,0,.78],[8,5.8,2.8,d>0?m:f,1.2,0,-11.8],[3,3.6,2.6,d>0?m:f,5.6,0,-10.6],[2,2.4,2.4,d>0?m:f,7,0,-8.8],[1.8,1.8,1.8,M,7.4,0,-7]])}),Qe(t,(p,d)=>{let _=d>0?f:m;t.arm(p,_,g),i(p,[[6,6,2.6,d>0?m:f,0,0,-1],[5.4,5.4,1.6,d>0?m:f,0,0,-9.8],[4.8,4.8,1,M,0,0,-11.2]])}),i(a,[[21,10.8,4.6,f,-.2,5.3,16.6],[21,10.8,4.6,m,-.2,-5.3,16.6],[16,8.6,3,f,-.4,4.2,20],[16,8.6,3,m,-.4,-4.2,20],[1.6,20,1.6,M,10,0,14.2],[5,21.4,12,u,-8.6,0,8]]);for(let p of[1,-1])i(a,[[10,1.4,10,p>0?f:m,-3.6,p*10.2,9]]);let b=[1,-1].map(p=>{let d=p>0?f:m,_=p>0?4868696:14702752,A=[],E=s(a,-.6,p*5.4,20.4,p*-.5,0,0);for(let T=0;T<7;T++){let C=9.4-T*1.05;e(E,C,C,4,T%2?_:d,0,0,1.4),A.push({q:E,r:p*(T?-.28-T*.035:-.5)}),E=s(E,0,0,3.2)}return Pi(t,E,2.3,M,0,0,1.4),i(E,[[4.8,1,.8,9071128,0,0,.8]]),{s:p,ch:A}});i(a,[[3,3,3,M,10.6,0,17.4]]),h.push((p,d)=>b.forEach(_=>_.ch.forEach((A,E)=>{A.q.rotation.x=A.r+Math.sin(d*(2.2+n.flow*7)-E*.55+_.s)*(.03+n.flow*.09),A.q.rotation.y=-n.flow*.07*E+Math.sin(d*1.7-E*.4)*.02})));let w=(p,d)=>{let _=[" W     ","WWW    ","WLWW   ","WLLWW  ","WWLLWW "," WWLLWW"," WWWLLW","  WWWWW","   WWW ","    W  "];t.pix(p,_,{W:11061468,L:[16055551,1]},{k:d,d:.9})},v=[[4,26,40,1.25],[2,-26,41,1.3],[7,23,12,.9],[7,-23,12,.8],[-6,14,55,.7],[-2,-30,24,.6]].map(([p,d,_,A],E)=>{let T=s(l,p,d,_);return w(T,A),{q:T,x:p,y:d,z:_,i:E}});h.push((p,d)=>v.forEach(_=>{let A=n.burst,E=A*2.4,T=Math.cos(E),C=Math.sin(E),D=1-n.gather*.3*(1-A)+A*.25;_.q.position.set((_.x*T-_.y*C)*D,(_.x*C+_.y*T)*D,_.z+Math.sin(d*1.4+_.i*1.7)*2+(28-_.z)*A*.6),_.q.rotation.set(Math.sin(d*.8+_.i)*.4+_.i*.7,0,Math.sin(d*.9+_.i*1.3)*.8+E)})),t.stance([.62,-.98],[-.5,-.95]);let S=t.grip(c,{up:1,x:2.4,strike:"along",carry:[.2,.25,0],reach:18});i(S,[[1.9,1.9,5,x,0,0,-.4],[2.2,2.2,1.4,M,0,0,-3],[1.8,5,1.2,M,0,0,2.4],[1.1,2.8,9,13950184,0,0,7.4],[1.2,1.2,9,16777215,0,-.9,7.4],[1,1.8,2.6,13950184,0,-.5,13],[.9,.9,1.6,16777215,0,-.9,14.8]])},"Cyber Priest"(n,t){n.tone=[.85,.85];let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,aura:l,live:h}=t,f=2895418,u=1842727,m=4079954,x=14176496,M=5959904,g=14221306;t.eyes(7332056,14745596,10506456,9105638),ei(t,f),i(r,[[1.2,5.4,14,u,5,0,20.6],[1.5,1,14,x,5.4,3.2,20.6,1],[1.5,1,14,x,5.4,-3.2,20.6,1],[1,1,6,M,5.3,0,18,1],[10.3,.8,9,x,0,6.9,21,0],[10.3,.8,9,x,0,-6.9,21,0]]),t.pix(r,[" CCC ","C   C","C W C","C   C"," CCC "],{C:[M,1],W:[g,1]},{x:6,z:25,k:1.1,d:.9}),i(r,[[11,17,3,f,0,0,29],[11.4,17.6,.9,x,0,0,27.4,1]]),Un(t,u,14.2),i(r,[[1,4,1.4,M,5.8,0,14.2,1]]);let y=[1,-1].map(_=>{let A=s(r,0,_*4.4,13.6);return i(A,[[12,6.6,5,f,0,_*1.2,-2.2],[13,7.2,5,f,0,_*1.7,-6.6],[13.4,7.6,1,x,0,_*1.7,-9.2,1],[1.2,1,9.6,x,6.4,_*-2,-4.6,1],[.8,1,5,M,6.8,_*2.6,-5,1],[5,.8,1,M,-1,_*5.5,-5.4,1],[1,.8,3.4,M,1.6,_*5.5,-4,1]]),A});h.push((_,A)=>y.forEach((E,T)=>{let C=T?n.legR:n.legL;E.rotation.y=C.rotation.y*.45+n.flow*.12,E.rotation.x=(T?-1:1)*(.07+n.flow*.1+Math.sin(A*1.8+T)*.015)-(n.swS||0)*.25})),i(r,[[1.2,13,3,f,-5.8,0,22]]),t.pix(r,["N  N  N","N  N  N","NN N NN"," N N N "," NNNNN ","   N   ","   N   "],{N:[M,1]},{x:-6.4,z:20.6,k:1.5,d:.7,back:1}),xn(t,_=>i(_,[[5.8,5.2,9,u,0,0,-5],[8.6,6.2,3,m,1.2,0,-11.4],[8.8,6.4,.9,M,1.2,0,-12.6,1],[1,6.4,.9,x,5.4,0,-10.8,1],[.8,1,5,M,3,0,-5.6,1]])),Qe(t,_=>{t.arm(_,f,2767428),t.sleeve(_,f,{w:8,e:x,g:1}),i(_,[[.8,1,6,M,2.4,0,-4,1],[4.2,4.2,.8,M,0,0,-14,1]])}),t.hood(f,x,{d:u,g:1}),i(a,[[1.2,1.2,5,M,9.7,2.4,9,1],[1.2,1.2,5,M,9.7,-2.4,9,1],[1.2,5.4,1.2,M,9.7,0,11.6,1],[1.2,1.2,3,M,9.7,0,3.4,1],[1.2,1.2,3,M,9.6,5,4.6,1],[1.2,1.2,3,M,9.6,-5,4.6,1]]),t.stance([.4,-.85],[-.5,-1.15]);let b=(_,A,E)=>{let T=A[0].length+4,C=A.length+4;t.veil(_,.4,T*E,C*E,1862248,-.3,0,0),i(_,[[.8,T*E,E,M,0,0,C*E/2,1],[.8,T*E,E,M,0,0,-C*E/2,1],[.8,E,C*E,M,0,T*E/2,0,1],[.8,E,C*E,M,0,-T*E/2,0,1]]),t.pix(_,A,{C:[M,1],W:[g,1]},{k:E,d:.8})};n.veilO=.5;let w=[[4,25,34,.95,["CC CCCC","       ","CCCC CC","       ","CC CC  ","       ","CCCCCC "]],[4,-25,40,1,["CWC  CC","CCC C  ","     CC","CC CCC ","C C    ","CCC CCC","  C  C "]]].map(([_,A,E,T,C],D)=>{let R=s(l,_,A,E,0,0,D?.35:-.35);return b(R,C,T),{q:R,z:E,i:D}}),v=[[6,23,52,["CCC","C C","C C","C C","CCC"]],[6,18,54,[" C ","CC "," C "," C ","CCC"]],[6,-20,56,[" C ","CC "," C "," C ","CCC"]],[6,24,14,["CCC","C C","C C","C C","CCC"]],[6,-24,18,[" C ","CC "," C "," C ","CCC"]]].map(([_,A,E,T],C)=>{let D=s(l,_,A,E);return t.pix(D,T,{C:[3850424,1]},{k:.9,d:.7}),{q:D,z:E,i:C}}),S=t.grip(c,{up:1,strike:"keep",x:2,z:-15}),p=s(S,0,0,10);i(p,[[2,3.4,10,g,0,0,0,1],[2,10,3.4,g,0,0,0,1],[1.4,4.6,11.2,M,0,0,0,1],[1.4,11.2,4.6,M,0,0,0,1]]);let d=s(p,0,0,0);for(let _=0;_<12;_++){let A=_*Math.PI/6;e(d,1,2.2,.9,_%3?M:x,0,Math.cos(A)*8.6,Math.sin(A)*8.6,1,A+Math.PI/2)}h.push((_,A)=>{let E=n.burst,T=_.act==="cast"||_.anim==="cast"?1:0;n.heal=(n.heal||0)+(T-(n.heal||0))*.12,p.position.set(E*26,0,10+Math.sin(A*2)*1-E*9),p.scale.setScalar(1+n.gather*.25+E*.5+n.heal*.5),p.rotation.z=Math.sin(A*.9)*.5*(1-E),d.rotation.x=A*(1.2+n.gather*4),w.forEach(C=>{C.q.position.z=C.z+Math.sin(A*1.3+C.i*2)*1.6,C.q.scale.setScalar(1+n.heal*.35)}),v.forEach(C=>{C.q.position.z=C.z+t.fr(A*.25+C.i*.3)*9,C.q.visible=t.fr(A*1.7+C.i*.37)>.16})})}},M0={torso:ei,mantle:ws,belt:Un,boots:al,legs:xn,arms:Qe,disc:ol,ball:Pi,shardAt:qa,GOLD:14263872,STEEL:10134190,LEATH:6965806,LEATD:4862494};var{torso:Vn,mantle:Wr,belt:cl,boots:ni,legs:ii,arms:Je,disc:ff,ball:ll,GOLD:Kt,STEEL:yi,LEATD:Ln}=M0,Ya=2763828,Iy=3948360,ir=9067058,hl=6044192,Ly=15657696,Ss=(n,t,e,i={})=>{let{p:s,A:r,g:a,I:o,live:c,M:l}=n,h=i.len||11,f=i.ow||4.4,u=i.btn===void 0?e:i.btn,m=i.tail||0;s(o,10.4,14,16.4,t,0,0,21),i.under!==void 0&&s(o,1,f,14.4,i.under,5.25,0,21.4);for(let g of[1,-1])r(o,[[1.3,2,10,e,5.7,g*(f/2+.8),24.2],[1.2,1.2,1.2,u,5.8,g*(f/2+2.6),20.6],[1.2,1.2,1.2,u,5.8,g*(f/2+2.6),17.4]]);i.collar!==!1&&r(o,[[4,15,3.4,t,-3.6,0,29.8],[1,15.2,3.4,e,-5.5,0,29.8]]);let x=[1,-1].map(g=>{let y=a(o,0,g*3.9,13.4);return r(y,[[11,6.4,h,t,0,g*1.25,-h/2],[11.1,6.6,1.1,e,0,g*1.25,-h+.5],[1,1.2,h,e,5.55,g*-1.1,-h/2]]),y}),M=a(o,-5.2,0,13.4);r(M,[[1.4,13.4,h+m,t,0,0,-(h+m)/2],[1.5,13.6,1.1,e,-.05,0,-h-m+.5],[1.5,.8,(h+m)*.8,e,-.1,0,-(h+m)*.4]]),c.push((g,y)=>{x.forEach((b,w)=>{let v=w?l.legR:l.legL;b.rotation.y=v.rotation.y*.5+l.flow*.12,b.rotation.x=(w?-1:1)*(.04+l.flow*.07)-(l.swS||0)*.2}),M.rotation.y=l.flow*.42+Math.sin(y*1.8)*.02,M.rotation.x=-(l.swS||0)*.3})},Di=(n,t,e,i={})=>ii(n,s=>{n.A(s,[[5.9,5.4,9.4,t,0,0,-5],[6,5.5,1,i.d===void 0?t:i.d,0,0,-9.6]]),e!==void 0&&n.A(s,[[8.2,6,2.8,e,1.2,0,-11.6],[8.4,6.2,.8,i.sole===void 0?1381391:i.sole,1.2,0,-12.7]])}),w0=(n,t,e,i)=>{let{g:s,A:r,H:a,live:o,M:c}=n,l=s(a,-9.3,0,e);r(l,[[2,3,3,t,0,0,0]]);let h=[1,-1].map(f=>{let u=s(l,-.6,f*1.2,-.6);return r(u,[[1,2.2,6,t,0,0,-3]]),i!==void 0&&r(u,[[1.1,.6,.6,i,0,0,-2]]),u});o.push((f,u)=>{h.forEach((m,x)=>{m.rotation.y=.5+c.flow*.6+Math.sin(u*3+x)*.1,m.rotation.x=(x?-1:1)*.25-(c.swS||0)*.35})})},uf={Detective(n,t){let{A:e,g:i,I:s,H:r,L:a,R:o}=t,c=10123848,l=7230768,h=7034176,f=3023898,u=1578e4;Ss(t,c,l,{under:3420206,ow:5,len:8.6,btn:4864548}),e(s,[[1.1,2.4,6,15262420,5.5,0,25.6],[1.3,1.3,7,2764346,5.8,0,23.4],[1.4,1.8,1.4,2764346,5.9,0,26.8],[10.8,14.4,1.8,l,0,0,15]]);for(let g of[1,-1])e(s,[[2,5,1.6,l,1,g*7.4,27.6]]);Di(t,3814962,1841688),Je(t,g=>{t.arm(g,c,u),e(g,[[5.2,5.2,1.8,l,0,0,-10.2]])});let m=i(r,-.8,0,15.2,0,-.08,0);e(m,[[25,25,1.4,h,0,0,0],[24,1.4,1.4,5916210,0,12.2,.2],[24,1.4,1.4,5916210,0,-12.2,.2],[15.6,15.6,7.6,h,-.6,0,4.2],[16,16,2.2,f,-.6,0,1.6],[4,16,1.4,5916210,1.6,0,8.6],[3,7,1,5916210,-4.6,0,8.4]]);let x=i(a,2.4,0,-15.2);e(x,[[1.2,4.4,6,3811866,0,0,-.6],[1,3.6,4,Kt,.5,0,.2],[1.2,1.8,1.8,16770688,.7,0,.6,1]]),t.stance([.2,-.8],[-.15,-1.02]);let M=t.grip(o,{strike:"blade",x:2,z:-14.6,carry:[0,.15,0]});e(M,[[2.4,2,9,Ya,.9,0,-4.4],[4.2,2.2,2.8,Iy,-1.4,0,.2],[1.6,2.2,2.4,Ya,-.2,0,-1.6],[2,2.2,1.6,6965806,-1.5,0,1.8],[1,1,1,9080728,1.9,0,-8.4]])},Vigilante(n,t){let{p:e,A:i,I:s,R:r}=t,a=2763830,o=1842468,c=3422020,l=3814182;t.eyes(15657696),Vn(t,a),i(s,[[1,8.4,4.4,c,5.3,0,17],[1.1,.8,13,o,5.5,0,22],[1.2,1.8,17,l,5.7,0,22,0,.62],[1.2,1.8,17,l,5.8,0,22,0,-.62],[1.6,2.6,2.6,9080728,6.2,0,22.8]]),cl(t,2762272,14.6,{buckle:6974064});for(let f of[1,-1])i(s,[[3.4,3.4,3.6,3815988,4.6,f*5,12.6],[3.6,3.6,1,2763302,4.6,f*5,14.2]]);Di(t,2303279),ii(t,f=>i(f,[[1.8,5.2,3.6,3816518,3.2,0,-6],[2,4,1,4869206,3.4,0,-4.6]])),ni(t,1710624,1052692,{h:5.4}),Je(t,f=>{t.arm(f,a,1381918),i(f,[[5.2,5.2,3,1381918,0,0,-11],[1.2,3,1.2,14857354,2.5,0,-14.8]])}),t.hood(2105900,2895416,{d:1579295}),t.stance([.3,-.9],[-.3,-.9]);let h=t.grip(r,{strike:"blade",x:1.6,z:-14.2,carry:[0,.2,0]});i(h,[[2,2,5,3816516,0,0,-1.6],[1.4,1.4,7,yi,0,0,-7.4],[1.4,1.4,4,yi,0,1.6,-12.2],[1.4,3.8,1.4,yi,0,2.6,-13.8],[1.4,1.4,3.4,yi,0,3.8,-12.2],[1.2,1.2,1.6,13685980,0,3.8,-10],[1.4,1.4,4,yi,0,-1.6,-12.2],[1.4,3.8,1.4,yi,0,-2.6,-13.8],[1.4,1.4,3.4,yi,0,-3.8,-12.2]]);for(let f=0;f<5;f++)e(s,4.6,1.2,1.2,9075290,-2+f*.2,7.8,12+f*1.1,0,0,.3*f)},Guardian(n,t){n.ownHead=1,n.ownOff=1;let{p:e,A:i,I:s,H:r,L:a,R:o}=t,c=3816520,l=4737624,h=3027e3,f=5263966;Vn(t,c),i(s,[[1.6,12.4,10,l,5.4,0,23.8],[1.8,1.6,8,Kt,6.2,0,23.6],[1.8,6,1.6,Kt,6.2,0,25.2],[1.7,12.8,.8,Kt,5.5,0,28.6],[1.6,13,9,l,-5.3,0,24]]);for(let x=0;x<3;x++)e(s,11,14.8,1.8,x%2?3421759:4474452,0,0,17.6-x*1.9);cl(t,2761760,14,{buckle:Kt});for(let x of[1,-1])i(s,[[10.8,6.6,4.4,c,0,x*3.6,11.4],[11,6.8,.8,Kt,0,x*3.6,9.4]]);ii(t,x=>i(x,[[6.6,6,6,c,.2,0,-3],[2,5.6,3,f,3,0,-6],[1.4,3,2,Kt,3.8,0,-6],[6.8,6.2,4,l,.2,0,-9.2]])),ni(t,c,Kt),Je(t,x=>{t.arm(x,h,c,{w:5}),i(x,[[9,9,5,l,0,0,.4],[9.6,9.6,1.2,Kt,0,0,-2.2],[7,7,2,f,0,0,3],[5.8,5.8,5,l,0,0,-9],[6,6,.8,Kt,0,0,-6.6],[4.8,4.8,3.4,c,0,0,-13.4]])}),i(r,[[16,17,15,c,0,0,7.8],[14,15,3,l,-.4,0,16.6],[1.2,15.4,13,l,8.2,0,7.4],[1.4,11,1.8,657934,8.7,0,9.6],[1.4,2.4,6.4,657934,8.7,0,5.8],[1.5,12.6,.8,Kt,8.8,0,11],[1.5,.8,6.6,Kt,8.8,1.6,5.8],[1.5,.8,6.6,Kt,8.8,-1.6,5.8],[16,1.6,2.6,Kt,-.6,0,18.2],[16.4,17.4,1,Kt,0,0,.6],[1,1.6,1,16767088,8.95,2.6,9.6,1],[1,1.6,1,16767088,8.95,-2.6,9.6,1]]);for(let x of[1,-1])i(r,[[6,1.4,9,f,4,x*8.6,5.4],[1,1,1,Kt,7.2,x*9.4,8]]);t.stance([.3,-.75],[-.15,-1.05]);let u=t.grip(a,{up:1,x:4.6,y:2.4,z:-9,strike:"keep"});i(u,[[2,15.6,10,c,0,0,3],[2,13.2,5,c,0,0,-4.4],[2,9.4,4,c,0,0,-8.8],[2,5,3,c,0,0,-12],[2,1.8,2,c,0,0,-14.2],[2.1,16.4,1.2,Kt,0,0,8.4],[2.1,1.2,11.6,Kt,0,7.9,1.6],[2.1,1.2,11.6,Kt,0,-7.9,1.6],[2.1,1.2,5,Kt,0,5.6,-6.4],[2.1,1.2,5,Kt,0,-5.6,-6.4],[2.1,1.2,4,Kt,0,3.2,-10.6],[2.1,1.2,4,Kt,0,-3.2,-10.6],[2.2,1.6,19,Kt,.1,0,-2],[2.2,10.4,1.6,Kt,.1,0,3.4],[1,2.4,2.4,16773280,1.2,0,3.4,1]]);let m=t.grip(o,{strike:"blade",x:1.4,z:-14.2,carry:[0,.25,0]});i(m,[[1.8,1.8,4,4861984,0,0,.4],[2.4,2.4,1.6,Kt,0,0,2.8],[2.4,7,1.6,Kt,0,0,-2.2],[2.6,1.2,17,16310416,0,0,-11.6,1],[1,1.4,17,16774336,0,0,-11.6,1],[1.6,.8,2,16775384,0,0,-20.8,1]])},Ranger(n,t){let{A:e,I:i,R:s}=t,r=4869700,a=3103280,o=2378278,c=3828282,l=6965802;Vn(t,5917236),e(i,[[1,4,12,r,5.2,0,21.2],[1.2,1.8,17,Ln,5.7,0,22,0,.65],[1.4,2.4,2.4,9080728,6.2,-1.8,24.4]]),cl(t,Ln,14.6,{buckle:10127978}),e(i,[[3,3.4,3.4,l,4.6,5,12.6],[3,3,3,l,4.6,-5.2,12.6]]),Di(t,4474943),ni(t,l,Ln,{h:6}),Je(t,f=>{t.arm(f,r,4863008),e(f,[[5.4,5.4,5,l,0,0,-10],[5.6,5.6,.8,Ln,0,0,-7.6]])}),Wr(t,a,o,{w:19,q:12.6,rag:1.2}),t.hood(a,c,{d:o}),t.cape(i,{x:-6.4,z:27,len:22,w:17,w2:22,c:a,c2:2773545,lin:1980960,n:5,wrap:3.4,rag:1.4}),e(i,[[3.6,4.4,13,l,-10.2,3,25,0,-.35],[3.8,4.6,1,Ln,-10.2,5.2,30.8,0,-.35]]);for(let f=0;f<4;f++)e(i,[[1,1,5,14209208,-10.2,4.4+f*1.2,34+f*.2,0,-.35],[1.2,1.4,2,f%2?13122090:Ly,-10.2,5.2+f*1.2,36.2+f*.2,0,-.35]]);t.stance([.25,-.9],[-.12,-.95]);let h=t.grip(s,{up:1,x:2,z:-14,strike:"keep"});e(h,[[1.8,1.8,4.4,Ln,0,0,0],[1.4,1.6,6,ir,.8,0,4.8],[1.4,1.6,6,ir,-.2,0,10.4],[1.2,1.4,4,hl,-1.6,0,14.4],[1.4,1.6,6,ir,.8,0,-4.8],[1.4,1.6,6,ir,-.2,0,-10.4],[1.2,1.4,4,hl,-1.6,0,-14.4],[.4,.4,31,15261904,-2.6,0,0]])},Inventor(n,t){let{A:e,I:i,L:s,R:r}=t,a=6965802,o=5125152,c=9081500,l=5923436,h=13136938,f=3852378;Ss(t,a,o,{under:8030832,ow:4.6,len:10}),e(i,[[1.1,4,1.2,5925456,5.6,0,26],[10.8,14.4,1.8,3811866,0,0,14.8],[1.2,2.4,2,12106948,5.9,0,14.8]]),Di(t,2898522,3811866),t.arm(r,a,1578e4),e(r,[[5.2,5.2,1.6,o,0,0,-10]]),t.arm(s,c,l,{w:4.8}),e(s,[[6,6,4,l,0,0,-.4],[5,5,2,3817028,0,0,-6.4],[1,1.2,9,h,2.8,0,-6],[1.2,1.2,1.2,f,2.8,0,-6.4,1],[4.6,4.6,3.6,10134188,0,0,-12.8],[1.4,1.2,3.4,10134188,2,1.6,-15.6],[1.4,1.2,3.4,10134188,2,-1.6,-15.6],[1.4,1.2,2.8,10134188,-1.2,0,-15.2]]),e(i,[[5,12,12,5917242,-8,0,23],[4,4,13,10134188,-11.2,3.4,24],[4,4,13,10134188,-11.2,-3.4,24],[4.4,4.4,1,h,-11.2,3.4,30.4],[4.4,4.4,1,h,-11.2,-3.4,30.4],[4.4,4.4,1,h,-11.2,3.4,18],[4.4,4.4,1,h,-11.2,-3.4,18],[1.4,1.4,3,l,-11.2,3.4,32],[1.4,1.4,3,l,-11.2,-3.4,32],[1.6,1.6,7,h,-7,7.2,30.4,0,0,.6],[1.6,6,1.6,h,-3,8.4,33],[1.2,1.2,1.2,f,-11.2,0,27,1]]),t.motes(i,4,(m,x,M)=>{let g=t.fr(x*.5+m/4);M.x=-11.2,M.y=(m%2?3.4:-3.4)+Math.sin(x+m)*.8,M.z=34+g*7,M.s=1.6*(1-g)+.2,M.c=13159632}),t.stance([.18,-.95],[-.15,-1]);let u=t.grip(r,{strike:"blade",x:2,z:-14.4,carry:[0,.15,0]});e(u,[[4,2.4,3,8014378,-1.8,0,-.2],[3.4,3,6.4,10134188,.8,0,-3.6],[4.6,4.6,1.4,h,.8,0,-5],[4.6,4.6,1.4,h,.8,0,-7.2],[2,2,4,l,.8,0,-9.4],[2.8,2.8,1.4,f,.8,0,-11.6,1],[1.2,1.2,3,f,2.6,0,-4,1]])},Firefighter(n,t){let{A:e,g:i,I:s,H:r,R:a}=t,o=3025444,c=15259722,l=12633288,h=1842208;Vn(t,o),e(s,[[10.6,14.2,5,o,0,0,11.6],[10.8,14.3,2.2,c,0,0,24.6],[10.9,14.4,.8,l,0,0,24.6],[10.8,14.3,2.2,c,0,0,16.6],[10.9,14.4,.8,l,0,0,16.6],[10.8,14.3,2,c,0,0,10.4],[1,1.6,14,c,5.4,4,21],[1,1.6,14,c,5.4,-4,21],[1,.9,14,9077880,5.5,0,20],[4,14.4,3.4,o,-.6,0,29.8]]);for(let m of[1,-1])e(s,[[12,1.6,1.2,2762274,0,m*4.4,29.8],[1.4,2,4,2762274,5.6,m*4.4,26.6]]);e(s,[[5,6.4,14,12103840,-8.8,0,24],[5.2,6.6,1.2,9077880,-8.8,0,30.2],[2.4,2.4,2,6972504,-8.8,0,32],[1,9,1.4,2762274,-6.4,0,27.6],[1,9,1.4,2762274,-6.4,0,19.6]]),ii(t,m=>e(m,[[6,5.4,9.4,o,0,0,-5],[6.1,5.5,1.8,c,0,0,-7.4],[6.2,5.6,.6,l,0,0,-7.4]])),ni(t,h,15251498,{h:5}),Je(t,m=>{t.arm(m,o,h),e(m,[[5.2,5.2,2,c,0,0,-8],[5.3,5.3,.7,l,0,0,-8],[5,5,3.6,h,0,0,-12.8]])});let f=i(r,0,0,13.2);e(f,[[18,17,6,h,-.6,0,2.6],[13.4,12.6,3,h,-.8,0,6.6],[20,18,1.4,h,-1,0,-.2],[9,18.6,1.4,h,-10.4,0,-1.4,0,0,-.15],[15,1.8,1.8,3421242,-.6,0,8.6],[18.2,17.2,1,13146666,-.6,0,.9],[1.6,6.4,7.4,13117480,9,0,3.4],[1.8,4.2,4.8,Kt,9.2,0,3.6],[1.9,2.2,2.6,13117480,9.3,0,3.8]]),t.stance([.25,-.92],[-.2,-.95]);let u=t.grip(a,{strike:"blade",x:1.4,z:-14,carry:[0,.1,0]});e(u,[[1.9,1.9,19,11542560,0,0,-7.4],[2.2,2.2,2,2763312,0,0,1.2],[6.6,1.6,7.6,yi,3.3,0,-16.6],[1.2,1.8,7.8,14739182,6.8,0,-16.6],[2.8,2,3,3816e3,-1.6,0,-16.6],[1.4,1.6,2,yi,-3.6,0,-16.6]])},Gunslinger(n,t){n.ownOff=1;let{p:e,A:i,I:s,L:r,R:a}=t,o=3814448,c=2761760,l=5917246,h=13145642;Ss(t,o,c,{under:l,ow:6,len:11.4,btn:h});for(let m of[-1,1])for(let x=0;x<5;x++)e(s,1.2,2.2,2.2,3810840,5.7,m*(3.6-x*1.8),25.6-x*2.4),e(s,1.3,1,1.2,h,6.2,m*(3.6-x*1.8),25.6-x*2.4);i(s,[[11,14.6,2.2,4862496,0,0,14.4],[1.2,3.4,2.6,h,5.8,0,14.4],[3,3,7,3810840,1,-7.6,11.6]]),Di(t,3814448),ni(t,2760730,1380364,{h:6}),Je(t,m=>{t.arm(m,o,14857354),i(m,[[5.4,5.4,2,c,0,0,-10.4],[4.6,4.6,2.6,2760730,0,0,-12.4]])}),w0(t,8010416,10),t.stance([.2,-.95],[-.25,-1]);let f=m=>i(m,[[2.6,2.2,6,ir,-.8,0,3],[3,2.4,4,Ya,0,0,-1],[1.5,1.3,14,Ya,.7,.72,-10],[1.5,1.3,14,Ya,.7,-.72,-10],[2,2.8,4,ir,-.6,0,-6],[2,2.9,1,9080728,.6,0,-16.4],[1.4,1.4,1.6,h,-.6,0,-2.8]]);f(t.grip(a,{strike:"blade",x:2,z:-13.4,carry:[-.3,-1.25,0],reach:18}));let u=t.grip(r,{strike:"blade",x:2,z:-13.4,carry:[.3,-1.25,0]});f(u),n.offOwn=u},Prodigy(n,t){let{A:e,I:i,R:s}=t,r=3810376,a=3021882;Vn(t,5910672);for(let l of[1,-1])e(i,[[10.4,4.6,16.4,r,0,l*4.9,21],[1.1,.6,6,15262940,5.6,l*2.2,24.6]]);e(i,[[1.4,14,16.4,r,-5.2,0,21],[10.6,14.2,1.6,a,0,0,13.4],[5,13,4.6,r,-5.6,0,29.6],[3,10,3,a,-7.8,0,27.2],[1.1,5,4,6963368,5.4,0,23]]),Di(t,2765384,void 0,{d:2239036}),ii(t,l=>e(l,[[8.4,6.2,2.8,15262940,1.2,0,-11.6],[8.6,6.4,1,13117496,1.2,0,-12.6],[4,6.4,1.6,13117496,2.6,0,-10.6],[1.2,6.4,1,2763312,5.4,0,-11.4]])),Je(t,l=>{t.arm(l,r,1578e4),e(l,[[5,5,1.6,a,0,0,-10.4]])}),w0(t,4860538,11.4,15657696),t.stance([.18,-.9],[-.45,-1.75]);let c=t.grip(s,{up:1,x:1.4,z:-14,carry:[.75,-.55,0]});e(c,[[1.6,1.6,6,hl,0,0,1],[2.2,2.2,1,hl,0,0,-2.2],[1.8,1.8,3,2763312,0,0,-.4],[2.6,2.6,9,13146720,0,0,8.4],[3.2,3.2,7,14199408,0,0,14.6],[3,3,1,12094032,0,0,18.4]])},Sage(n,t){let{A:e,I:i,H:s,R:r}=t,a=2763308,o=1842206,c=8014368,l=10506456;Ss(t,a,o,{under:c,ow:5.2,len:14}),e(i,[[1.2,3.2,2.6,15262936,5.7,0,27.4],[1.3,1.8,2.6,3811914,6,0,26],[1.2,1,1,Kt,5.9,0,22.6],[1.2,1,1,Kt,5.9,0,20.4],[1.2,1,1,Kt,5.9,0,18.2],[1,.5,4,Kt,5.85,1.6,20,0,.5]]),Di(t,2763300,1841688),Je(t,f=>{t.arm(f,a,1578e4),e(f,[[5.2,5.2,1.8,o,0,0,-10.2],[4.6,4.6,.8,15262936,0,0,-11.6]])}),e(s,[[1.4,6.4,1.6,12632252,10.3,0,3.6],[1.4,1.6,2,12632252,10.1,3.6,2.8],[1.4,1.6,2,12632252,10.1,-3.6,2.8]]),t.stance([.15,-.95],[-.05,-1.5]);let h=t.grip(r,{up:1,x:3,z:-14.6,strike:"keep",carry:[0,-.25,0]});e(h,[[5.6,4.6,.9,5911576,0,2.4,0,0,-.28],[5.6,4.6,.9,5911576,0,-2.4,0,0,.28],[5.2,4.2,.8,15260864,0,2.2,.7,0,-.28],[5.2,4.2,.8,15260864,0,-2.2,.7,0,.28],[5.8,1.2,1.4,3809296,0,0,-.2],[1,1,.4,l,0,1.8,1.3,1],[1,1,.4,l,0,-2,1.3,1]]),t.motes(h,9,(f,u,m)=>{let x=t.fr(u*.7+f/9),M=f*2.4+u;m.x=Math.cos(M)*1.6*(1+x),m.y=Math.sin(M)*2.4*(1+x),m.z=1.6+x*12,m.s=1.6*(1-x)+.3,m.c=x<.3?15255807:f%2?l:8007872})},Patriot(n,t){n.ownHead=1;let{p:e,A:i,g:s,I:r,H:a,L:o,R:c,live:l}=t,h=3102152,f=4880616,u=2376606,m=14166570,x=12066346,M=15790320,g=13159638,y=7334143,b=923170;Vn(t,h),i(r,[[1.8,13,9.6,g,5.4,0,24.2],[1.6,12.6,9.6,g,-5.4,0,24.2],[1.2,5,4.6,15001840,5.3,0,17.6],[1.2,1.6,4.6,u,5.35,3.4,17.6],[1.2,1.6,4.6,u,5.35,-3.4,17.6],[10.8,14.4,2,15264496,0,0,14.6],[1.2,3.4,2.6,g,5.9,0,14.6],[1.3,1.6,1.4,y,6.1,0,14.6,1]]),t.pix(r,["R         R","RR       RR"," RRR   RRR ","  RRRRRRR  ","    RRR    ","     R     "],{R:m},{x:6.4,z:24.6,k:.85,d:1}),i(r,[[11.6,15.6,2.6,m,0,0,28.8],[1.4,6,3.2,m,6,0,27],[1.5,2.4,2.4,x,6.3,0,26.6]]);let w=s(r,-5.8,4,28.4);i(w,[[1.2,3.2,9,m,0,0,-4.5],[1.3,3.4,1.2,x,0,0,-8.6]]),l.push((S,p)=>{w.rotation.y=.7+n.flow*.8+Math.sin(p*4)*.14,w.rotation.x=-.35+Math.sin(p*2.6)*.08-(n.swS||0)*.45}),t.cape(r,{x:-6.6,z:27.4,len:21,w:16,w2:21,c:m,c2:12854308,lin:9049120,n:5,wrap:2.6}),ii(t,S=>i(S,[[5.9,5.4,6,h,0,0,-3.2],[2.2,5.8,3.4,M,3,0,-6.2],[1.4,3,1.6,m,4.2,0,-6.2],[6.2,5.8,4.4,m,.2,0,-9.4],[1.4,5.9,4,M,3.2,0,-9.8]])),ni(t,M,m,{h:3.6}),Je(t,S=>{t.arm(S,g,M,{w:4.6}),i(S,[[8.6,8.6,4.6,h,0,0,.8],[8.8,8.8,1.2,M,0,0,-1.8],[8,8.4,1.4,f,-.2,0,-3],[7.2,8,1.2,M,-.4,0,-4.2],[6.4,7.4,1.2,h,-.6,0,-5.2],[5.6,5.6,4.6,h,0,0,-9.6],[5.8,5.8,.8,m,0,0,-7.4]])}),i(c,[[5.6,5.6,4.2,m,0,0,-13.4],[5.8,5.8,1,x,0,0,-11.2],[1.2,4.4,1.4,y,2.95,0,-14.4,1]]),i(o,[[5.2,5.2,3.6,M,0,0,-13.4]]),ff(t,o,3.2,1,g,2.6,0,-10.4),ll(t,o,2.2,y,3.2,0,-10.4,1),i(a,[[16,17,14,h,-.2,0,8.2],[13,15,3,h,-.6,0,16.4],[10,12,1.6,f,-1,0,18.2],[1.2,15.4,7.4,b,8.2,0,9.2],[1.4,15,4.6,g,8.2,0,3.2],[1.5,1,3.2,6975616,8.95,2.2,3],[1.5,1,3.2,6975616,8.95,0,3],[1.5,1,3.2,6975616,8.95,-2.2,3],[1.4,15.6,1.2,m,8.4,0,13.4],[1.4,1.2,7,m,8.4,7.6,9.6],[1.4,1.2,7,m,8.4,-7.6,9.6],[1.6,2.4,4.4,m,8.2,0,15.6],[13,2.4,1,m,-1.2,0,19.4],[16.4,17.4,1,u,-.2,0,1.4]]),t.pix(a,["CC         CC"," CCC     CCC ","  CCCC CCCC  ","    CCCCC    ","      C      "],{C:[y,1]},{x:8.95,z:9.6,k:.9,d:.8});for(let S of[1,-1]){i(a,[[3,1.2,3,g,1.6,S*8.9,7.4],[2,1.4,2,y,1.6,S*9.3,7.4,1]]);let p=s(a,-2,S*8.4,10.4,0,-.28,0);[[13,M],[14.6,f],[12.4,h],[10,M],[7.6,f]].forEach(([d,_],A)=>{let E=s(p,-A*1.4,0,0,-S*(.08+A*.17),0,0);i(E,[[1.8,3.2,d,_,0,0,d/2],[1.9,2,2.4,A%2?M:f,0,S*.5,d-.6]])}),i(p,[[3.4,3.4,3.4,m,-1.8,S*.6,1]])}t.stance([.35,-.55],[-.25,-1.3]);let v=t.grip(c,{x:1,z:-14,strike:"keep"});t.motes(v,8,(S,p,d)=>{let _=p*9+S*.8,A=t.fr(p*1.4+S/8);d.x=Math.cos(_)*(3.4+A*1.6),d.y=Math.sin(_)*(3.4+A*1.6),d.z=-1+A*4,d.s=1.2*(1-A)+.3,d.c=S%3?y:15268863})},Phantom(n,t){let{A:e,I:i,R:s,aura:r}=t,a=2775624,o=2050618,c=3500630,l=7332e3;t.eyes(7332e3,10485744),n.clear(n.legL,n.legR),Vn(t,a),Wr(t,a,o,{w:21,rag:2.6}),t.robe({c:a,d:o,e:c,z:15.4,len:15,a:[11,15],b:[15,21],n:3,rag:3.6,f:o,fw:3.4}),e(i,[[1,1.2,13,l,5.4,0,21,1]]),t.hood(2775624,3832418,{d:o}),Je(t,f=>{t.arm(f,a,l),t.sleeve(f,a,{w:7.6,e:c,in:663576}),e(f,[[4,4,3.4,l,0,0,-13.6,1]])}),t.motes(r,16,(f,u,m)=>{let x=t.fr(u*.35+f/16),M=f*2.4+u*.9+x*3;m.x=Math.cos(M)*(8+x*6),m.y=Math.sin(M)*(9+x*6),m.z=4+x*34,m.s=(2.6-x*2)*(f%3?1:1.4),m.c=x<.25?12582888:f%2?l:3844216}),t.stance([.3,-.7],[-.3,-.7]);let h=t.grip(s,{x:2,z:-16.4,strike:"keep"});ll(t,h,2.2,10485744,0,0,0,1),t.motes(h,6,(f,u,m)=>{let x=u*4+f;m.x=Math.cos(x)*3.4,m.y=Math.sin(x)*3.4,m.z=Math.sin(u*3+f)*2,m.s=1,m.c=l})},Pyromancer(n,t){let{p:e,A:i,g:s,I:r,L:a,R:o}=t,c=3811876,l=2760218,h=4863534,f=14250026,u=6957596;t.eyes(16747050,16760928),Vn(t,c),i(r,[[1,1.2,13,f,5.3,2,21],[1,1.2,13,f,5.3,-2,21]]),Wr(t,u,4857364,{w:20}),t.robe({c,d:l,e:h,z:15,len:11.5,a:[11.4,15],b:[15,20],n:2,rag:2,f:l,fw:3.6,fe:f}),i(r,[[11,14.6,2.4,9054746,0,0,15.6]]);let m=s(r,4,4.6,14.4);i(m,[[1,2,6,9054746,0,0,-3],[1,1.6,1.4,f,0,0,-6.4]]),ii(t,g=>i(g,[[5.8,5.2,5,l,0,0,-6]])),ni(t,Ln,2759184),t.hood(u,9058852,{d:4857364}),Je(t,g=>{t.arm(g,c,2759188),t.sleeve(g,c,{w:7,e:f})});let x={n:22,r:3.4,h:16,s:3.6,cols:[16773280,16762968,16747056,16734748,12593680]};t.flame(a,2,0,-15.6,x),t.stance([.4,-.55],[-.4,-.55]);let M=t.grip(o,{x:2,z:-15.6,strike:"keep"});t.flame(M,0,0,0,x),e(M,2.4,2.4,2.4,16769152,0,0,.6,1)},Chronomancer(n,t){let{A:e,g:i,I:s,R:r,live:a,aura:o}=t,c=2105900,l=1381918,h=6965802,f=7329535;Ss(t,c,l,{under:h,ow:5.4,len:13}),e(s,[[1.2,3,2.4,15262936,5.7,0,27.4],[1.3,1.6,4,3832504,6,0,25.6],[1,.6,5,Kt,5.85,1.2,19.6,0,.6],[1.2,1,1,Kt,5.9,0,22.4],[1.2,1,1,Kt,5.9,0,19.6]]),Di(t,c,1841688),Je(t,x=>{t.arm(x,c,1578e4),e(x,[[5.2,5.2,1.8,l,0,0,-10.2]])});let u=i(o,-10,0,25);for(let x=0;x<36;x++){let M=x/36*Math.PI*2;t.veil(u,.8,x%3?1.6:2.6,x%3?1.6:2.6,x%3?3844320:f,0,Math.cos(M)*19,Math.sin(M)*19)}for(let x=0;x<12;x++){let M=x/12*Math.PI*2;t.veil(u,.8,1.4,3.4,12579071,0,Math.cos(M)*15.6,Math.sin(M)*15.6,M,0,0)}t.veil(u,.8,1.2,11,f,.2,0,4.6),t.veil(u,.8,1.2,8,f,.2,3,-1,1.2,0,0),a.push((x,M)=>{u.rotation.x=M*.25}),t.stance([.2,-.9],[-.12,-1.25]);let m=t.grip(r,{up:1,x:2.6,z:-15.6,strike:"keep"});ff(t,m,3.8,1.4,Kt,0,0,0),ff(t,m,3.1,1.6,15268095,.2,0,0,1),e(m,[[1.7,.5,2.6,l,.6,0,1.1],[1.7,1.8,.5,l,.6,.8,0],[1.6,1.6,1.6,Kt,0,0,4.4],[2.2,.8,.8,Kt,0,0,5.6]]),t.motes(m,6,(x,M,g)=>{let y=t.fr(M*.6+x/6),b=x*1.05+M*1.3;g.x=.4,g.y=Math.cos(b)*(4.6+y*3),g.z=Math.sin(b)*(4.6+y*3),g.s=1.2*(1-y)+.2,g.c=f})},Beastmaster(n,t){let{p:e,A:i,I:s,H:r,R:a}=t,o=12882024,c=6965806,l=9077880,h=6972504,f=5913120;Vn(t,c),i(s,[[1.2,1.8,17,Ln,5.6,0,22,0,.6],[1.2,1.8,17,Ln,5.7,0,22,0,-.6],[1.6,2.4,2.4,10129536,6.2,0,22.4],[1,6,6,o,5.1,0,26.6]]),cl(t,Ln,14.6,{buckle:10127978}),i(s,[[3,3.4,3.4,c,4.6,5,12.6],[10.8,14.4,4,5913120,0,0,11.6]]),Wr(t,l,h,{w:21,q:13,rag:2.4});for(let m=0;m<6;m++)e(s,3,3,2.4,m%2?l:10130568,-3+m*5%7-3,-8+m*3.2,30);ii(t,m=>i(m,[[5.9,5.4,9,4868676,0,0,-5],[6.2,5.8,1,Ln,0,0,-3.4],[6.2,5.8,1,Ln,0,0,-6.6]])),ni(t,6965802,l,{h:6}),Je(t,m=>{t.arm(m,o,o,{w:4.8}),i(m,[[5.6,5.6,4.6,c,0,0,-10.2],[5.8,5.8,.8,Ln,0,0,-8]])}),i(r,[[3,11,6,f,8.4,0,1.4],[2.4,8,3.4,f,8.8,0,-1.6],[1.6,4,2,f,9.4,0,-3.4],[1.4,5,1.4,f,9.6,0,4.6]]),t.stance([.3,-.95],[-.2,-1.1]);let u=t.grip(a,{up:1,x:1.2,z:-14,carry:[.35,-.2,0],reach:26});i(u,[[1.6,1.6,36,ir,0,0,4],[2,2,2.4,Ln,0,0,20.6],[1.4,3.6,6,yi,0,0,24.6],[1.2,2.4,3,yi,0,0,28.6],[1,1,2,13685980,0,0,31]])},Voidwalker(n,t){let{p:e,A:i,g:s,I:r,R:a,live:o,aura:c}=t,l=1315882,h=921120,f=1842232,u=9067248,m=[14207231,16777215,11043071];t.eyes(10506456,12615935),n.clear(n.legL,n.legR),Vn(t,l),Wr(t,l,h,{w:21,rag:2});let x=t.robe({c:l,d:h,e:f,z:15.4,len:15,a:[11,15],b:[16,22],n:3,rag:3.2}),M=t.cape(r,{x:-6.2,z:27.6,len:24,w:18,w2:24,c:l,c2:1579066,lin:657944,n:5,rag:2});x.forEach((b,w)=>{for(let v=0;v<4;v++)e(b,.6,.9,.9,m[v%3],t.rnd(w*9+v)>.5?6:-6,(t.rnd(w*5+v)-.5)*14,-1-t.rnd(w*3+v)*4,1)}),M.forEach((b,w)=>{for(let v=0;v<4;v++)e(b,.6,.9,.9,m[v%3],-1,(t.rnd(w*5+v+40)-.5)*16,-1-t.rnd(w*3+v+40)*4,1)});for(let b=0;b<8;b++)e(r,.6,.9,.9,m[b%3],5.3,(t.rnd(b)-.5)*11,15+t.rnd(b+7)*12,1);t.hood(1842228,2763336,{d:h}),Je(t,b=>{t.arm(b,l,2759232),t.sleeve(b,l,{w:7.4,e:f})}),i(a,[[1,1,9,u,2.5,.6,-8.6,1],[1,1,4,u,2.5,-.8,-5.6,1]]),t.motes(c,10,(b,w,v)=>{let S=t.fr(w*.3+b/10);v.x=-4+Math.cos(b*2.4)*6,v.y=Math.sin(b*2.4)*8,v.z=2+S*6,v.s=2.6-S*2,v.c=b%2?2759248:1708080}),t.stance([.3,-.75],[-.15,-1.3]);let g=t.grip(a,{up:1,x:2,z:-19,strike:"keep"});ll(t,g,2.3,328458,0,0,0);let y=s(g,0,0,0);for(let b=0;b<16;b++){let w=b/16*Math.PI*2;e(y,1,1.6,1.6,b%2?u:13150463,0,Math.cos(w)*4.2,Math.sin(w)*4.2,1)}o.push((b,w)=>{y.rotation.x=w*2.2}),t.motes(g,8,(b,w,v)=>{let S=t.fr(w*1.2+b/8),p=b*.8-w*3;v.x=0,v.y=Math.cos(p)*7*(1-S),v.z=Math.sin(p)*7*(1-S),v.s=1.2*(1-S)+.2,v.c=b%2?u:14733567})},Exorcist(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:c}=t,l=2105900,h=1447711,f=2763832,u=15261896;Vn(t,l),t.robe({c:l,d:h,e:f,z:15,len:13.6,a:[11.2,14.6],b:[14.6,18.4],n:3,f:h,fw:2.6}),i(r,[[1.2,3,1.6,16185074,5.6,0,28.2],[1,1,12,h,5.3,0,21]]);for(let M=0;M<5;M++)e(r,1.1,.8,.8,3816520,5.6,0,26-M*2.2);for(let M of[1,-1])i(r,[[1.2,2.6,17,u,5.6,M*3.6,21.4],[1.3,1.6,.6,Kt,5.8,M*3.6,15.4],[1.3,.6,1.6,Kt,5.8,M*3.6,15.4],[1.2,2.6,4,u,-5.6,M*3.6,27]]);i(r,[[1.2,1,5,Kt,6.1,0,21.8],[1.2,3.4,1,Kt,6.1,0,23],[1,.5,4,12099680,5.9,1,25.4,0,.5],[1,.5,4,12099680,5.9,-1,25.4,0,-.5]]),ii(t,M=>i(M,[[5.8,5.2,5,h,0,0,-6]])),ni(t,1710622,1052690),Je(t,M=>{t.arm(M,l,1578e4),t.sleeve(M,l,{w:6.6,e:h})}),i(a,[[1.2,9.4,3.6,10132118,9.1,0,1.6],[1.2,3,1.2,10132118,9.2,0,3.8]]);let m=s(o,2.4,0,-15.6);i(m,[[4.6,2.6,6.2,1710624,0,0,0],[4.2,2.8,5.6,u,.3,0,0],[.4,2.7,3,Kt,2.4,0,.4],[.4,2.7,1,Kt,2.4,0,1.2],[4.8,.6,.8,13117480,-.4,0,-3.6]]),t.stance([.25,-1.15],[-.2,-.95]);let x=t.grip(c,{hang:1,x:1,z:-14});i(x,[[.6,.6,9,12099680,0,0,-4.5],[4.6,4.6,4.4,Kt,0,0,-11.2],[3.2,3.2,1.4,Kt,0,0,-8.4],[1.6,1.6,1.4,Kt,0,0,-7.2],[5,5,1,12092970,0,0,-13.6],[1.2,1.4,2.6,16767072,2.35,0,-11.2,1],[1.4,1.2,2.6,16767072,0,2.35,-11.2,1],[1.4,1.2,2.6,16767072,0,-2.35,-11.2,1]]),t.motes(x,8,(M,g,y)=>{let b=t.fr(g*.8+M/8);y.x=Math.sin(M*2.4)*2*(1+b*2),y.y=Math.cos(M*2.4)*2*(1+b*2),y.z=-10+b*12,y.s=1.2*(1-b)+.2,y.c=b<.4?16773280:16760896})},"Gravity Mage"(n,t){let{p:e,A:i,g:s,I:r,R:a,live:o,aura:c}=t,l=2761784,h=1972778,f=8014552,u=10514687,m=3810400;Ss(t,l,h,{under:3813456,ow:3.6,len:10,collar:!1}),i(r,[[1,1.2,15,f,5.6,2.6,21],[1,1.2,15,f,5.6,-2.6,21],[1.4,3,3,u,5.9,0,25.4,1],[1.5,1.4,1.4,14733567,6.1,0,25.6,1],[10.8,14.4,1.8,4860538,0,0,14.8]]);for(let b of[1,-1])i(r,[[6,2,7,l,-1.6,b*7.6,31.6],[6,.6,7,f,-1.6,b*6.7,31.6]]);i(r,[[2,13,7,l,-5.2,0,31.6]]),t.cape(r,{x:-6.4,z:28,len:22,w:18,w2:23,c:m,c2:3416154,lin:5913248,n:5,wrap:3}).forEach((b,w)=>{for(let v=0;v<3;v++)e(b,.6,.9,.9,v%2?16777215:13152511,-1,(t.rnd(w*7+v)-.5)*15,-1-t.rnd(w*3+v)*3,1)}),Di(t,l),ni(t,4860538,2759242,{h:5}),Je(t,b=>{t.arm(b,l,1578e4),i(b,[[5.4,5.4,2,f,0,0,-10.4]])});let M=[[0,1],[1.6,.8],[3.2,1.1],[4.7,.7]].map(([b,w],v)=>{let S=s(c,0,0,0);return i(S,[[4*w,3.6*w,3.4*w,8022618,0,0,0],[2.6*w,3*w,1.6*w,10127992,.6,0,1.6*w],[2*w,2*w,1.4*w,5917760,-.8,.8,-1.6*w]]),{q:S,a0:b,i:v}});o.push((b,w)=>{M.forEach(v=>{let S=v.a0+w*.55;v.q.position.set(Math.cos(S)*17,Math.sin(S)*17,22+Math.sin(w*1.3+v.i*2)*5+v.i*3),v.q.rotation.set(w*.4+v.i,w*.3,w*.5)})}),t.stance([.35,-.75],[-.25,-1.1]);let g=t.grip(a,{up:1,x:2,z:-17,strike:"keep"});ll(t,g,2,328458,0,0,0);let y=s(g,0,0,0);for(let b=0;b<14;b++){let w=b/14*Math.PI*2;e(y,1,1.4,1.4,b%2?f:u,Math.cos(w)*3.8,Math.sin(w)*3.8,0,1)}o.push((b,w)=>{y.rotation.z=w*2.6})},Druid(n,t){let{p:e,A:i,I:s,H:r,L:a,R:o}=t,c=3828266,l=2775584,h=4880948,f=6965802,u=9071178,m=9170571;t.eyes(10157936),Vn(t,f),i(s,[[1.2,1.8,17,l,5.6,0,22,0,.6],[1,3,3,h,5.6,-2.8,25.6],[1,2.4,2.4,h,5.6,2.4,19.4]]),t.robe({c:5914664,d:4863008,e:f,z:15,len:7.6,a:[11,14.6],b:[13.4,17.4],n:2,rag:2.2}),i(s,[[11,14.6,1.6,9075274,0,0,15.2]]),Wr(t,c,l,{w:21,rag:2.8}),t.cape(s,{x:-6.4,z:27,len:20,w:17,w2:22,c,c2:l,lin:2771486,n:5,wrap:3,rag:2.2}),ii(t,g=>i(g,[[5.8,5.2,9,5914664,0,0,-5],[6,5.4,1,3811864,0,0,-3],[6,5.4,1,3811864,0,0,-7]])),ni(t,f,Ln,{h:4}),Je(t,g=>{t.arm(g,c,8018490),t.sleeve(g,c,{w:7,e:h})}),t.hood(3824168,h,{d:2771486});for(let g of[1,-1])i(r,[[2,2,8,u,-2,g*6,22.4,0,g*.25],[2,2,6,u,-2,g*8.4,28.4,0,g*.5],[2,2,5,u,-2,g*11,31.4,0,g*.9],[1.8,1.8,5,u,.4,g*7,28.6,0,-g*.2,.4],[1.8,1.8,4,u,-2,g*10.4,25.4,0,g*1.2],[1.6,1.6,3.4,11044970,-1.6,g*12.6,33.8,0,g*.4]]);let x={n:20,r:3.2,h:15,s:3.4,cols:[15269848,12124058,m,3852378,1735226]};t.flame(a,2,0,-15.6,x),t.stance([.4,-.6],[-.4,-.6]);let M=t.grip(o,{x:2,z:-15.6,strike:"keep"});t.flame(M,0,0,0,x),e(M,2.2,2.2,2.2,14221256,0,0,.6,1)},Cyborg(n,t){let{A:e,I:i,H:s,L:r,R:a,live:o}=t,c=5922920,l=8028812,h=3817544,f=7329535;Vn(t,c),e(i,[[1.6,12,9,l,5.4,0,24.4],[1.2,3.6,3.6,f,6.4,0,24.6,1],[1.4,5,5,h,6,0,24.6]]);for(let y=0;y<3;y++)e(i,[[1.4,4.6,2,l,5.4,2.6,18.6-y*2.3],[1.4,4.6,2,l,5.4,-2.6,18.6-y*2.3]]);e(i,[[11,14.6,2,h,0,0,14.2],[11,15,1.6,l,0,0,28.8],[1.6,12,10,l,-5.4,0,23.6]]),t.arm(a,c,10134702,{w:5}),e(a,[[5.6,5.6,5,l,0,0,-9],[5.8,5.8,4.6,10134702,0,0,-13.4],[1.2,5.8,1,h,2.4,0,-12]]),t.arm(r,6975608,9081500,{w:5}),e(r,[[5.4,5.4,2,h,0,0,-6.4],[1,1,9,f,2.7,0,-8,1],[5.6,5.6,4.4,9081500,0,0,-13.2],[1,1,1,f,2.9,1.6,-13,1],[1,1,1,f,2.9,-1.6,-13,1]]),Je(t,y=>e(y,[[7.6,7.6,4.6,l,0,0,.6],[8,8,1,h,0,0,-1.6]])),ii(t,y=>e(y,[[6.6,6,6,6975608,.2,0,-3],[2,5.6,3,l,3,0,-6.4],[1,1,1,f,4,0,-6.4,1],[6.8,6.2,4.4,c,.2,0,-9.4]])),ni(t,h,6975608);for(let y of[1,-1])e(s,[[4,2,5,h,0,y*9.6,7.4],[2,1.4,2,f,1.4,y*10.4,7.4,1]]);e(s,[[1.2,1.2,6,h,4.6,-9.8,3.6,0,0,.6],[1.6,1.6,1.6,h,7.4,-9.6,1.4]]);let u=t.ropes(10,9100543,1),m=t.v3(0,0,0),x=t.v3(0,0,0),M=t.v3(0,0,0),g=t.v3(0,0,0);o.push((y,b)=>{let w=Math.floor(b*16);for(let v=0;v<2;v++){t.at(r,2,0,-14,m);let S=t.rnd(w+v*13)>.3;g.copy(m);for(let p=0;p<5;p++){if(!S){u.set(v*5+p,m,m,.01);continue}M.set(m.x+(t.rnd(w+p*3+v*7)-.5)*12,m.y+(t.rnd(w+p*5+v)-.5)*12,m.z+(t.rnd(w+p*7+v*3)-.3)*14),x.copy(g).lerp(M,.6),u.set(v*5+p,g,x,.7),g.copy(x)}}}),t.stance([.25,-.8],[-.25,-.8])},Illusionist(n,t){let{A:e,g:i,I:s,H:r,L:a,R:o,aura:c}=t,l=2105900,h=1381918,f=10491928,u=15790320;Ss(t,l,h,{under:f,ow:5.4,len:9,tail:6,collar:!1,btn:Kt}),e(s,[[1.1,2.6,5,u,5.6,0,26.4],[1.3,1.6,1.6,13113368,6,0,28.2],[1.2,1.6,2.2,13113368,6,1.5,28.2],[1.2,1.6,2.2,13113368,6,-1.5,28.2],[1.2,1,1,Kt,5.9,0,22],[1.2,1,1,Kt,5.9,0,19.6]]),t.cape(s,{x:-6.6,z:28,len:24,w:19,w2:25,c:h,lin:f,n:5,wrap:3.6});for(let g of[1,-1])e(s,[[2,1.4,9,h,-3.6,g*8.6,32.4,0,g*.2],[2,.6,8,f,-3.4,g*7.8,32.4,0,g*.2]]);e(s,[[1.4,15,8,h,-6,0,32]]),Di(t,l,1381391),Je(t,g=>{t.arm(g,l,u),e(g,[[5,5,1.6,u,0,0,-11.2]])});let m=i(r,-.5,0,15.8,0,-.06,0);e(m,[[22,22,1.4,h,0,0,0],[14,14,12,l,-.4,0,6.6],[14.4,14.4,2.4,13113368,-.4,0,2.2],[14.6,14.6,.8,2763830,-.4,0,12.4]]),e(r,[[1.4,7,1.6,h,10.3,0,3.4],[1.4,1.6,2.2,h,10.3,4,4.3],[1.4,1.6,2.2,h,10.3,-4,4.3],[1.4,1.2,1.2,h,10.3,5,5.6],[1.4,1.2,1.2,h,10.3,-5,5.6]]);let x=i(a,2,0,-15.6);e(x,[[.5,3.2,4.6,u,0,0,0],[.55,1.2,1.2,13113368,.05,0,.4]]),t.motes(c,8,(g,y,b)=>{let w=t.fr(y*.5+g/8),v=g*2.4+y;b.x=Math.cos(v)*(10+w*4),b.y=Math.sin(v)*(10+w*4),b.z=10+w*30,b.s=1.4*(1-w)+.2,b.c=g%2?13664511:16777215}),t.stance([.3,-.9],[-.2,-1.3]);let M=t.grip(o,{up:1,x:2.4,z:-15,strike:"keep"});for(let g=0;g<4;g++){let y=(g-1.5)*1.3,b=(g-1.5)*.32;e(M,[[.5,3.4,4.8,g%2?u:16183524,-g*.1,y,0,0,b],[.55,1.2,1.2,g%2?13113368:h,.05-g*.1,y+Math.sin(b)*-.6,Math.cos(b)*.6,0,b]])}}},S0={"Wolf Form"(n,t){n.ownHead=1,n.clear(n.head,n.legL,n.legR);let{A:e,g:i,I:s,H:r,live:a}=t,o=2502730,c=1581114,l=3424350,h=4861984,f=9071178,u=2759184,m=3810324,x=15788760,M=16764992,g=14200896;Ss(t,o,c,{under:10132104,ow:6,len:10.6,collar:!1,btn:l}),e(s,[[1.1,2.4,5,15920344,5.7,0,26],[1.3,1.4,8,11542560,6,0,23.2],[1.4,2.2,1.6,8392720,6.1,0,19.4],[1.4,2.6,3,g,5.9,4.8,24.6],[1.5,1.2,1.2,16773280,6.1,4.8,25,1],[10.8,14.4,1.8,c,0,0,15],[12,16,3,13148256,-.4,0,29.4],[6,14,4.4,h,-4,0,31.2],[2,12,2,u,-6.8,0,29.6]]);let y=i(s,-5.6,0,14.4,0,.85,0);e(y,[[5.2,5.2,3,u,0,0,-1],[5,5,12,h,0,0,-6.4],[4,4,4.4,f,0,0,-14]]),a.push((w,v)=>{y.rotation.x=Math.sin(v*(3+7*n.flow))*.35-(n.swS||0)*.5,y.rotation.y=.85+n.flow*.35}),ii(t,w=>e(w,[[6.4,6,9.4,2766160,0,0,-5],[6.6,6.2,1.2,c,0,0,-1.2],[9,6.6,3,m,1.6,0,-11.8],[9.2,6.8,.9,1707526,1.6,0,-13],[1.4,1,1.6,x,6.4,1.8,-12],[1.4,1,1.6,x,6.4,-1.8,-12]])),Je(t,w=>{t.arm(w,o,h,{w:5.4,l:12.6}),e(w,[[6.2,6.2,2.2,c,0,0,-10.4],[6.4,6.4,1.6,f,0,0,-12],[5.8,5.8,4.4,h,0,0,-14.2]]);for(let v=-1;v<=1;v++)e(w,[[1.2,1.2,4,x,2.2,v*1.9,-17.8,0,0,-.35]])}),e(r,[[13,14,12,h,-.5,0,6.6],[11,12,3,u,-1,0,13.4],[8,8,6.4,f,9,0,3.6],[6,7,2.4,h,9.4,0,7.2],[2.2,3.2,2.2,1052688,13.3,0,5.8],[7,7.4,1.6,8394776,9.5,0,.4],[1,1,1.6,x,12.6,2.4,1.2],[1,1,1.6,x,12.6,-2.4,1.2],[1,1,1.4,x,12.6,.9,1.4],[1,1,1.4,x,12.6,-.9,1.4],[6,15,3,u,-1,0,-.6],[1,2.4,2,M,6.2,3.2,8.6,1],[1,2.4,2,M,6.2,-3.2,8.6,1],[1.2,3,1,u,6.3,3.2,10.2],[1.2,3,1,u,6.3,-3.2,10.2]]);for(let w of[1,-1])e(r,[[6,2.4,6,h,0,w*7.6,4,0,w*-.2],[3,3,7,h,-2,w*4.8,16,0,w*-.15],[1,1.6,4,f,-.4,w*4.8,15.8,0,w*-.15]]);let b=i(r,0,0,13.6,0,-.1,0);e(b,[[14.6,14.6,4.4,o,-1,0,1.8],[15,15,1.2,c,-1,0,-.2],[6,13,1.2,1052696,6.4,0,-.4],[1,3,3,g,6.2,0,2.4],[1.1,1.6,1.6,16773280,6.3,0,2.4,1]]),t.stance([.35,-.55],[-.35,-.55])}};var Za={"Gloom Eye":{k:1.154,jaw:31,glow:"",pal:[722194,16312799,2363688,3613770,6377086,4929892,7564182,13872040,8481485,10774909,9318197,8868713,5382193,12420498,15913151,16038063],rows:["           feegefffaa           ","         fggggffffgeeca         ","        ggefegggggffffdh        ","      gefffggefeegfeefdcja      ","     efffgggffacaaacfeedcaa     ","     nffggffccljjllaadffddc     ","    ffdggdcflnnppoojmdcdfdcd    ","   efdgedajjoobbbboopjcafddad   ","   fdeefaljbbbbbbbbboonaaddcc   ","  effedaljobbbbbbbbboopnmddcaa  ","  edffdmnpobbbbbbedejpppjaddaa  "," dddffajnooobbbobgeefjophadddaa "," cedfmlnpooobbbobbfeefjppladdac "," cdffcljhooobbdghbaaeedoppcdddd ","hdeffljppoobbbdiaaaacecoopadddcc","dffdflljpoooobdiaaaacidpphaddaca","fffdfdljhppooofgfaaciiappladcjla","eefdfgllhpppoonegdcdiimppjddcmna","eeffcgfljlhppoonfeiifdppnadccdha","egfffceecjnppooomccccppjacdcddca","degfffcdedlnpnppoooppnjjafacddda","ddeeffccdggfajjnohpjjaccffadfdda","fdfffedfeffeefgcalaaeaaffcacfdaa","fdeeddggeeeeeeefceceeeeaacecdddc","feedeeecaaaaececeeffddacmmcladdn","fedfgecmmcmkkmcccmaccmkmmmafafdn","eddfeacccdcmmkkkkkkkkmmcmacdcfda","fceeaahaoaaommmalmclmchcnaddacda","dcdaaaaaoaaomohahlaohoaaaadcaaa ","ddeaaaaaaaaaahhahoabmoaaaddaacaa"," efaaaaaaaaaaaaaaaaaaaaaaaaaana "," eaaaaaaaaaaaaaaaaaaaaaaaaaacnc "," aaaaaaccacaaaaaaaaaaaaaaafddad ","  aaaahaccmmaaaaacaacaaaccdaaa  ","  acahhaaammmacaaccaccaacdfaaa  ","   cclhaahamcmmmmcccccbaddfaa   ","   fccacjhaaolmcccacaaoaafdaa   ","    dakmnnahhaaccmoahcnacada    ","     ecmmkcmhacoclonhcccddc     ","     ceeckkmjcmhfchcnckdfcd     ","      cffcakmkkkkmckccdfaa      ","        fegccccmmcccdddc        ","         eeegeeeeeggfdc         ","           dfdfaaaacc           "]},"Banshee Phantasm":{k:.954,jaw:21,glow:"a",pal:[14743025,461340,1777977,12837857,4345445,5794177,10075332,2831436,9086643,11324624,7308693],rows:["     djbefkechgj    ","    dhcefjjjhbbig   ","   deefjkfdjfebhge  ","  dkfeddjkdggdecgjb ","  dffddiiakjjagcggb "," jekgihhcddddffhcgcb"," jbhebccbdddbbhhcijb","jcbbbbbbbdddbbbcbgjb","jibbcaebbkddbbebbhd ","jbbbddabcgddbkakbhh ","cbbbkddbedddckadchh ","gbfcbcccddhacbcbchj ","kbfdbbcddeckdccbbhh ","fckgcedddcdcdfhdbhg ","bceghjddgjhiddedbig ","cchjhjddbbccjdedbig ","cchefdjebbbbcdhbbgk ","cchefdjbbbbbcdcbbgb ","ccefkdbbbbbbejbbghb ","ccefkgbbbbbbibccfgb ","cchfebbbbbbbibccfgb ","ccffjbbbbbbeibhcfgb ","ccfijbbbbbbfcbehkeb ","cccfhbbbbbbkbbeckec ","cchfjbbbbbbkbbeekec ","cchfjbbbbbbkbbbkkkc "," ccejfbbbbeebbbikec "," ccfjihbgbjbcbbgkefh","  heihiidbcbcbbgkck ","  cefcbccjbchcbgbck ","   chgckdechhhbgbb  ","    cfgjbchhehbgb   ","     cccchhhehcg    ","      ccchheech     "]},"Chitin Horror":{k:1.292,jaw:-1,glow:"abc",pal:[15159632,11801897,13576269,722708,3552082,5596290,6980768,4673133,8498371,1840428,5639963,16241621],rows:["       fghfhhedhideh       ","     hhhffhhedgfiejeed     ","    eeehhhhedfffihfdeje    ","   eeeeeeddhgghhfefgddjd   ","  eeeeejdgggggghfieggedj   "," eeeeedggggggggghfhffghd   "," eeeedgfggiggggghhihfggf   ","hheejhffhgdgigggheihggdhd  ","heedhfhghjaajgggfhihfgdjhd ","heejggffhhbajgggffiffdljhd ","eddhhdfggfdkdigggffigfbjddd","ddhhdbbdhffffffgggfigfeeejd","dhfjkalcdifffhiggghhhggfaed","dhfhkcccdhghfhgggfhghgffkcj","ddhhdcbbjhhghffgggegeffgkjj","dddhfkkdhhgihihggggifggidjj","ddjddhffehhdjiifggfghhiidj "," dheddjeddcbljfifhfeefiedd ","  deeddjedcallkiiffeeghka  ","  djjjeefjaaacdjifhehgdb   ","   hddddfjccccdjgfeehdd    ","     heddfddccddeffeff     ","      eedjgjddhddehhe      ","        jdddhffdjd         "]},"Spore Brute":{k:1,jaw:19,glow:"a",pal:[16110669,788243,4670554,1973549,4151630,3224643,7365501,13422990,9470366,6183778,2956057,11746600,6236453,6988917],rows:["      eeeejeeffffffd      ","     feeeeeccffgjccdd     ","    gffefffffciiggcfdf    ","   gigcffffciiiiiijdddf   ","  ibgiijfjiiiiffdjcfddfd  ","  bbbcgcdcigcbkbbdffddfd  "," dbbabdbbbfbbkalbdfcfdfff "," bbbmbbcbbbbbbbmdggcfdfff ","bbgddcdfiibcfcdciggcfdfeff","bdidjiiiibgjddjiiicfdfnhnb","ddcdcbdibbdgfdffjdfddenhhf","dbccjgffdgccfffddbbddnnnne","dbcjjciiiiccggjdbbdfdnnefn","dbfjcdbbbbbbjgccbbfedneeff","dbdkkjjhhjmebbccfddnnneedd"," bdhhhbhhfhhkjbfffdffeejdb"," bkhjkbbbbnhkbbdcfdbdfnefd","ddbhfbkkbbnkbbbbdcfbdfddfd","ddbjbbmkkbmkmkkkbccbdffbdd"," ddbbbmkkbkbmmkmbfcbdffbbb"," ddbbbmmkmmmlmmmkffbdffdbb"," ddbbkmmmmllllmkbffbddfbbb"," ddbbbmmmllllmkkbdcfddbbbb"," ddbkkkkmlllmefkbdcfddbbb "," dddkhbbklmlkejhbccbbbbdd ","  ddbhibkfdkbhhjbdcbbbdd  ","  ddbnihhkhmbhibbcfbbddd  ","   bbddfigbidbbggfdbbdd   ","    bfcfddddfeejcdbbbd    ","     bbjfnnnjjjddbbbd     ","      bddfffdddbbbbd      ","        bbbbbdbbbb        "]}};var A0=Li(1,1,1),E0=new Map,ar=.55,ri=Math.PI*2,ye=(n,t,e)=>Math.max(t,Math.min(e,n)),Wn=(n,t,e)=>n+(t-n)*e,cr=n=>n-Math.floor(n),Oe=n=>cr(Math.sin(n*127.1+311.7)*43758.5453),si=new Ce,T0=new ue,or=new ue,df=new Ot,ul=new Ee,fl=new Ee,ai=new q,sr=new q,es=new q,pf=new q,R0=new q(1,0,0),ja=new hn;si.rotation.order="ZYX";function Py(){let n=new Ie({color:16777215}),t={value:0};return n.userData.flash=t,n.onBeforeCompile=e=>{Ms(n,e),e.uniforms.uFlash=t,e.fragmentShader=`uniform float uFlash;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(uFlash*.5);`)},n}var Dy=(n,t,e,i)=>{let s=ye(Math.hypot(e,i),Math.abs(n-t)+.5,n+t-.2),r=Math.atan2(i,e),a=Math.acos(ye((n*n+s*s-t*t)/(2*n*s),-1,1)),o=Math.acos(ye((n*n+t*t-s*s)/(2*n*t),-1,1));return[a-r,Math.PI-o]};function Ny(n){let t=new Map,e=new Map,i=[],s=new Yt,r=new Yt;s.add(r);let a={root:s,inner:r,key:n,boss:1,vmats:[],vmeshes:[],live:[],pieces:[],legs:[],alpha:1,ev:{}},o=()=>{let w=hf();return i.push(w),a.vmats.push(w),w},c=o(),l=(w,v,S,p,d,_,A,E,T,C,D,R,N,O)=>{let z=t.get(w);z||t.set(w,z=[]),z.push({w:v,d:S,h:p,c:d,x:_,y:A,z:E,g:T?1:0,rx:C||0,ry:D||0,rz:R||0,lit:N,f:O})},h=(w,v,S,p,d,_,A)=>{let E=new Yt;return E.position.set(v||0,S||0,p||0),E.rotation.set(d||0,_||0,A||0),w.add(E),E},f=(w,v,S,p,d,_,A,E,T)=>{T=T||Math.max(4,Math.round(A/2.6));let C=2*A/T;for(let D=0;D<T;D++){let R=-1+(D+.5)*2/T,N=Math.sqrt(Math.max(.05,1-R*R)),O=d*N,z=_*N,G=typeof E=="function"?E(R,D):E,U=p+R*A;l(w,2*O,2*z*.62,C+.12,G,v,S,U),l(w,2*O*.86,2*z*.86,C+.12,G,v,S,U),l(w,2*O*.62,2*z,C+.12,G,v,S,U)}},u=(w,v,S,p,d,_,A,E,T,C,D=4)=>{ai.set(0,0,1).applyEuler(ja.set(E||0,T||0,0));for(let R=0;R<D;R++){let N=_*(1-R/D*.72),O=(R+.5)*d/D;l(w,N,N,d/D+.5,A[Math.min(A.length-1,R)],v+ai.x*O,S+ai.y*O,p+ai.z*O,C&&R===D-1,E,T,0)}},m=(w,v,S)=>{let p=v.k*(S.s||1),d=v.rows,_=d.length,A=Math.max(...d.map(k=>k.length)),E=A*p/2*1.06,T=_*p/2*1.06,C=S.A,D=S.x||0,R=S.z||0,N=(k,Y)=>{let j=d[Y];return j&&k>=0&&k<j.length&&j[k]!==" "?j[k]:null},O=S.egg,z=(k,Y)=>{let j=(A/2-k-.5)*p,et=(_/2-Y-.5)*p;return Math.max(.8,C*Math.sqrt(Math.max(0,1-(j/E)**2-(et/T)**2)),O?O[0]*Math.sqrt(Math.max(0,1-(j/O[1])**2-((R+et-O[3])/O[2])**2))+.8-D:0)},G=v.jaw>=0&&S.jaw!==!1?h(w,D,0,R+(_/2-v.jaw)*p):null,U=G?G.position.z:0;for(let k=0;k<_;k++)for(let Y=0;Y<A;Y++){let j=N(Y,k);if(!j)continue;let et=z(Y,k),W=(ie,I)=>!N(ie,I)||z(ie,I)<et-.05,st=1;W(Y-1,k)&&(st|=4),W(Y+1,k)&&(st|=8),(W(Y,k-1)||G&&k===v.jaw)&&(st|=16),(W(Y,k+1)||G&&k===v.jaw-1)&&(st|=32);let pt=G&&k>=v.jaw,wt=(A/2-Y-.5)*p,bt=R+(_/2-k-.5)*p,zt=S.col?S.col(j,Y,k):v.pal[j.charCodeAt(0)-97];l(pt?G:w,et,p,p,zt,pt?et/2:D+et/2,wt,pt?bt-U:bt,v.glow.includes(j),0,0,0,ar,st)}if(G){let k=z(A/2,v.jaw)*.72;l(w,k,A*p*.42,p*3.4,S.mouth||1443596,D+k/2,0,U-p*1.7)}return{jaw:G,k:p,at:(k,Y)=>({x:D+z(k,Y),y:(A/2-k-.5)*p,z:R+(_/2-Y-.5)*p})}},x=(w,v)=>(v.hip=h(w,v.x,v.y,v.z,0,0,v.yaw),v.th=h(v.hip),v.kn=h(v.th,v.l1,0,0),v.build&&v.build(v.th,v.kn,v),a.legs.push(v),v),M=(w,v,S,p)=>{let d={pa:w,n:v,col:S,f:p};return a.pieces.push(d),d},g=(w,v)=>{let S=0,p=0,d=0,_={p:0,yw:0,l:4,w:2,th:2};return M(w,v.n,v.col,(A,E,T,C)=>{A||(S=v.x,p=v.y,d=v.z),v.link(A,E,_,C);let D=Math.cos(_.p),R=D*Math.cos(_.yw),N=D*Math.sin(_.yw),O=-Math.sin(_.p);T.position.set(S+R*_.l/2,p+N*_.l/2,d+O*_.l/2),T.rotation.set(0,_.p,_.yw),T.scale.set(_.l*1.12,_.w,_.th),S+=R*_.l,p+=N*_.l,d+=O*_.l})},y=(w,v,S)=>{let p=rl(new Xe({color:16777215})),d=new Rn(A0,p,v),_={x:0,y:0,z:0,s:0,c:0};i.push(p),d.frustumCulled=!1,d.userData.motes=1,w.add(d),a.vmeshes.push(d);for(let A=0;A<v;A++)d.setColorAt(A,df.setHex(16777215));return a.live.push((A,E)=>{for(let T=0;T<v;T++)_.s=0,_.c=16777215,S(T,E,_,A),si.position.set(_.x,_.y,_.z),si.rotation.set(0,0,0),si.scale.setScalar(_.s>0?_.s:1e-4),si.updateMatrix(),d.setMatrixAt(T,si.matrix),d.setColorAt(T,df.setHex(_.c));d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0}),d},b=(...w)=>{let v=o();for(let S of w)e.set(S,v);return v};return a.join=()=>{let w=0;t.forEach((S,p)=>{let d=n+"|"+w++,_=E0.get(d);_||(_=lf(S),E0.set(d,_));let A=new se(_,e.get(p)||c);A.castShadow=!0,p.add(A)}),a.boxes=0,t.forEach(S=>{a.boxes+=S.length}),t.clear();let v=a.pieces.reduce((S,p)=>S+p.n,0);if(v){let S=Py();i.push(S),a.vmats.push(S);let p=new Rn(A0,S,v);p.frustumCulled=!1,p.castShadow=!0,r.add(p),a.pm=p,a.vmeshes.push(p),a.boxes+=v;let d=0;for(let _ of a.pieces)for(let A=0;A<_.n;A++)p.setColorAt(d++,df.setHex(typeof _.col=="function"?_.col(A):_.col))}Xa(a,!0),a.dispose=()=>{i.forEach(S=>S.dispose()),a.vmeshes.forEach(S=>S.dispose())}},a.J={p:l,g:h,blob:f,prism:u,relief:m,leg:x,piece:M,chain:g,motes:y,glow:b},a}function gf(n,t,e){let i=n.inner,s=i.rotation.y;for(let r of n.legs){let a=t.ph+r.ph,o=Math.sin(a)*t.wk,c=Math.max(0,Math.cos(a))*r.lift*t.wk,l=e&&e(r)||{},h=r.z+i.position.z-r.x*Math.sin(s),f=(l.out||0)+(r.fwd?o*r.swing:0),[u,m]=Dy(r.l1,r.l2,r.D+f,h-c-(l.up||0));r.hip.rotation.z=r.yaw+(r.fwd?0:o*r.swing)+(l.yaw||0),r.th.rotation.y=-u,r.kn.rotation.y=m}}function L0(n,t,e,i,s,r,a,o,c,l,h){let f=n.inner;or.identity();for(let x=t.parent;x&&x!==f;x=x.parent)x.updateMatrix(),or.premultiply(x.matrix);ai.copy(t.position).applyMatrix4(or),sr.set(r-ai.x,a-ai.y,o-ai.z);let u=sr.length()||.001;sr.divideScalar(u),u=ye(u,Math.abs(i-s)+.5,i+s-.2);let m=Math.acos(ye((i*i+u*u-s*s)/(2*i*u),-1,1));es.set(c,l,h),es.addScaledVector(sr,-es.dot(sr)),es.lengthSq()<1e-6&&es.set(0,0,1),es.normalize(),pf.copy(sr).multiplyScalar(Math.cos(m)).addScaledVector(es,Math.sin(m)),ul.setFromUnitVectors(R0,pf),fl.setFromRotationMatrix(or).invert(),t.quaternion.copy(fl).multiply(ul),es.copy(sr).multiplyScalar(u).addScaledVector(pf,-i).normalize(),fl.setFromUnitVectors(R0,es),e.quaternion.copy(ul.invert()).multiply(fl)}var Uy=new hn(0,0,0,"ZYX"),Fy=(n,t,e)=>(ja.setFromQuaternion(ul.setFromEuler(Uy.set(n,t,e,"ZYX")),"XYZ"),[ja.x,ja.y,ja.z]),rr=(n,t,e,i,s,r=0)=>({x:(n+r)*Math.cos(s)*Math.cos(i),y:(t+r)*Math.cos(s)*Math.sin(i),z:(e+r)*Math.sin(s)}),Ve={dk:2363964,body:4727930,mid:6829228,light:9457884,pale:12092148,tip:14466303,pink:16735936,pink2:16751320},Xr=[Ve.mid,Ve.light,Ve.pale,Ve.tip],C0=[[-10,0,40,46,10,0,-.1],[-1,6,40,34,7.5,-.38,.16],[-1,-6,40,34,7.5,.38,.16],[-17,8,40,38,8,-.48,-.26],[-17,-8,40,38,8,.48,-.26],[-5,14,36,26,6.5,-.86,.06],[-5,-14,36,26,6.5,.86,.06],[-27,0,38,30,7.5,0,-.66],[-22,15,34,22,6,-.95,-.4],[-22,-15,34,22,6,.95,-.4],[6,0,38,22,6,0,.4]];function P0(n){let{p:t,g:e,blob:i,prism:s,leg:r,motes:a,glow:o}=n.J,c=n.inner;n.H=88,n.stride=34;let l=e(c);n.body=l,i(l,-10,0,34,22,21,14,u=>u>.45?Ve.light:u>-.15?Ve.mid:Ve.body),i(l,9,0,30,13,15,11,u=>u>.35?Ve.mid:Ve.body);for(let u=0;u<10;u++){let m=u%2?1:-1,x=-24+(u>>1)*7;s(l,x,m*19,32,8+Oe(u)*5,3.4,Xr,-m*1.2,-.2)}let h=e(l,21,0,28);n.head=h,i(h,0,0,0,8,12,9,u=>u>.25?Ve.mid:Ve.dk),t(h,2.4,17,11,Ve.dk,7,0,-.5);for(let u of[1,-1])t(h,1.6,2.8,2.8,Ve.pink,8.6,u*3.3,1.6,1,0,0,0,ar),t(h,1.4,1.9,1.9,Ve.pink2,8.2,u*7,3.2,1,0,0,0,ar),s(h,7,u*4.5,5,7,2.6,Xr,-u*.5,.5),s(h,4,u*7.5,7,9,2.8,Xr,-u*.7,-.3),s(h,-1,u*3,8,11,3.2,Xr,-u*.25,-.55),t(h,1.2,5,1.4,Ve.light,8.4,u*5,-2.6);n.fang=[1,-1].map(u=>{let m=e(h,7,u*3.6,-5.5);return t(m,3,2.6,6,Ve.mid,1,0,-2),t(m,2.6,2.2,4.5,Ve.pale,2,-u*.9,-5.6,0,0,0,u*.35),t(m,2,1.6,2.4,Ve.tip,2.6,-u*1.9,-8,1),m}),n.cry=C0.map(([u,m,x,M,g,y,b])=>{let w=e(l,u,m,x,y,b,0);return s(w,0,0,-4,M+4,g,Xr,0,0,!0,5),w}),n.cmat=o(...n.cry);let f=(u,m,x)=>{t(u,x.l1,4.6,4.6,Ve.body,x.l1/2,0,0),t(u,x.l1*.55,3.2,1.6,Ve.light,x.l1*.5,0,2.6),s(u,x.l1-2,0,2,10,3.2,Xr,0,-.45,!0),t(m,x.l2,3.6,3.6,Ve.body,x.l2/2,0,0),t(m,x.l2*.6,2.4,1.4,Ve.light,x.l2*.42,0,2.2),t(m,5,2.4,2.4,Ve.pale,x.l2-2,0,0,1)};for(let u of[1,-1])for(let m=0;m<4;m++)r(l,{x:15-m*9.5,y:u*14,z:28,yaw:u*(.62+m*.58),l1:26,l2:34,D:34,ph:(m+(u>0?0:1))%2*Math.PI+m*.4,lift:7,swing:.22,j:m,s:u,build:f});a(n.root,14,(u,m,x,M)=>{if(M.still||M.act==="die"||M.buried)return;let g=u>>1,y=m*1.6+g/7*ri;x.x=Math.cos(y)*46,x.y=Math.sin(y)*46,x.z=36+Math.sin(y*2+g)*4+(u&1?2.6:0),x.s=u&1?1.8:2.8,x.c=g%2?12615935:16740512}),n.pose=(u,m)=>{let{t:x,tel:M,act:g,die:y}=m,b=n.ev,w=m.fin===0?m.fq:0,v=m.fin===1?m.fq:0,S=g==="spray"?M:0,p=ye(1-(x-b.spray)/.3,0,1),d=g==="slam"?M:0,_=ye(1-(x-b.slam)/.4,0,1),A=g==="aim"?M:0,E=g==="charge"?1:0;c.position.z+=Math.abs(Math.sin(m.ph*2))*1.1*m.wk-5*A-4*E+5*d-3*_,c.rotation.y+=-.16*S+.08*p-.44*d+.16*_+.1*A+.14*E-.12*w;let T=Math.max(S,p,d,w,v,m.sg*.5,y>0?.7:0);n.fang.forEach((R,N)=>{R.rotation.z=(N?-1:1)*T*.55,R.rotation.y=-T*.3}),n.cmat.userData.flash.value=Math.max(m.hf,S*.55,w>0?w*.7+Math.sin(x*30)*.15:0,v*.4);let C=m.fin===1?x-b.finTel:-1,D=ye((x-b.finEnd)/1.6,0,1);n.cry.forEach((R,N)=>{let[O,z,G,,,U,k]=C0[N];R.position.set(O,z,G),R.rotation.set(U+(w>0?Math.sin(x*40+N)*.05*w:0),k+p*.1*Math.sin(N),0);let Y=D<1?1-Math.pow(1-D,3):1;if(C>=0){let j=Math.max(0,C-N*.03);R.position.z+=j*j*520,R.position.x+=j*40*Math.cos(N*2.4),R.position.y+=j*40*Math.sin(N*2.4),R.rotation.z=j*9,Y=j>.55?0:1}if(y>0){let j=ye((y-.25)/.75,0,1);R.position.x+=Math.cos(N*2.4)*j*60,R.position.y+=Math.sin(N*2.4)*j*60,R.position.z+=j*40-j*j*90,R.rotation.x+=j*6*(N%2?1:-1)}R.scale.setScalar(Math.max(.001,Y)),R.visible=Y>.002}),gf(n,m,R=>{let N=R.j<2;if(y>0){let O=ye(y/.4,0,1);return{out:-R.D*.62*O,up:(R.z+12)*O}}return{up:N?d*(18+6*R.j)-_*2:0,out:A*5+m.sg*7+(N?d*-6:0),yaw:E*(R.j<2?-.08:.08)*R.s}})}}var un={body:2760768,mid:3812436,top:4930154,fleck:6968720,cream:15913151,iris:8152780,iris2:5654684,pupil:722194,red:13782622,lid:3944022,tent:3812434,tent2:3023684,tip:6048380},mf=[[1.25,.62],[1.8,.22],[2.35,.72],[2.75,.12],[-1.3,.5],[-1.95,.18],[-2.45,.66],[3.14,-.3]];function Oy(n){let{p:t,g:e,blob:i,relief:s,piece:r,chain:a,motes:o,glow:c}=n.J,l=n.inner;n.H=96,n.stride=60;let h=e(l,0,0,54);n.body=h;let f=27,u=30,m=30;i(h,0,0,0,f,u,m,_=>_>.55?un.top:_>-.3?un.mid:un.body,14);for(let _=0;_<30;_++){let A=1+Oe(_)*4.28,E=(Oe(_+40)-.5)*2.2,T=rr(f,u,m,A,E,.4);t(h,1.6,1.6+Oe(_+9)*1.6,1.6,_%3?un.fleck:un.top,T.x,T.y,T.z)}let x=Za["Gloom Eye"],M=18,g=15.5,y=4.7,b=s(h,x,{x:3,z:3,A:25,egg:[f,u,m,0],col:(_,A,E)=>(A-M)**2+(E-g)**2<y*y&&!"bophnjl".includes(_)?un.cream:x.pal[_.charCodeAt(0)-97]});n.jaw=b.jaw;let w=b.at(M,g),v=e(h,w.x+.4,w.y,w.z),S=x.k;n.eye=v,n.eye0=w;for(let _=-3;_<=3;_++)for(let A=-3;A<=3;A++){let E=A*A+_*_;E>11||t(v,1,S,S,E<=2?un.pupil:E<=5?un.iris2:un.iris,E<=2?.5:0,A*S,_*S,0,0,0,0,ar)}t(v,1,S,S,16777215,.9,-S,S,1),n.emat=c(v);for(let[_,A]of mf){let E=rr(f,u,m,_,A,.6),T=rr(1,1,1,_,A),[C,D,R]=Fy(0,-A,_);t(h,2.6,4.6,4.6,un.cream,E.x,E.y,E.z,0,C,D,R,ar),t(h,1.2,2,2,un.red,E.x+T.x*1.3,E.y+T.y*1.3,E.z+T.z*1.3,1,C,D,R)}r(h,mf.length,un.lid,(_,A,E)=>{let[T,C]=mf[_],D=rr(f,u,m,T,C,1.3),R=n.dead?1:n.wide>.5?0:cr(A*.21+_*.37)<.035||cr(A*.13+_*.61)<.02?1:.12,N=.3+4.6*R;E.rotation.set(0,-C,T),ai.set(0,0,2.4-N/2).applyEuler(E.rotation),E.position.set(D.x+ai.x,D.y+ai.y,D.z+ai.z),E.scale.set(2.2,5,N)});let p=e(h,0,0,4);n.back=p;{let _=-f+1;t(p,4,9,9,un.cream,_,0,0,0,0,0,0,ar),t(p,1.4,5,5,15769632,_-2.2,0,0,1),t(p,1,2,3.4,un.pupil,_-2.9,0,0,0,0,0,0,ar)}n.bmat=c(p),r(p,2,un.lid,(_,A,E)=>{let T=_?1:-1,C=4.8*(1-(n.open||0))+.4;E.position.set(-f-1.4,0,T*(4.8-C/2)),E.scale.set(2.6,10,C)});let d=[];for(let _=0;_<12;_++){let A=.7+_/11*(ri-1.4),E=[.42,-.18,-.62][_%3]+(Oe(_+3)-.5)*.2,T=rr(f,u,m,A,E,-2);d.push({az:A,el:E,q:T,cs:Oe(_+7)<.5?-1:1,ph:Oe(_+11)*ri})}for(let _ of[1,-1]){let A=_*.42,E=-.82,T=rr(f,u,m,A,E,-2);d.push({az:A,el:E,q:T,cs:_,ph:Oe(_+30)*ri})}n.tw={up:0,whip:0,spread:0,limp:0};for(let _ of d)a(h,{n:7,x:_.q.x,y:_.q.y,z:_.q.z,col:A=>A===6?un.tip:A%2?un.tent2:un.tent,link:(A,E,T)=>{let C=n.tw,D=Math.sin(E*2.1-A*.7+_.ph)*(.22+.1*C.spread)*(1-C.limp);T.p=Wn(.18-_.el*.55-A*.13,Math.PI/2*.92,C.limp)-C.up*(.9+A*.1)+C.whip*(.5+A*.05)-C.spread*.3+D,T.yw=_.az+(A*.09*_.cs+Math.sin(E*1.3-A*.5+_.ph)*.18)*(1-C.limp),T.l=5.6,T.w=T.th=6.2-A*.62}});o(n.root,44,(_,A,E,T)=>{if(T.still||T.act==="die")return;if(_<8){let z=_>>1,G=A*.7+z*1.6,U=Math.sin(A*3+z)>.85;if(E.x=Math.cos(G)*58,E.y=Math.sin(G)*58,E.z=54+Math.sin(G*1.3)*16,_&1){if(U)return;E.x+=Math.cos(G)*1.6,E.y+=Math.sin(G)*1.6,E.s=1.4,E.c=12737126}else E.s=U?.6:3,E.c=16315620;return}let C=_-8,D=C/12|0,R=cr(A*.4+D/3),N=C%12/12*ri,O=36+R*44;E.x=Math.cos(N)*O,E.y=Math.sin(N)*O,E.z=50,E.s=3.2*(1-R)+.4,E.c=3813210}),n.pose=(_,A)=>{let{t:E,tel:T,act:C,die:D}=A,R=n.ev,N=A.fin===0?A.fq:0,O=A.fin===1?A.fq:0,z=C==="beamAim"?T:0,G=C==="beam"?1:0,U=C==="slam3"?T:0,k=ye(1-(E-R.slam3)/.35,0,1),Y=C==="pulse"?T:0,j=C==="gaze"?T:0,et=C==="call"?1:0,W=C==="slam"?T:0,st=ye(1-(E-R.slam)/.35,0,1);if(l.position.z+=(D<0?Math.sin(E*1.25)*3:0)+N*8+O*8-W*6-st*4,l.rotation.y+=-.12*z+.08*G-.1*Y+.12*W-.18*st,D>0){let V=ye(D/.45,0,1),J=Math.abs(Math.sin(ye((D-.45)/.3,0,1)*Math.PI))*6;l.position.z-=V*V*24-J,l.rotation.x+=V*.5}let pt=n.tw,wt=A.ez;pt.up+=(U+Y*.6+N*.5-pt.up)*wt(10),pt.whip+=(k+st-pt.whip)*wt(25),pt.spread+=(Y+N+O+G*.5-pt.spread)*wt(8),pt.limp+=((D>0?1:A.sg*.5)-pt.limp)*wt(6),n.wide=Math.max(Y,N,O,j,G),n.dead=D>0,n.jaw&&(n.jaw.rotation.y=Math.max(et*.5,Y*.45,U*.3,k*.35,N*.55,O*.6,W*.35,A.ht*.2,A.sg*.25,D>0?.5:0));let bt=D>0?0:A.sg>.1?Math.cos(E*9)*2.2:j||G||z||A.fin>=0?0:Math.sin(E*.9)*1.6,zt=D>0?3.2:A.sg>.1?Math.sin(E*9)*2.2:j||G||z||A.fin>=0?0:Math.sin(E*.6);n.eye.position.set(n.eye0.x+.4,n.eye0.y+bt,n.eye0.z+zt);let ie=1-.35*Math.max(z,j,G,O);n.eye.scale.set(1,ie,ie),n.emat.userData.flash.value=Math.max(A.hf,z*.6,G*.9,j*.5,N*.8,O);let I=_.eyeT>0?1:0;n.open=(n.open||0)+(I-(n.open||0))*wt(I?10:6),n.back.rotation.z=I||n.open>.05?(_.eyeA||0)-(_.face||0):0,n.bmat.userData.flash.value=Math.max(A.hf,n.open*.6)}}var De={robe:5663114,robe2:7110816,fold:9676740,dk:3819618,skin:11715284,claw:14871282,hair:9084088,hair2:6847128,hair3:11846874,bone:13161698};function zy(n){let{p:t,g:e,blob:i,relief:s,chain:r,motes:a}=n.J,o=n.inner;n.H=122,n.stride=70;let c=e(o,4,0,78,0,.3,0);n.body=c,i(c,0,0,0,8,12,12,g=>g>.3?De.robe2:De.robe),t(c,9,26,5,De.robe2,0,0,9);let l=e(c,5,0,19);n.head=l,i(l,-4,0,0,8,9,12,g=>g>.25?De.hair2:De.skin);let h=Za["Banshee Phantasm"],f=s(l,h,{x:0,z:0,A:8.5});n.jaw=f.jaw,t(l,15,21,4,De.hair2,-3,0,15),t(l,10,16,3,De.hair,-3,0,17.4);for(let g of[1,-1])t(l,13,3,26,De.hair,-2.5,g*10.6,0),t(l,6,2,20,De.hair2,1.5,g*10.8,-5);t(l,4,18,28,De.hair2,-10.5,0,0),n.flow=0;for(let g=0;g<11;g++){let y=(g-5)*1.8,b=8-Math.abs(g-5)*1.4+Oe(g)*3,w=Oe(g+5)*ri,v=6.4+Oe(g+9)*1.8;r(l,{n:8,x:-11,y,z:b,col:S=>S%3===2?De.hair3:g%2?De.hair2:De.hair,link:(S,p,d)=>{let _=n.flow;d.p=Wn(.62+S*.1,.12+S*.03,ye(_,0,1.5)/1.5)+Math.sin(p*1.6-S*.8+w)*(.08+.06*_),d.yw=Math.PI+y*.05*(1+S*.2)+Math.sin(p*1.1-S*.6+w)*.12*(1+_),d.l=v,d.w=3.6-S*.24,d.th=1.5}})}for(let g of[1,-1])for(let y=0;y<2;y++){let b=Oe(y+g*3+40)*ri;r(l,{n:5,x:-1-y*3,y:g*(9+y*1.5),z:2,col:w=>(w+y)%2?De.hair2:De.hair,link:(w,v,S)=>{S.p=1.25+w*.05+Math.sin(v*1.5-w*.7+b)*.08,S.yw=g*(Math.PI/2+.5+y*.5),S.l=6,S.w=3.4-w*.3,S.th=1.6}})}let u=[],m=9,x=6.7,M=e(c,-1,0,-7);for(let g=0;g<m;g++){let y=g/(m-1),b=Wn(16,40,y),w=Wn(22,50,y*y*.4+y*.6),v=-y*10,S=(b+w)*.36;t(M,b,w,x+.6,De.robe,v,0,-x/2),t(M,S,S,x+.4,De.robe2,v,0,-x/2,0,0,0,Math.PI/4);for(let p=0;p<3;p++)t(M,.8,w/3*.3,x+.6,De.fold,v+b/2+.2,-w/2+(p+.5)*w/3,-x/2);u.push(M),g<m-1&&(M=e(M,0,0,-x))}n.rings=u;for(let g=0;g<18;g++){let y=g/18*ri,b=Oe(g)*ri,w=Math.max(0,-Math.cos(y)),v=5+w*3;r(u[m-1],{n:5,x:Math.cos(y)*18-10,y:Math.sin(y)*23,z:-x+.5,col:S=>(g+S)%2?De.robe:De.dk,link:(S,p,d)=>{let _=n.flow;d.p=Math.PI/2-.12-w*.35-S*.05-_*.22+Math.sin(p*3-S+b)*.16,d.yw=y,d.l=v,d.w=5.4-S*.8,d.th=1.4}})}n.arm=[1,-1].map(g=>{let y=e(c,2,g*13,5),b=e(y,17,0,0),w=e(b,16,0,0);t(y,17,4.4,4.4,De.skin,8.5,0,0),t(y,12,6.6,5.4,De.robe2,5,0,0),t(b,16,3.8,3.8,De.skin,8,0,0),t(b,8,5.4,4.8,De.robe,3.5,0,0),t(w,5,5.6,2.2,De.skin,2.4,0,0);for(let v of[-2,0,2])t(w,7.5,1.1,1.1,De.claw,8,v,-.8,0,0,.3,0);for(let v=0;v<4;v++){let S=Oe(v+g*7)*ri;r(v<2?y:b,{n:4,x:3+v%2*6,y:0,z:-2.6,col:p=>p%2?De.robe:De.robe2,link:(p,d,_)=>{_.p=Math.PI/2-.35+Math.sin(d*2.6-p+S)*.2-n.flow*.4,_.yw=Math.PI,_.l=5.4,_.w=5-p*.8,_.th=1.2}})}return{sh:y,el:b,hd:w,s:g}}),a(n.root,8,(g,y,b,w)=>{if(w.still||w.act==="die")return;let v=cr(y*.5+g/8);b.x=Math.sin(g*2.1+y)*40,b.y=Math.cos(g*1.7+y*.8)*40,b.z=20+v*110,b.s=2.8*(1-v)+.3,b.c=13168895}),n.pose=(g,y)=>{let{t:b,tel:w,act:v,die:S}=y,p=n.ev,d=y.fin===0?y.fq:0,_=y.fin===1?y.fq:0,A=v==="wail"?w:0,E=v==="wailGo"?1:0,T=v==="tether"?w:0,C=v==="aim"?w:0,D=v==="charge"?1:0,R=v==="slam"?w:0,N=ye(1-(b-p.slam)/.4,0,1),O=v==="drift"?1:0;o.position.z+=4+Math.sin(b*1.4)*3+d*16+_*18-y.sg*6,o.rotation.y+=.14*y.wk+.3*D-.12*C+.15*N-.1*d+.08*T,S>0&&(o.position.z+=S*34,o.rotation.z+=S*S*2.4),n.flow+=(y.wk*.7+O+D*1.2+E*1.4+_*1.4+d*.6+(S>0?1:0)-n.flow)*y.ez(5),n.head.rotation.set(y.sg>.1?Math.sin(b*5)*.3*y.sg:0,-.22-.4*A+.15*E-.35*d+.1*_+.25*y.sg-(S>0?.2:0),0),n.jaw&&(n.jaw.rotation.y=Math.max(A*.5,E*.6,d*.6,_*.7,R*.3,N*.35,T*.25,y.ht*.2,S>0?.7:0)),n.rings.forEach((z,G)=>{z.rotation.y=n.flow*.04+Math.sin(b*(1.6+3*n.flow)-G*.55)*(.01+.02*n.flow),z.rotation.x=Math.sin(b*1.2-G*.4)*.014});for(let z of n.arm){let G=z.s,U=G>0,k=U?27:22,Y=G*33,j=U?-5:-11,et=(W,st,pt,wt)=>{k=Wn(k,W,wt),Y=Wn(Y,st,wt),j=Wn(j,pt,wt)};et(-4,G*30,8,Math.max(A,d)),et(-12,G*24,6,E+_),U&&et(30,6,4,T),et(4,G*16,28,R),et(24,G*12,-12,N),et(22,G*10,-2,D),et(-6,G*18,-6,C),et(8,G*16,-26,y.sg),et(0,G*22,24,S>0?1:0),k+=Math.sin(b*1.3+G)*2,j+=Math.sin(b*1.7+G*2)*2,L0(n,z.sh,z.el,17,16,k,Y,j+83,0,G*.4,-1),z.hd.rotation.y=.55+.3*Math.sin(b*2+G)}}}var de={dk:1578014,body:2499122,plate:4081760,plate2:5134964,hi:7109784,edge:2896966,spike:2762292,red:12594230,red2:16734810,flesh:6169652,flesh2:8401988},ky=[[19,0,58,16,26,.3],[5,0,64,16,34,.12],[-8,0,70,17,40,0],[-22,0,74,18,44,-.08],[-36,0,70,17,40,-.28],[-48,0,61,14,32,-.55]];function By(n){let{p:t,g:e,blob:i,prism:s,relief:r,leg:a,motes:o,glow:c}=n.J,l=n.inner;n.H=100,n.stride=44;let h=e(l);n.body=h,i(h,-24,0,56,26,23,19,x=>x>.2?de.body:de.dk),i(h,0,0,50,15,18,14,de.body);let f=e(h);n.flesh=f,i(f,-24,0,57,27,24,20,x=>x>.3?de.flesh2:de.flesh),i(f,0,0,51,16,19,15,de.flesh);for(let x=0;x<14;x++)t(f,1.4,6+Oe(x)*5,1.4,de.red2,-40+x*4,(Oe(x+3)-.5)*30,74-Math.abs(x-6)*1.6,1);let u=e(h,19,0,48);n.head=u,i(u,0,0,0,10,14,12,de.dk),r(u,Za["Chitin Horror"],{x:1.5,z:0,A:9.5,s:.8}),n.fang=[1,-1].map(x=>{let M=e(u,9,x*4.5,-9);return t(M,3.4,3,7,de.dk,1,0,-3),t(M,3,2.6,5,de.red,2.4,-x*1,-7,0,0,0,x*.4),t(M,2,1.8,2.6,de.red2,3,-x*2.2,-9.4,1),M}),n.plates=ky.map(([x,M,g,y,b,w],v)=>{let S=e(h,x,M,g,0,w,0);t(S,y,b*.7,3.2,de.plate2,0,0,3),t(S,y*.92,b,3.2,de.plate,0,0,0);for(let p of[1,-1])t(S,y*.85,3,6,de.edge,0,p*b/2,-3),t(S,y*.5,2,2,de.hi,y*.1,p*b*.3,4.8);for(let p of v===0?[0]:[1,-1])s(S,-y*.3,p*b*.22,4,15+v*1.4,4,[de.spike,de.spike,de.red,de.red2],-p*.4,-.8,!0);return S.userData.home=[x,M,g,w],S}),n.pmat=c(...n.plates);let m=(x,M,g)=>{t(x,g.l1,7,7,de.body,g.l1/2,0,0),t(x,g.l1*.8,6,2.6,de.plate,g.l1*.5,0,4.4),t(x,g.l1*.7,2,1.6,de.red,g.l1*.5,0,-3.8,1),s(x,g.l1-2,0,4.4,10,3.2,[de.spike,de.spike,de.red,de.red2],0,-.3,!0,4),t(M,g.l2,5.4,5.4,de.body,g.l2/2,0,0),t(M,g.l2*.7,4.4,2.2,de.plate2,g.l2*.4,0,3.4),t(M,g.l2*.6,1.8,1.4,de.red,g.l2*.45,0,-3.2,1),t(M,10,3.4,3.4,de.red,g.l2-4,0,0),t(M,3,2.2,2.2,de.red2,g.l2-.5,0,0,1)};for(let x of[1,-1])for(let M=0;M<3;M++)a(h,{x:6-M*12,y:x*15,z:48,yaw:x*(1+M*.62),l1:40,l2:58,D:46,ph:(M+(x>0?0:1))%2*Math.PI+M*.3,lift:9,swing:.2,j:M,s:x,build:m});n.scy=[1,-1].map(x=>{let M=e(h,13,x*13,52),g=e(M,24,0,0);return M.rotation.order="ZYX",t(M,24,5,5,de.body,12,0,0),t(M,20,4,2.4,de.plate,12,0,3.4),t(g,32,3.6,7,de.plate,16,0,0),t(g,28,1.8,2,de.red,15,0,-4.4,1),t(g,6,3,3,de.plate2,33,0,1.6,0,0,.6,0),t(g,4,2,2,de.red2,35,0,-1,1),{sh:M,el:g,s:x}}),o(n.root,6,(x,M,g,y)=>{if(y.still||y.act==="die")return;let b=cr(M*.7+x/6);g.x=Math.sin(x*2.3+M*2)*50,g.y=Math.cos(x*1.9+M)*44,g.z=20+b*90,g.s=1.8*(1-b)+.3,g.c=16738911}),n.pose=(x,M)=>{let{t:g,tel:y,act:b,die:w}=M,v=n.ev,S=M.fin===0?M.fq:0,p=M.fin===1?M.fq:0,d=b==="chitinAim"?y:0,_=b==="chitinCharge"?1:0,A=b==="webSpit"?y:0,E=ye(1-(g-v.webSpit)/.3,0,1),T=b==="slam"?y:0,C=ye(1-(g-v.slam)/.4,0,1),D=Math.max(T,S*.9);l.position.z+=Math.abs(Math.sin(M.ph*2))*1.2*M.wk-6*d-5*_+4*D-4*C+p*2,l.rotation.y+=.1*d+.16*_-.38*D+.16*C-.08*A+.06*E,p>0&&(l.position.x+=Math.sin(g*34)*.8,l.position.y+=Math.cos(g*29)*.8);let R=v.molt===null?-1:ye((g-v.molt)/1.3,0,1);n.flesh.visible=R>=0,n.plates.forEach((O,z)=>{let[G,U,k,Y]=O.userData.home,j=z*2.1+.6;if(O.position.set(G,U,k),O.rotation.set(0,Y,0),O.scale.setScalar(1),O.visible=!0,R>=0)O.position.x+=Math.cos(j)*R*70,O.position.y+=Math.sin(j)*R*70,O.position.z+=R*60-R*R*110,O.rotation.x=R*7*(z%2?1:-1),O.rotation.z=R*4,O.visible=R<1,O.scale.setScalar(1-R*.3);else if(w>0){let et=ye((w-.2)/.8,0,1);O.position.x+=Math.cos(j)*et*50,O.position.y+=Math.sin(j)*et*50,O.position.z+=et*40-et*et*80,O.rotation.x=et*5*(z%2?1:-1)}else O.rotation.x=S*Math.sin(g*36+z)*.06,O.position.z+=S*2*Math.sin(g*30+z*1.7)}),n.pmat.userData.flash.value=Math.max(M.hf,S*.25),R>=0&&!(w>0)&&(n.vmats[0].userData.flash.value=Math.max(M.hf,(S+p)*.25));let N=Math.max(A,E,T*.6,_*.7,d*.5,S,p,w>0?.8:0);n.fang.forEach((O,z)=>{O.rotation.z=(z?-1:1)*N*.5,O.rotation.y=-N*.25});for(let O of n.scy){let z=O.s*.35,G=-.75,U=2.25,k=(Y,j,et,W)=>{z=Wn(z,Y,W),G=Wn(G,j,W),U=Wn(U,et,W)};k(O.s*.6,-1.25,2.7,d),k(O.s*.15,-.25,1.2,_),k(O.s*.5,-1.6,1.4,D),k(O.s*.3,.35,1.9,C),k(O.s*.3,-.5,2.6,A),k(O.s*.8,-.2,2.9,M.sg),k(O.s*1.2,.1,3,w>0?ye(w/.4,0,1):0),O.sh.rotation.set(0,G+Math.sin(g*1.8+O.s)*.04,z),O.el.rotation.y=U}gf(n,M,O=>{if(w>0){let z=ye(w/.4,0,1);return{out:-O.D*.55*z,up:(O.z+16)*z}}return{up:O.j===0?D*16:0,out:d*6+M.sg*8-(O.j===2?D*6:0),yaw:_*.06*O.s}})}}var Te={dk:2367024,fur:3945554,fur2:4866148,chest:6445184,skin:5655660,moss:3836474,moss2:5024840,moss3:2779696,glow:11071584,cap:14711336,cap2:15899194,spot:16765040,stalk:14215856,gill:16043152},Gy=[[-5,-14,54,12,15,.3,-.45],[-9,10,54,9,12,-.25,-.4],[4,25,50,8,11,-.65,-.25],[2,-27,50,10,13,.65,-.25],[-16,-2,50,7,9,0,-.7],[-17,18,46,6,8,-.45,-.6],[10,15,52,6,7,-.3,-.15]];function Hy(n){let{p:t,g:e,blob:i,relief:s,leg:r,motes:a,glow:o}=n.J,c=n.inner;n.H=126,n.stride=48;let l=e(c,-12,0,42);i(l,0,0,0,13,19,12,x=>x>0?Te.fur2:Te.fur);let h=e(c,-6,0,46,0,.25,0);n.body=h,i(h,6,0,26,16,24,24,x=>x>.4?Te.fur2:Te.fur),i(h,-3,0,44,15,27,12,Te.fur2);for(let x of[1,-1])t(h,6,15,16,Te.chest,21,x*8,32);t(h,5,13,12,Te.chest,20,0,16);for(let x=0;x<46;x++){let M=Math.PI*(.35+Oe(x)*1.3)*(Oe(x+1)<.5?1:-1),g=.15+Oe(x+2)*1.2,y=rr(15,27,12,M,g,.5),b=Oe(x+5)<.18;t(h,3+Oe(x+3)*3,3+Oe(x+4)*4,2.6,b?Te.glow:x%3?Te.moss:x%2?Te.moss2:Te.moss3,y.x-3,y.y,y.z+44,b)}let f=e(h,20,0,46,0,-.25,0);n.head=f,i(f,-4,0,0,11,13,13,Te.fur),t(f,5,24,4,Te.dk,5,0,9);let u=s(f,Za["Spore Brute"],{x:1.5,z:-2,A:9});n.jaw=u.jaw,n.arm=[1,-1].map(x=>{let M=e(h,8,x*26,40),g=e(M,35,0,0);t(M,35,14,14,Te.fur,17.5,0,0);for(let y=0;y<5;y++)t(M,5,4,3,y%2?Te.moss:Te.moss2,7+y*6,x*(Oe(y)*4-2),7.4);t(g,38,12,12,Te.fur2,19,0,0),t(g,13,14,13,Te.skin,40,0,-1),t(g,3,14,4,Te.dk,45,0,-4);for(let y=0;y<4;y++)t(g,5,4,3,y%2?Te.moss2:Te.moss3,6+y*7,x*(Oe(y+9)*4-2),6.4,y===2);return{sh:M,el:g,s:x}});let m=(x,M,g)=>{t(x,g.l1,13,13,Te.fur,g.l1/2,0,0),t(M,g.l2,11,11,Te.fur2,g.l2/2,0,0),t(M,8,12,14,Te.skin,g.l2,0,-4)};for(let x of[1,-1])r(c,{x:-12,y:x*13,z:42,yaw:0,l1:24,l2:24,D:4,ph:x>0?0:Math.PI,lift:6,swing:9,fwd:!0,s:x,build:m});n.shr=Gy.map(([x,M,g,y,b,w,v],S)=>{let p=e(h,x,M,g,w,v,0);t(p,3.2,3.2,y,Te.stalk,0,0,y/2,S%2),t(p,b*.86,b*.86,.8,Te.gill,0,0,y-.1,1),t(p,b,b,2.6,Te.cap,0,0,y+1.3),t(p,b*.74,b*.74,2.2,Te.cap2,0,0,y+3.6),t(p,b*.4,b*.4,1.6,Te.cap2,0,0,y+5.2);for(let d=0;d<4;d++){let _=d*1.7+S;t(p,1.6,1.6,.8,Te.spot,Math.cos(_)*b*.3,Math.sin(_)*b*.3,y+4.9,1)}return p.userData.home=[x,M,g,w,v],p}),n.mmat=o(...n.shr),a(n.root,34,(x,M,g,y)=>{if(x<10){if(y.still||y.act==="die")return;let p=cr(M*.35+x/10);g.x=Math.sin(x*1.7+M*.6)*(40+p*20),g.y=Math.cos(x*1.3+M*.5)*(40+p*20),g.z=30+p*100,g.s=2+p*3.4,g.c=9494592;return}let b=(M-n.ev.burst)/1.1;if(b<0||b>=1)return;let w=x-10,v=w*2.4,S=12+b*40;g.x=Math.cos(v)*S-10,g.y=Math.sin(v)*S,g.z=90+b*30*Math.sin(w)+b*20,g.s=(5+w%3*2)*(1-b),g.c=w%3?10149968:14219408}),n.pose=(x,M)=>{let{t:g,tel:y,act:b,die:w}=M,v=n.ev,S=M.fin===0?M.fq:0,p=M.fin===1?M.fq:0,d=b==="sporeSlam"||b==="slam"?y:0,_=ye(1-(g-Math.max(v.sporeSlam,v.slam))/.45,0,1),A=b==="sporeCast"?y:0,E=b==="toxicStorm"?y:0,T=b==="call"?1:0;c.position.z+=Math.abs(Math.sin(M.ph))*1.8*M.wk-_*5-M.sg*4,c.rotation.y+=-.2*d+.22*_-.18*E-.14*S+.18*p+.1*M.sg;let C=w>0?ye(w/.55,0,1)**2*1.05:0;w>0&&(c.rotation.y+=C,c.position.z-=C*8,c.position.x+=C*12),n.jaw&&(n.jaw.rotation.y=Math.max(E*.55,S*.6,p*.5,T*.5,d*.3,_*.4,A*.2,M.ht*.2,w>0?.5:0)),n.head.rotation.y=-.25-.25*E-.3*S+.2*M.sg;let D=Math.max(A*.6,E*.6,S,p),R=ye((g-v.burst)/1.4,0,1),N=R<.06?0:(R-.06)/.94;n.shr.forEach((O,z)=>{let[G,U,k,Y,j]=O.userData.home;O.position.set(G,U,k),O.rotation.set(Y+Math.sin(g*1.3+z)*.04,j,0);let et=(1+D*(.6+.2*Math.sin(g*20+z)))*(1-Math.pow(1-N,3));if(w>0){let W=ye((w-.15)/.85,0,1);O.position.x+=Math.cos(z*2.2)*W*50,O.position.y+=Math.sin(z*2.2)*W*50,O.position.z+=W*50-W*W*90,O.rotation.x+=W*6,et*=1-W*.4}O.scale.setScalar(Math.max(.001,et)),O.visible=et>.003}),n.mmat.userData.flash.value=Math.max(M.hf,D*.6);for(let O of n.arm){let z=O.s,G=M.ph+(z>0?Math.PI:0),U=30+Math.sin(G)*12*M.wk,k=z*30,Y=13+Math.max(0,Math.cos(G))*8*M.wk,j=(et,W,st,pt)=>{U=Wn(U,et,pt),k=Wn(k,W,pt),Y=Wn(Y,st,pt)};if(j(4,z*20,124,Math.max(d,p)),j(38,z*16,12,_),j(26,z*9,64+z*Math.sin(g*16)*6,A),j(10,z*58,72,Math.max(E,S)),j(28,z*40,12,M.sg),w>0){let W=8-c.position.z;j(60*Math.cos(C)-W*Math.sin(C),z*44,60*Math.sin(C)+W*Math.cos(C),ye(w/.5,0,1))}L0(n,O.sh,O.el,35,38,U,k,Y,-.8,z*.45,.1)}gf(n,M,O=>w>0?{out:6*ye(w/.5,0,1)}:{out:-_*2})}}var D0={"Crystal Scurrier":P0,"Gloom Eye":Oy,"Banshee Phantasm":zy,"Chitin Horror":By,"Spore Brute":Hy},Vy=new Set(Object.keys(D0));function N0(n){let t=Ny("boss:"+n);return t.name=n,(D0[n]||P0)(t),t.join(),t.top=t.H,t.seed=Oe(n.length)*ri,t}var I0=["spray","slam","sporeSlam","webSpit","slam3"];function U0(n,t,e,i=0){let s=n.lt===void 0,r=s?0:ye(e-n.lt,0,.1);n.lt=e;let a=p=>s?1:1-Math.exp(-r*p),o=n.ev,c=n.s||(n.s={});if(s){for(let p in c)delete c[p];n.dist=0,n.px=t.x,n.py=t.y,n.open=0,n.wide=0,n.flow=0;for(let p of[...I0,"burst","finEnd","finTel","pop"])o[p]=-9;o.molt=(t.phase||0)>=2?-99:null,n.prev={act:t.act,fin:t.fin,phase:t.phase||0,buried:!!t.buried}}let l=Math.hypot(t.x-n.px,t.y-n.py);l<60&&(n.dist+=l),n.px=t.x,n.py=t.y;let h=n.prev;t.act!==h.act&&(I0.includes(h.act)&&(o[h.act]=e),(h.act==="sporeCast"||h.act==="toxicStorm")&&(o.burst=e),h.act==="final"&&(o.finEnd=e,o.slam=e,n.name==="Spore Brute"&&(o.burst=e))),t.fin===1&&h.fin!==1&&(o.finTel=e),(t.phase||0)<2?t.act!=="die"&&(o.molt=null):h.phase<2&&o.molt===null&&(o.molt=e),h.buried&&!t.buried&&(o.pop=e),h.act=t.act,h.fin=t.fin,h.phase=t.phase||0,h.buried=!!t.buried;let f=n.root,u=n.inner,m=t.act==="die"?ye(t.die||0,0,1):-1,x=t.still?0:e;f.position.set(t.x,t.y,(t.z||0)+i),f.rotation.z=t.face||0,f.scale.setScalar(t.size||1);let M=(p,d,_)=>(c[p]=c[p]===void 0||s?d:c[p]+(d-c[p])*a(_),c[p]),g=t.tel&&t.actT>0&&m<0?ye(1-t.actT/t.tel.dur,0,1):0,y=m<0&&t.act==="final"?t.fin||0:-1,b={t:e,dt:r,first:s,ez:a,tel:g,act:m<0?t.act:"die",die:m,fin:y,fq:y===0?ye(1-t.actT/2.2,0,1):y===1?ye(1-t.actT/.9,0,1):0,wk:M("wk",m<0&&(t.moving||r>0&&l/r>25)?1:0,8),ph:n.dist/n.stride*ri,ht:M("ht",m<0&&(t.flash>0||t.recoil>0)?1:0,30),sg:M("sg",m<0&&t.stag>0?1:0,8),hf:m>=0?m<.28?.5+.3*Math.sin(e*40):0:t.flash>0?Math.min(.9,t.flash*4):0};for(let p of n.vmats)p.userData.flash.value=b.hf;let w=Math.sin(x*2.1+(n.seed||0));if(u.position.set(0,0,0),u.rotation.set(0,0,0),u.scale.set(1-.01*w,1-.01*w,1+.02*w),u.rotation.y-=.1*b.ht,u.position.x-=2.5*b.ht,u.rotation.x+=Math.sin(e*16)*.08*b.sg,u.position.z-=3*b.sg,t.act==="rise"&&m<0){let p=ye(1-t.actT/.95,0,1);u.position.z-=(1-p)*n.H*1.05,u.position.x+=Math.sin(e*40)*1.4*(1-p)}if(t.buried&&t.act==="burrow"){let p=ye(1-t.actT/1.1,0,1);u.position.z-=p*p*n.H*1.1,u.position.y+=Math.sin(e*35)*1.2}let v=(e-o.pop)/.4;if(v>=0&&v<1&&(u.position.z-=Math.pow(1-v,2)*n.H*.75-Math.sin(v*Math.PI)*6),y>=0){let p=b.fq*(y?1:.6);u.position.x+=Math.sin(e*31)*.7*p,u.position.y+=Math.cos(e*27)*.7*p,u.scale.multiplyScalar(1+.05*b.fq*(y?1:.7))}m>=0&&m<.28&&(u.position.x+=Math.sin(e*47)*1.5,u.position.y+=Math.cos(e*41)*1.5),n.pose(t,b);let S=!(t.buried&&t.act!=="burrow");if(f.visible=S,S&&n.pm){let p=0,d=n.pm;for(let _ of n.pieces){or.identity();for(let A=_.pa;A&&A!==u;A=A.parent)A.updateMatrix(),or.premultiply(A.matrix);for(let A=0;A<_.n;A++)si.position.set(0,0,0),si.rotation.set(0,0,0),si.scale.set(1,1,1),_.f(A,x,si,t),si.updateMatrix(),T0.multiplyMatrices(or,si.matrix),d.setMatrixAt(p++,T0)}d.instanceMatrix.needsUpdate=!0}if(S)for(let p of n.live)p(t,x);return t.ghost?.35:m>.7?Math.max(.05,1-(m-.7)/.3):1}var vf=40*Math.PI/180,bi=Math.sin(vf),As=Math.cos(vf),Qa=Math.SQRT1_2,Sn=[Qa,-Qa],ze=[-Qa,-Qa],Wy=-Math.PI/4,Xy=n=>n/Math.sqrt(bi);function Z0(n,t,e,i,s,r=4e3){let a=2*s/e,o=2*s/i,c=Sn[0]*n+Sn[1]*t,l=ze[0]*n+ze[1]*t;return[a*Sn[0],a*Sn[1],0,-a*c,o*ze[0]*bi,o*ze[1]*bi,o*As,-o*bi*l,ze[0]*As/r,ze[1]*As/r,-bi/r,-As*l/r,0,0,0,1]}function qy(n,t,e,i,s,r,a,o){let c=n-i,l=t-s;return{x:r/2+o*(c*Sn[0]+l*Sn[1]),y:a/2-o*((c*ze[0]+l*ze[1])*bi+e*As)}}function Yy(n,t,e,i,s,r,a,o=0){let c=(n-s/2)/a,l=(r/2-t)/a,h=(l-o*As)/bi;return{x:e+c*Sn[0]+h*ze[0],y:i+c*Sn[1]+h*ze[1]}}function bf(n,t,e,i){return((n-e)*ze[0]+(t-i)*ze[1])*As}function Zy(n,t,e){return(n/(2*e)+t/(2*e)/bi)*Qa}function Mf(n,t,e,i,s,r,a,o=60){let c=n-e,l=t-i,h=c*Sn[0]+l*Sn[1],f=(c*ze[0]+l*ze[1])*bi;return Math.abs(h)<s/(2*a)+o&&f>-r/(2*a)-o-120&&f<r/(2*a)+o}var j0=[ze[0]*bi,ze[1]*bi,As],K0=30*Math.PI/180,is=10,jy=new Xe({color:16765530,transparent:!1,opacity:.34,depthWrite:!1,depthFunc:Er,blending:Qn,blendEquation:gn,blendSrc:Bn,blendDst:di,blendSrcAlpha:Jn,blendDstAlpha:Dn});function Ky(n){let t=Math.sin(n.th),e=Math.cos(n.th),i=n.roll||0,s=Math.cos(i),r=Math.sin(i),a=[Sn[0],Sn[1],0],o=[ze[0]*t,ze[1]*t,e];return n.R=[a[0]*s+o[0]*r,a[1]*s+o[1]*r,o[2]*r],n.U=[o[0]*s-a[0]*r,o[1]*s-a[1]*r,o[2]*s],n.F=[ze[0]*e,ze[1]*e,-t],n.V=o,n.R0=a,n.D=n.persp?n.H/(2*n.s*Math.tan((n.fov||K0)/2)):0,n.far=n.D+6e3,n.persp&&(n.Fh=[ze[0],ze[1],0],n.E=[n.cx-n.D*n.F[0],n.cy-n.D*n.F[1],-n.D*n.F[2]],n.Dw=n.D*e,n.fx=n.s*n.Dw,n.fy=n.fx*e,n.tn=t/e,n.cr=s,n.sr=r),n}var _f=(n,t,e,i)=>n[0]*t+n[1]*e+n[2]*i;function wf(n,t=4e3){let{R:e,U:i,F:s,cx:r,cy:a}=n,o=e[0]*r+e[1]*a,c=i[0]*r+i[1]*a,l=s[0]*r+s[1]*a;if(!n.persp){let C=2*n.s/n.W,D=2*n.s/n.H;return[C*e[0],C*e[1],C*e[2],-C*o,D*i[0],D*i[1],D*i[2],-D*c,s[0]/t,s[1]/t,s[2]/t,-l/t,0,0,0,1]}let{R0:h,Fh:f,E:u,fx:m,fy:x,tn:M,cr:g,sr:y}=n,b=is,w=n.far,v=(w+b)/(w-b),S=-2*w*b/(w-b),p=f[0]*u[0]+f[1]*u[1],d=[m*h[0],m*h[1],0,-m*(h[0]*u[0]+h[1]*u[1])],_=[x*M*f[0],x*M*f[1],x,-x*(u[2]+M*p)],A=[f[0],f[1],0,-p],E=2/n.W,T=2/n.H;return[...[0,1,2,3].map(C=>E*(g*d[C]+y*_[C])),...[0,1,2,3].map(C=>T*(g*_[C]-y*d[C])),v*A[0],v*A[1],0,v*A[3]+S,...A]}function Sf(n,t,e,i=0){return n.persp?n.Fh[0]*(t-n.cx)+n.Fh[1]*(e-n.cy):_f(n.F,t-n.cx,e-n.cy,i)}function jr(n,t,e,i=0){if(n.persp){let{R0:c,Fh:l,E:h}=n,f=t-h[0],u=e-h[1],m=l[0]*f+l[1]*u,x=Math.max(m,is),M=n.fx*(c[0]*f+c[1]*u)/x,g=n.fy*((i-h[2])/x+n.tn);return{x:n.W/2+n.cr*M+n.sr*g,y:n.H/2-(n.cr*g-n.sr*M),k:n.fx/x,w:m}}let s=t-n.cx,r=e-n.cy,a=_f(n.R,s,r,i),o=_f(n.U,s,r,i);return{x:n.W/2+n.s*a,y:n.H/2-n.s*o,k:n.s,w:1}}function wl(n,t,e,i=0){let s=(t-n.W/2)/n.s,r=(n.H/2-e)/n.s,{R:a,U:o,F:c}=n;if(!n.persp){let w=[n.cx+s*a[0]+r*o[0],n.cy+s*a[1]+r*o[1],s*a[2]+r*o[2]],v=(i-w[2])/c[2];return{x:w[0]+v*c[0],y:w[1]+v*c[1]}}let{R0:l,Fh:h,E:f,cr:u,sr:m}=n,x=t-n.W/2,M=n.H/2-e,g=(u*x-m*M)/n.fx,y=(m*x+u*M)/n.fy-n.tn,b=y<-1e-4?(i-f[2])/y:n.far;return{x:f[0]+b*(h[0]+g*l[0]),y:f[1]+b*(h[1]+g*l[1])}}function Af(n,t,e,i=60){let s=jr(n,t,e,0);if(n.persp&&s.w<is)return!1;let r=s.k*i;return s.x>-r&&s.x<n.W+r&&s.y>-r&&s.y<n.H+r+120*s.k}function Ef(n,t=0){return[[0,0],[n.W,0],[n.W,n.H],[0,n.H]].map(([e,i])=>wl(n,e,i,t))}function $y(n){let t=Ef(n),e=0;for(let i=0;i<4;i++){let s=t[i],r=t[(i+1)%4];e+=s.x*r.y-r.x*s.y}return Math.abs(e)/2}function Qy(n,t=2600){let e=0;for(let i of Ef(n))e=Math.max(e,Math.abs(i.x-n.cx),Math.abs(i.y-n.cy));return Math.min(t,e)}var rn={skin:1578e4,hair:3811872,hat:7034176,band:3812384,coat:13808774,coatD:12098156,shirt:3752014,tie:9054762,legs:4866616,shoe:2106156,eye:1844272,gun:2763828},Jy=.28;function t_(n,t=1){let{w:e,h:i,front:s,side:r,back:a,cx:o,sx:c,top:l,k:h}=n,f=(S,p,d)=>p>=0&&d>=0&&p<e&&d<i&&S[(d*e+p)*4+3]>100,u=(S,p,d)=>{let _=(d*e+p)*4;return S[_]<<16|S[_+1]<<8|S[_+2]},m=Math.ceil(e/t),x=Math.ceil(i/t),M=new Uint8Array(m*m*x),g=(S,p,d)=>M[(d*m+p)*m+S],y=S=>S*t+(t>>1);for(let S=0;S<x;S++)for(let p=0;p<m;p++)if(f(s,y(p),y(S)))for(let d=0;d<m;d++)f(r,y(d),y(S))&&(M[(S*m+d)*m+p]=1);let b=[],w=[],v=t*h;for(let S=0;S<x;S++)for(let p=0;p<m;p++)for(let d=0;d<m;d++){if(!g(d,p,S))continue;let _=p+1>=m||!g(d,p+1,S),A=p===0||!g(d,p-1,S),E=d===0||d+1>=m||!g(d-1,p,S)||!g(d+1,p,S),T=S===0||!g(d,p,S-1),C=S+1>=x||!g(d,p,S+1);if(!_&&!A&&!E&&!T&&!C)continue;let D=y(d),R=y(S),N=y(p),O=Math.round(2*o-D-1),z;_?z=u(s,D,R):A?z=f(a,O,R)?u(a,O,R):u(s,D,R):E&&!T&&N>=c-(n.face||0)?z=u(s,D,R):z=u(r,N,R),b.push((N-c)*h,(D-o)*h,(l-R)*h,z),w.push((_?1:0)|(A?2:0)|(d+1>=m||!g(d+1,p,S)?4:0)|(d===0||!g(d-1,p,S)?8:0)|(T?16:0)|(C?32:0))}return{list:b,size:v,seen:w}}function Tf(n){let{w:t,h:e,front:i,ax:s,ay:r,k:a,z0:o}=n,c=[];for(let l=0;l<e;l++)for(let h=0;h<t;h++){let f=(l*t+h)*4;if(i[f+3]<=100)continue;let u=i[f]<<16|i[f+1]<<8|i[f+2];for(let m=-1;m<=1;m++)c.push((h-s)*a,m*a,o-(l-r)*a,u)}return{list:c,size:a}}var e_=.55,$0=-.3,Rf=n=>{let t=new Xe({color:n});return t.onBeforeCompile=e=>Ms(t,e),t};function n_(){let n=new Ie({color:16777215}),t={value:0};return n.userData.flash=t,n.onBeforeCompile=e=>{Ms(n,e),e.uniforms.uFlash=t,e.fragmentShader=`uniform float uFlash;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*`+e_.toFixed(2)+"+vec3(uFlash);")},n}var Cf=Li(1,1,1);function Kr(n,t){let e=t.list.length/4,i=n_(),s=new Rn(Cf,i,Math.max(1,e)),r=new Ce,a=new Ot;for(let o=0;o<e;o++){let c=o*4;r.position.set(t.list[c],t.list[c+1],t.list[c+2]),r.scale.setScalar(t.size),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.setHex(t.list[c+3]),s.setColorAt(o,a)}return s.count=e,s.castShadow=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),n&&((n.vmats||(n.vmats=[])).push(i),(n.vmeshes||(n.vmeshes=[])).push(s)),s}var Ts=new WeakMap,_l=(n,t)=>{let e=Ts.get(n);return e||(e=t_(n,t),Ts.set(n,e)),e};function Q0(n){let t=new Ie({color:n});return t.emissive.setHex(n).multiplyScalar(Jy),t.userData.base=t.emissive.clone(),t.onBeforeCompile=e=>Ms(t,e),t}function $r(){let n=new Map,t=[],e=new Map,i=f=>(n.has(f)||n.set(f,Q0(f)),n.get(f)),s=f=>(e.has(f)||e.set(f,Rf(f)),e.get(f)),r=(f,u,m,x,M,g,y,b,w)=>{let v=Li(u,m,x);t.push(v);let S=new se(v,w?s(M):i(M));return S.position.set(g,y,b),S.castShadow=!w,f.add(S),S},a=new Yt,o=new Yt,c=new Yt;a.add(o),o.position.z=24,o.add(c),c.position.z=-24;let h={root:a,body:o,inner:c,part:r,limb:(f,u,m)=>{let x=new Yt;return x.position.set(f,u,m),c.add(x),x},mats:n,lean:0,wpn:null,wpnG:null,dispose(){t.forEach(f=>f.dispose()),n.forEach(f=>f.dispose()),e.forEach(f=>f.dispose()),(h.vmeshes||[]).forEach(f=>{f.material.dispose(),f.dispose()})}};return h}var ns=6965802,Ka=4861984,_i=11055288,qr=2763828,F0=14262826,i_={knife:[[1.4,1,8,_i,1,0,-19.5],[2,2,3,Ka,1,0,-15.5]],cane:[[1.6,1.6,16,2105900,1,0,-22],[3,3,2,F0,1,0,-14.5]],baton:[[2,2,12,2105900,1,0,-20]],pin:[[3,3,11,13148272,1,0,-20.5],[1.4,1.4,3,ns,1,0,-14],[1.4,1.4,3,ns,1,0,-27.5]],wrench:[[2,1.4,12,_i,1,0,-20],[2,5,3,_i,1,0,-27]],hook:[[1.6,1.6,14,5593696,1,0,-21],[1.6,4,1.6,5593696,1,1.6,-28]],torch:[[3,3,8,qr,1,0,-18],[3.4,3.4,1.2,16774848,1,0,-22.6,1]],money:[[6,6,6,9075264,1,0,-19],[2,2,2,5917224,1,0,-15.4]],gavel:[[1.6,1.6,10,ns,1,0,-19],[3,7,3,Ka,1,0,-25]],bat:[[2.4,2.4,12,13146720,1,0,-20],[3.4,3.4,7,13146720,1,0,-28.5]],shovel:[[1.6,1.6,16,ns,1,0,-22],[1,6,7,_i,1,0,-32.5]],cleaver:[[1.8,1.8,5,Ka,1,0,-16],[1.2,8,10,_i,1,2.5,-23]],axe:[[2,2,16,11542560,1,0,-22],[1.2,8,6,_i,1,3,-28]],pistol:[[3,2.4,9,qr,1.2,0,-19],[4,2.4,2.6,qr,3.4,0,-15.2]],wind:[[5.4,5.4,4.4,"wc",0,0,-14.4,1]],camera:[[5,4,4,qr,1.5,0,-17],[1.5,2.5,2.5,7329535,4.2,0,-17,1]],tommy:[[3,2.4,13,qr,1.2,0,-21],[4,4,4,qr,1.2,0,-19],[2,2,3,ns,1.2,0,-14.5]],blaster:[[3.4,3,10,6975608,1.2,0,-19.5],[3,3,2,"wc",1.2,0,-25.5,1]],candle:[[2.4,2.4,6,15261904,1,0,-17],[1.6,1.6,2.4,"wc",1,0,-21.4,1]],book:[[6,2,8,"wc",2,0,-16],[6.2,1,7.4,15261904,2,1.2,-16]],flask:[[4,4,5,"wc",1.5,0,-17.5,1],[1.6,1.6,2.4,14210248,1.5,0,-14.6]],orb:[[5,5,5,"wc",1.5,0,-17.5,1]],sword:[[2.4,1.2,18,"wc",1,0,-23],[2,6,1.4,Ka,1,0,-14.6]],scythe:[[1.6,1.6,20,Ka,1,0,-24],[1,10,2,_i,1,4,-34]],hammer:[[1.8,1.8,14,ns,1,0,-20],[6,9,6,8026752,1,0,-27]],trident:[[1.6,1.6,20,4885152,1,0,-24],[1,1,5,_i,1,0,-36],[1,1,4,_i,1,2.5,-35],[1,1,4,_i,1,-2.5,-35]],staff:[[2,2,22,ns,1,0,-25],[3.4,3.4,3.4,"wc",1,0,-37.5,1]],bow:[[1.2,1.6,22,ns,2.5,0,-15],[1,1,22,15261904,1,0,-15]],spear:[[1.6,1.6,24,ns,1,0,-26],[2,2,4,_i,1,0,-40]],censer:[[1,1,6,9079434,1,0,-17],[4,4,4,F0,1,0,-22]],herb:[[2,2,8,4160058,1,0,-18],[4,4,3,7323466,1,0,-23]],cards:[[3,1,4,15657696,2,0,-16],[3,1,4,10491928,2.4,1,-16.4]],medkit:[[6,3,5,15657696,1,0,-17],[1,1.2,3,13117480,2.6,0,-17]],shield:[[2,12,14,"wc",2.6,0,-10]]},s_={wind:7334143,blaster:3852378,candle:10506456,book:5913210,flask:3852378,orb:10506456,sword:5913226,staff:7332e3,shield:6976648};function r_(n,t){if(n.offA===t||(n.offA=t,n.alpha=void 0,n.offG&&(n.offG.parent.remove(n.offG),n.offG.traverse(s=>{s.isInstancedMesh&&(s.material.dispose(),s.dispose())}),n.offG=null),!t||!n.armL))return;let e=new Yt;(n.wpn==="shield"?n.armR:n.armL).add(e),n.offG=e;let i=Ts.get(t);i||(i=Tf(t),Ts.set(t,i)),e.add(Kr(null,i))}function vl(n,t,e,i){if(n.wpn===t&&n.wpnC===e&&n.wpnA===i)return;if(n.wpn=t,n.wpnC=e,n.wpnA=i,n.alpha=void 0,n.wpnG&&(n.wpnG.parent.remove(n.wpnG),n.wpnG.traverse(o=>{o.isMesh&&o.geometry!==Cf&&o.geometry.dispose(),o.isInstancedMesh&&(o.material.dispose(),o.dispose())})),n.wpnG=null,i){let o=new Yt;(t==="shield"?n.armL:n.armR).add(o),n.wpnG=o,t==="shield"&&(o.rotation.z=Math.PI/2,o.position.set(3,2,4));let c=Ts.get(i);c||(c=Tf(i),Ts.set(i,c));let l=Kr(null,c);o.add(l),n.wpnMat=l.material;return}let s=i_[t];if(!s)return;let r=new Yt;(t==="shield"?n.armL:n.armR).add(r),n.wpnG=r;let a=e||s_[t]||11055288;for(let o of s){let c=Li(o[0],o[1],o[2]),l=o[3]==="wc"?a:o[3],h=new se(c,o[7]?Rf(l):Q0(l));h.position.set(o[4],o[5],o[6]),h.castShadow=!o[7],o[7]||n.mats.set("w"+n.mats.size,h.material),r.add(h)}}function a_(n){let t=$r(),{part:e,limb:i,inner:s}=t;t.legL=i(0,3.6,14),t.legR=i(0,-3.6,14);for(let o of[t.legL,t.legR])e(o,5.5,5,12,rn.legs,0,0,-6),e(o,8,6,3,rn.shoe,1.2,0,-12.5);e(s,10,14,7,rn.coatD,0,0,11.5),e(s,10,14,15,rn.coat,0,0,22.5),e(s,1,5,11,rn.shirt,5.2,0,23),e(s,1.2,1.8,8,rn.tie,5.6,0,22.5),e(s,10.6,14.6,1.6,rn.band,0,0,16),t.armL=i(0,9,29),t.armR=i(0,-9,29);for(let o of[t.armL,t.armR])e(o,4.6,4.6,13,rn.coat,0,0,-6.5),e(o,4,4,3,rn.skin,0,0,-14.3);let r=t.head=i(0,0,30.5);if(n&&n.head)return r.position.z=29.5,t.headTilt=$0,r.add(Kr(t,_l(n.head))),vl(t,"pistol"),t;e(r,14,14,13,rn.skin,0,0,6.5),e(r,6,14.4,6,rn.hair,-4.4,0,8),e(r,14.4,14.4,2,rn.hair,-.2,0,12.4),e(r,1,2.4,2.8,rn.eye,7.1,3.2,6.8),e(r,1,2.4,2.8,rn.eye,7.1,-3.2,6.8),e(r,1,3.2,.8,rn.hair,7.1,3.2,8.9),e(r,1,3.2,.8,rn.hair,7.1,-3.2,8.9),e(r,1,7,2.2,13146232,7.1,0,2.2),e(r,1,3,1,9062970,7.2,0,3.4);let a=new Yt;return a.position.set(-1.5,0,14),a.rotation.y=-.18,r.add(a),e(a,17,17,1.6,rn.hat,0,0,0),e(a,11.6,11.6,6,rn.hat,0,0,3.6),e(a,12,12,1.6,rn.band,0,0,1.4),e(a,11.6,4,1.4,5916210,0,0,6.6),vl(t,"pistol"),t}function o_(){let n=new Yt,t={root:n,form:1,frames:new Map,vmats:[],vmeshes:[],dispose(){t.vmeshes.forEach(e=>{e.material.dispose(),e.dispose()})}};return t}function c_(n,t){let e=n.frames.get(t);return e||(e=Kr(n,_l(t,t.step||2)),n.root.add(e),n.frames.set(t,e)),e}function l_(){return J0({w:"claws"},"Wolf Form",{})}var vi=n=>n?parseInt(String(n).replace("#","").slice(0,6),16):0;function J0(n,t,e){let i=$r(),s=b0[t]||uf[t]||S0[t],r=s&&v0(i,t+(e&&e.head?"":"-")),{part:a,limb:o,inner:c}=i,l=vi(n.s)||1578e4,h=vi(n.h)||3811872,f=vi(n.t)||5592422,u=vi(n.t2)||14540253,m=vi(n.b)||3752014,x=vi(n.f)||2106156,M=vi(n.hc)||3355443,g=vi(n.mc),y=vi(n.wc),b=n.o||"shirt",w=b==="robe"||b==="dress",v=b==="coat";i.legL=o(0,3.6,13),i.legR=o(0,-3.6,13);for(let d of[i.legL,i.legR])a(d,5.5,5,11,w?f:m,0,0,-5.5),a(d,7.5,6,2.6,x,1,0,-11.7);if(!s){if(w?a(c,10,14,9,f,0,0,8.5):v&&a(c,10,14,6,f,0,0,11),a(c,10,13.5,16,f,0,0,21),b==="ribs")for(let d=0;d<4;d++)a(c,1,10,1.4,u,5.3,0,16+d*3.2);else b==="hivis"?(a(c,10.4,13.9,2,u,0,0,19),a(c,10.4,13.9,2,u,0,0,24),a(c,10.4,2,10,u,0,4,22),a(c,10.4,2,10,u,0,-4,22)):b==="falcon"?(a(c,1,9,7,u,5.3,0,23),a(c,1,3,3,15788248,5.6,0,25)):b==="suit"?(a(c,1,4,12,15657696,5.3,0,22),a(c,1.2,1.6,8,u,5.7,0,22.5)):b==="hoodie"?(a(c,1,8,4,u,5.3,0,17),a(c,6,15,4,f,-3,0,29.5)):b==="stripe2"?(a(c,10.4,13.9,2,u,0,0,20),a(c,10.4,13.9,2,u,0,0,24)):b==="vest"||b==="open"||v||w||b==="belt"||b==="sash"?a(c,1,4.5,13,u,5.3,0,21.5):a(c,1,8,4,u,5.3,0,25);a(c,10.6,14.1,1.6,b==="belt"||b==="sash"?u:2761760,0,0,14.5),n.cp&&a(c,1.6,13,17,vi(n.cp),-5.8,0,20)}i.armL=o(0,8.8,28),i.armR=o(0,-8.8,28);let S=n.w==="fist"&&y;for(let d of[i.armL,i.armR])a(d,4.4,4.4,12,f,0,0,-6),a(d,4,4,3,S?y:l,0,0,-13.4);let p=i.head=o(0,0,29.5);if(e&&e.head)i.chibi=1,i.headTilt=$0,s||p.add(Kr(i,_l(e.head)));else{let d=n.hs==="bald",_=n.m==="void";a(p,13.5,13.5,12.5,_?l||1381918:l,0,0,6.2);let A=n.hat==="hood"||n.hat==="helm"||n.hat==="riot"||n.hat==="falcon"||n.hat==="fire";!d&&!A&&(a(p,13.9,13.9,2.2,h,-.2,0,12),a(p,5,13.9,7,h,-4.4,0,7.5),(n.hs==="long"||n.hs==="pony"||n.hs==="bun"||n.hs==="bob")&&a(p,4,n.hs==="bob"?14:9,n.hs==="long"?11:8,h,-7.6,0,n.hs==="long"?2:3.5));let E=C=>{a(p,1,2.2,2.6,C,6.85,3,7),a(p,1,2.2,2.6,C,6.85,-3,7)};if(n.m==="skull"){a(p,1,3.2,3.2,1381918,6.85,3,6.8),a(p,1,3.2,3.2,1381918,6.85,-3,6.8),a(p,1,1.6,1.6,1381918,6.85,0,3.6);for(let C=-1;C<=1;C++)a(p,1,1.4,1.6,2763314,6.85,C*2.6,1.2)}else if(n.m==="void"){let C=g||u||10506456;a(p,1,2.6,1.8,C,6.85,3,7,1),a(p,1,2.6,1.8,C,6.85,-3,7,1)}else n.m==="goggles"?(a(p,1.6,13.8,3.2,2763314,6.4,0,7.4),a(p,1.2,3.4,2.4,g||7329535,7.2,3,7.4,1),a(p,1.2,3.4,2.4,g||7329535,7.2,-3,7.4,1)):n.m==="glasses"?(E(1844272),a(p,1.2,11,1,2763314,7.1,0,8.4),a(p,1.2,3.2,3,10146024,7.2,3,7,1),a(p,1.2,3.2,3,10146024,7.2,-3,7,1)):n.m==="shade"?a(p,1.4,12,2.6,1052692,7,0,7.2):n.m==="falcon"?(a(p,1.4,12,3,1381918,7,0,7.4),a(p,1.2,2.2,2.6,g||7334143,7.6,2.6,7.4,1),a(p,1.2,2.2,2.6,g||7334143,7.6,-2.6,7.4,1),a(p,1.2,2,2,g||7334143,7.6,0,6,1)):n.m==="domino"?(a(p,1.2,11,2.6,g||2105900,7,0,7.2),E(15657696)):E(1844272);n.m==="bandana"&&a(p,1.2,13.8,4,g||2105900,6.6,0,2.6);let T=n.hat;if(T==="hood")a(p,15,15.5,4,M,-1,0,13.6),a(p,6,15.5,13,M,-5.4,0,6.4),a(p,9,2,11,M,1.8,7.3,6.2),a(p,9,2,11,M,1.8,-7.3,6.2);else if(T==="helm"||T==="riot")a(p,14.8,14.8,8,M,-.4,0,10.4),a(p,2,14.8,2,M,7,0,7),T==="riot"&&a(p,1,12,5,6976648,7.6,0,5.4);else if(T==="fire")a(p,15,15,5,M,-.4,0,14.6),a(p,4,16.4,1.6,M,-8,0,12.4),a(p,17,17,1.4,M,-.4,0,12.2),a(p,1,5,4,15251498,7.6,0,15);else if(T==="falcon")a(p,14.8,14.8,9,M,-.4,0,10.6),a(p,6,2,9,15657696,-3,7.8,15),a(p,6,2,9,15657696,-3,-7.8,15),a(p,4,2,5,15657696,-6.5,8.4,20),a(p,4,2,5,15657696,-6.5,-8.4,20);else if(T==="horn")a(p,3,3,6,M,0,5.6,15),a(p,3,3,6,M,0,-5.6,15),a(p,2.2,2.2,4,M,1.5,6.5,19.5),a(p,2.2,2.2,4,M,1.5,-6.5,19.5);else if(T==="antler")for(let C of[1,-1])a(p,2,2,7,M,-1,C*5,16),a(p,2,4,2,M,-1,C*7,19),a(p,2,2,5,M,-1,C*8.5,21.5),a(p,2,2,4,M,1.6,C*4.8,20);else T==="band"?a(p,14.2,14.2,2,M,0,0,10.6):T==="fedora"||T==="bowler"||T==="top"?(a(p,17,17,1.6,M,-1,0,13.2),a(p,11.6,11.6,T==="top"?10:6,M,-1,0,T==="top"?18.8:16.8),n.hb&&a(p,12,12,1.6,vi(n.hb),-1,0,14.8)):T&&(a(p,14.6,14.6,4,M,-.5,0,14),(T==="cap"||T==="police"||T==="flat")&&a(p,6,12,1.2,M,6,0,12.4))}return s?(r.own(n.w,n.wv||n.w,n.w==="fist"?"fists":n.w),s(i,r),e&&e.head&&!i.ownHead&&r.hull(p,_l(e.head),i.eyeCols),i.join(),i):(O0[t]&&O0[t](i,(d,..._)=>d===i.head&&i.chibi?null:a(d,..._),{S:l,T1:f,T2:u,HC:M,MC:g,WC:y}),vl(i,n.w,y),i)}var O0={Patriot:(n,t,e)=>{t(n.inner,4,15,3,12066346,1,0,29.6),t(n.inner,1.4,6,3,14166570,5.4,0,27)},Cyborg:(n,t)=>{t(n.armR,5,5,6,10134702,0,0,-3),t(n.armL,5,5,6,10134702,0,0,-3),t(n.inner,1,4,4,7329535,5.4,0,24,1),t(n.head,1,2.6,2.6,16728128,7.1,-3,7.4,1)},Guardian:(n,t,e)=>{t(n.head,2,2,5,e.T2,-1,0,18.5),t(n.inner,4,16,3,e.T2,0,0,29.6)},Ranger:(n,t)=>{t(n.inner,3,4,13,6965802,-6.4,-3,24);for(let e=0;e<3;e++)t(n.inner,1,1,3,15261904,-6.4,-4.4+e*1.4,32)},Inventor:(n,t)=>{t(n.inner,4,10,10,6965802,-7,0,23),t(n.inner,2,2,6,10134702,-8,3,31)},Firefighter:(n,t)=>{t(n.inner,3,8,11,12103840,-6.6,0,23)},Exorcist:(n,t)=>{t(n.inner,1,1.6,8,15255900,5.5,0,23),t(n.inner,1,5,1.6,15255900,5.5,0,25)},Beastmaster:(n,t)=>{t(n.inner,6,15.5,3,9071178,0,0,29.5)},Sage:(n,t)=>{t(n.head,1.6,9,5,12105904,7,0,2)},Chronomancer:(n,t)=>{t(n.inner,1,4.4,4.4,15255900,5.5,0,25),t(n.inner,1.2,.6,1.8,2105900,5.8,0,25.6)},"Gravity Mage":(n,t)=>{t(n.inner,3,3,3,10506456,0,10,36,1),t(n.inner,3,3,3,10506456,0,-10,34,1)},Pyromancer:(n,t)=>{t(n.armL,3,3,3,16747050,0,0,-16.4,1),t(n.armR,3,3,3,16747050,0,0,-16.4,1)},Phantom:(n,t)=>{t(n.inner,1,6,6,7332e3,5.4,0,23,1)},Voidwalker:(n,t)=>{t(n.inner,1,6,6,6965976,5.4,0,23,1)},Illusionist:(n,t)=>{t(n.inner,1,1.6,3,10491928,5.7,0,27)},Gunslinger:(n,t)=>{for(let e of[-1,1])for(let i=0;i<5;i++)t(n.inner,1.2,2.2,2.2,3810840,5.2,e*(3.6-i*1.8),25.5-i*2.4),t(n.inner,1.3,1,1,13145642,5.8,e*(3.6-i*1.8),25.5-i*2.4);t(n.head,1.4,3,6,8010416,-6.4,1.5,8)}},dl=2760986,z0=62,k0=n=>[[18,9,4,3811868,0,-23,0],[18,9,4,3811868,0,23,0],[6,6,60,5914664,0,-23,2],[6,6,60,5914664,0,23,2],[6.4,2,60,8018490,0,-25.2,2],[6.4,2,60,8018490,0,20.8,2],[7,7,4,4876874,0,-23,7],[7,7,4,4876874,0,23,10],[3,3,14,5914664,6,-23,4],[3,3,14,5914664,6,23,4],[3,3,14,5914664,-6,-23,4],[3,3,14,5914664,-6,23,4],[8,60,6,6965806,0,0,61],[20,62,3,9069632,0,0,67],[12,62,3,4863008,0,0,70],[3,3,9,2760986,0,0,54,"swing"],[9,9,4,"bellDk",0,0,51,"swing",n],[13,13,5,"bell",0,0,46,"swing",n],[16,12,12,"bell",0,0,34,"swing",n],[12,16,12,"bell",0,0,34,"swing",n],[20,14,7,"bell",0,0,27,"swing",n],[14,20,7,"bell",0,0,27,"swing",n],[26,18,4,"bellDk",0,0,23,"swing",n],[18,26,4,"bellDk",0,0,23,"swing",n],[16.6,3,18,"bellLt",0,-3,29,"swing",n],[3,16.6,18,"bellLt",3,0,29,"swing",n],[5,5,7,2760986,0,0,17,"swing"]],pl=[-8,12],tp=(n,t,e,i,s,r)=>[[17,27,2,t,0,0,0],[16,26,10,n,0,0,2],[.6,26,.8,t,8.1,0,6],[.6,26,.8,t,8.1,0,9],[17,3,12.4,e,0,-11.6,0],[17,3,12.4,e,0,11.6,0],[16.6,26.6,1.2,e,0,0,11],[14,24,.6,16771232,0,0,11.8,0,1],[16,26,4,n,0,0,12,"lid"],[12,26,2.4,n,0,0,16,"lid"],[7,26,1.6,n,0,0,18.4,"lid"],[16.4,3,4.2,e,0,-11.6,12,"lid"],[12.4,3,2.6,e,0,-11.6,16,"lid"],[7.4,3,1.8,e,0,-11.6,18.4,"lid"],[16.4,3,4.2,e,0,11.6,12,"lid"],[12.4,3,2.6,e,0,11.6,16,"lid"],[7.4,3,1.8,e,0,11.6,18.4,"lid"],[1,26.4,1.2,i,8.2,0,12,"lid"]],h_=[...tp("cb","cd","ct","ch"),[1.2,6,6,"ct",8.4,0,5],[1,3.4,3.4,"cg",9,0,6.3,0,1]],f_=[...tp(3807818,1969192,15777856,16774320),[1.6,7,7,15261904,8.4,0,4],[1,1.6,1.6,16719920,9.3,-1.6,7.4,0,1],[1,1.6,1.6,16719920,9.3,1.6,7.4,0,1],[1,3,1,3813424,9.3,0,5],...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,8]),...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,3.6]),[3,3,6,15260864,-2,-15,14,"lid"],[3,3,6,15260864,-2,15,14,"lid"],[2.2,2.2,4,14208176,-3,-16.4,19,"lid"],[2.2,2.2,4,14208176,-3,16.4,19,"lid"],[3,6,2,15777856,0,0,20,"lid",1]],u_={chest:h_,chestS:f_,sheep:[[4,3,6,dl,-7,4,0,"walk"],[4,3,6,dl,-7,-4,0,"walk2"],[4,3,6,dl,7,4,0,"walk2"],[4,3,6,dl,7,-4,0,"walk"],[22,13,11,15789280,0,0,6],[16,11,3,14867660,-2,0,17],[9,9,8,15789280,12,0,11],[1,2,2,1709606,16.6,2.4,15],[1,2,2,1709606,16.6,-2.4,15],[3,2,4,14209216,10,5.5,15],[3,2,4,14209216,10,-5.5,15]],hound:[[3,3,7,5913120,-7,3,0,"walk"],[3,3,7,5913120,-7,-3,0,"walk2"],[3,3,7,5913120,7,3,0,"walk2"],[3,3,7,5913120,7,-3,0,"walk"],[22,9,9,9070656,0,0,6],[9,8,8,9070656,12,0,11],[5,5,4,6965800,17.5,0,11],[1.6,2,2,1709606,20.2,0,13],[1,1.6,1.6,1709606,15.6,2.4,16],[1,1.6,1.6,1709606,15.6,-2.4,16],[3,2,5,5913120,10,4,17],[3,2,5,5913120,10,-4,17],[9,2.5,2.5,9070656,-15,0,13]],parcel:[[18,14,14,9070656,0,0,0],[18.4,2,14.4,13142576,0,0,-.2],[2,14.4,14.4,13142576,0,0,-.2],[18.6,14.6,1,4863268,0,0,14]],flag:[[3,3,40,4863268,0,0,0],[16,1.6,10,11022378,9.5,0,30,"glow"]],item:[[10,10,10,15778364,0,0,6,"bob"],[3.4,10.4,3.4,16774848,0,0,9,"bob",1]],totem:[[18,18,5,3814980,0,0,0],[14,14,34,5130842,0,0,0],[5,14.4,34,6972788,-4.6,0,0],[1,6,6,"rune",7.3,0,24,"bob",1],[1,6,6,"rune",-7.3,0,24,"bob",1]],shrine:[[32,22,14,6972788,0,0,0],[24,16,16,9078392,0,0,14],[12,12,3,3813424,0,0,30],[7,7,10,16747056,0,0,33,"flame",1],[3,3,7,16769152,0,0,35,"flame",1]],brazier:[[6,6,24,3814960,0,0,0],[16,16,5,5591114,0,0,24],[12,12,2,2761760,0,0,29],[9,9,8,16747056,0,0,30,"flame",1],[4,4,8,16769152,0,0,31,"flame",1]],lantern:[[12,12,2,4864038,0,0,0],[1.8,1.8,20,4864038,-6,0,2],[1.8,1.8,20,4864038,6,0,2],[1.8,12,1.8,4864038,0,0,22],[8,8,14,16770976,0,0,3,"glow",1],[3,3,9,13664304,0,0,5,"flame",1],[14,14,2,5914664,0,0,20]],terminal:[[24,20,6,"term",0,0,0],[20,16,18,"term",0,0,6],[2,12,12,"termLight",10.5,0,12,"glow",1],[8,2,3,2762290,0,-9,12],[1,1,20,6050660,0,-11,-4]],terminalOn:[[24,20,6,9430783,0,0,0],[20,16,18,9430783,0,0,6],[2,12,12,13170943,10.5,0,12,"glow",1],[8,2,3,2772052,0,-9,12],[1,1,20,7911628,0,-11,-4]],canister:[[12,12,16,9426687,0,0,0],[12.4,12.4,3,2837091,0,0,5],[4,4,3,14217983,0,0,16]],purifier:[[14,14,19,12119154,0,0,0],[14.4,14.4,3,3164972,0,0,6],[4,4,3,15335384,0,0,19,0,1]],generator:[[44,30,30,"gen",0,0,0],[1,14,8,"genlight",22.2,0,12,"glow",1],[46,32,2,3423288,0,0,30]],egg:[[2,2,22,10924195,-19,0,0],[2,2,22,10924195,19,0,0],[40,1.4,1.4,10924195,0,0,20],[40,1.4,1.4,10924195,0,1,6],[9,9,14,15132360,-9,0,0,"glow"],[10,10,18,15658708,0,-1,2,"glow"],[9,9,14,15132360,9,0,0,"glow"],[4,4,4,13685944,0,0,20]],pillar:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1]],pillarCracked:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1],[1,2,20,16769658,7.6,0,18,0,1]],pillarDone:[[18,18,4,3099226,0,0,0],[10,12,5,5929612,-2,1,4],[4,5,3,9426687,5,-4,0]],bell:k0(0),bellRung:k0(1),sporeVent:[[24,16,10,6001265,0,0,0],[3,12,2,1522727,-8,0,10],[3,12,2,1522727,0,0,10],[3,12,2,1522727,8,0,10]],vent:[[28,18,13,"vent",0,0,0],[3,14,2,2505512,-9,0,13],[3,14,2,2505512,-3,0,13],[3,14,2,2505512,3,0,13],[3,14,2,2505512,9,0,13]],coil:[[28,20,14,"coil",0,0,0],[8,8,14,"coil",0,0,14],[12,12,2,5917240,0,0,28]],coilReady:[[28,20,14,13957375,0,0,0],[8,8,14,13957375,0,0,14],[12,12,4,10808063,0,0,28,"glow",1]],scrap:[[20,14,14,10191460,0,0,0],[21,1,1.6,16764800,0,-7.2,4],[21,1,1.6,16764800,0,-7.2,10],[3,3,3,6969928,-6,0,14],[4,2,2,16764800,4,2,14]],spring:[[36,20,3,3828346,0,0,0],[30,15,1,9431295,0,0,3,"glow",1],[6,6,4,5929600,-17,-8,0],[5,5,3,5929600,16,7,0]],lootGold:[[8,8,2,13146666,0,0,0,"bob"],[8,8,2,15255900,1,1,2,"bob"],[8,8,2,16178296,-1,0,4,"bob",1],[3,3,1,16774848,0,0,6,"bob",1]],lootPotion:[[7,7,8,14170682,0,0,2,"bob",1],[8,8,2,11020842,0,0,1,"bob"],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootFast:[[9,4,4,4885216,0,0,4,"bob",1],[4.6,4.4,4.4,15266047,2.4,0,3.8,"bob"]],lootMagic:[[9,4,4,10115800,0,0,4,"bob",1],[4.6,4.4,4.4,15788287,2.4,0,3.8,"bob"]],lootStamina:[[7,7,8,8110666,0,0,2,"bob",1],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootGem:[[6,6,6,"gem",0,0,6,"bob",1],[8,8,3,"gem",0,0,7.5,"bob",1],[4,4,3,"gem",0,0,12,"bob",1],[3,3,3,"gem",0,0,3,"bob",1]],plate:[[48,24,2,"plate",0,0,0],[50,1.4,2.4,14602922,0,-12,0],[50,1.4,2.4,14602922,0,12,0],[1.4,24,2.4,14602922,-24.5,0,0],[1.4,24,2.4,14602922,24.5,0,0]]};function d_(){let n=$r(),{part:t,inner:e}=n;n.prop=1,n.sheep=1,n.inner.position.z=0,n.body.position.z=0,n.face=null,n.ph=0,n.last=null,n.lastT=null;let i=15789280,s=16315626,r=14735558,a=3812904,o=1314832;n.legs=[];for(let[l,h,f]of[[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){let u=new Yt;u.position.set(l,h,8),e.add(u),t(u,3,3,7,a,0,0,-3.5),t(u,3.4,3.4,1.6,o,0,0,-7.2),n.legs.push({g:u,ph:f})}let c=new Yt;e.add(c),n.wool=c,t(c,22,14,10,i,0,0,13),t(c,18,15,3,s,0,0,19),t(c,20,12,2,r,0,0,8.4);for(let[l,h,f,u]of[[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])t(c,u,u,u*.8,(l+h)%2?s:i,l,h,f);n.tail=new Yt,n.tail.position.set(-11.5,0,15),c.add(n.tail),t(n.tail,4,4,4,s,-1.5,0,0),n.head=new Yt,n.head.position.set(11,0,15),e.add(n.head),t(n.head,8,8,8,a,4,0,1),t(n.head,8,9,3.4,i,2.6,0,5.6),t(n.head,4,6,2,s,1,0,7.6),n.ears=[];for(let l of[1,-1]){let h=new Yt;h.position.set(2,l*4.6,3.5),n.head.add(h),t(h,2,4,1.6,a,0,l*1.8,0),t(h,1.2,2.4,.6,12094074,.4,l*1.8,.6),n.ears.push({e:h,sy:l})}for(let l of[1,-1])t(n.head,1,1.8,1.8,1052688,8.2,l*2.2,2.6),t(n.head,.6,.8,.8,16777215,8.6,l*2.6,3.2,1);return t(n.head,1,3.4,1.6,6965824,8.3,0,-1.4),n}function p_(n,t,e){let i=n.lastT===null?0:Math.min(.1,Math.max(0,e-n.lastT));n.lastT=e;let s=n.last?Math.hypot(t.x-n.last.x,t.y-n.last.y)/Math.max(i,.001):0;n.last={x:t.x,y:t.y};let r=t.moving&&s>2,a=t.face||0;n.face===null&&(n.face=a);let o=a-n.face;o=Math.atan2(Math.sin(o),Math.cos(o)),n.face+=o*Math.min(1,i*8),n.root.position.set(t.x,t.y,(t.z||0)+Es(t,n,e)),n.root.rotation.z=n.face,n.root.scale.setScalar(t.size||1),n.ph+=i*(r?Math.min(16,4+s*.12):0);let c=n.ph,l=r?Math.sin(c):0;for(let m of n.legs)m.g.rotation.y=r?Math.sin(c+m.ph)*.75:0;n.wool.position.z=r?Math.abs(Math.sin(c))*1.4:Math.sin(e*2.2)*.25,n.wool.rotation.x=r?Math.sin(c)*.04:0;let h=!r&&Math.sin(e*.55+t.x*.01)>.35,f=h?Math.sin(e*9)*.06:0,u=r?Math.sin(c*2)*.08:h?.75+f:Math.sin(e*1.3)*.05;n.head.rotation.y+=(u-n.head.rotation.y)*Math.min(1,i*6),n.head.position.z=15+(h?-2:0),n.head.rotation.z=r?0:Math.sin(e*.8+t.y*.01)*.25,n.tail.rotation.z=Math.sin(e*(r?14:5))*(r?.6:.3);for(let{e:m,sy:x}of n.ears)m.rotation.x=x*(.25+Math.max(0,Math.sin(e*3.1+x))*.25)}var We={b:4163310,b2:2909392,lt:7332607,wh:13170943,dp:1984692,nose:926832,alpha:.8};function m_(){let n=$r(),{part:t,inner:e}=n;n.gwolf=1,n.inner.position.z=0,n.body.position.z=0,n.ph=0,n.legs=[];for(let[r,a,o,c]of[[7,3.2,1,0],[7,-3.2,1,.35],[-8,3.2,0,Math.PI],[-8,-3.2,0,Math.PI+.35]]){let l=new Yt;l.position.set(r,a,10),e.add(l),t(l,2.8,2.6,6,We.b,0,0,-3),t(l,2.2,2.2,4.4,We.b2,o?.3:-.3,0,-7.6),t(l,3.2,2.6,1.4,We.lt,.5,0,-9.3),n.legs.push({g:l,front:o,ph:c})}let i=new Yt;e.add(i),n.torso=i,t(i,18,8.4,7.4,We.b,0,0,14),t(i,7,9.2,9,We.lt,7,0,14.6,1),t(i,13,6.4,2,We.dp,-1,0,10.2),t(i,15,5,1.6,We.lt,-1,0,18.2,1),t(i,6.4,8.8,8,We.b,-7,0,14.4),t(i,4,9,4.4,We.wh,9.4,0,18.6,1),t(i,2.4,9.4,2.4,We.wh,4.4,0,18.4,1),n.head=new Yt,n.head.position.set(11.5,0,19.5),i.add(n.head);let s=n.head;t(s,7,7,6.4,We.b,1.5,0,0),t(s,3.2,7.4,1.6,We.lt,3,0,3.2),t(s,6,4.2,3,We.lt,7,0,-1),t(s,1.4,2.2,1.4,We.nose,10.2,0,-.2);for(let r of[1,-1])t(s,1,1.6,1.2,16777215,5.1,r*2.2,1.3,1);n.ears=[];for(let r of[1,-1]){let a=new Yt;a.position.set(.4,r*2.4,3.2),s.add(a),t(a,2.2,2.4,2.6,We.b,0,0,1.3),t(a,1.4,1.6,2.4,We.lt,0,0,3.6,1),n.ears.push(a)}n.jaw=new Yt,n.jaw.position.set(4.6,0,-2.6),s.add(n.jaw),t(n.jaw,5.6,3.6,1.4,We.lt,2.8,0,-.4);for(let r of[1,-1])t(n.jaw,1,.8,1.4,16777215,4.8,r*1.2,.8,1);n.tail=new Yt,n.tail.position.set(-10.5,0,16.5),i.add(n.tail),t(n.tail,4.4,3.6,3.4,We.b,-2,0,.4),t(n.tail,4.6,4.4,4,We.lt,-5.6,0,1.4,1),t(n.tail,3.4,3.4,3.2,We.wh,-8.8,0,2.2,1),n.wisps=[];for(let r=0;r<6;r++)n.wisps.push(t(i,1.6,1.6,1.6,r%2?We.wh:We.lt,0,0,0,1));return n}function g_(n,t,e){let i=n.lastT===void 0?0:Math.min(.1,Math.max(0,e-n.lastT));n.lastT=e;let s=t.rise===void 0?1:t.rise,r=!!t.moving,a=!!t.run,o=t.hit>0?Math.min(1,t.hit*5):0;n.root.visible=!0,n.root.position.set(t.x,t.y,(t.z||0)+Es(t,n,e)+Ml(t)-(1-s)*12),n.root.rotation.z=t.face||0,n.root.scale.setScalar((t.size||1.7)*(.55+.45*s));let c=(t.walk||0)*(a?1.6:1.15);for(let h of n.legs){let f=a?h.ph:(h.front?0:Math.PI)+(h.g.position.y>0?0:Math.PI);h.g.rotation.y=r?Math.sin(c+f)*(a?.95:.6):0}n.torso.position.z=r?Math.abs(Math.cos(c))*(a?2.2:1):Math.sin(e*2.4)*.3,n.torso.rotation.y=(a?Math.sin(c)*.06:0)+(t.charge?.12:0)-.2*o;let l=t.bite>=0?Math.sin(Math.min(1,t.bite)*Math.PI):0;n.head.rotation.y=.28*l+(t.charge?.18:0),n.head.position.x=11.5+2*l,n.jaw.rotation.y=.75*l,n.head.rotation.z=r||l?0:Math.sin(e*.7+t.x*.01)*.25;for(let h of n.ears)h.rotation.y=a||t.charge?-.55:Math.max(0,Math.sin(e*2.7))*-.15;n.tail.rotation.z=Math.sin(e*(r?12:5))*(r?.3:.5),n.tail.rotation.y=a?-.15:.12+Math.sin(e*1.6)*.05,n.wisps.forEach((h,f)=>{let u=((t.still?0:e)*.8+f/n.wisps.length)%1;h.position.set(-4-u*12+f%3*3,(f%2?1:-1)*(1.5+u*2),18+u*10+Math.sin(e*3+f)*1.2),h.scale.setScalar(Math.max(.05,1-u))}),bl(n,(t.ghost||We.alpha*(.25+.75*s))*(t.blink?.55:1))}function x_(n){let t=new Yt,e={root:t,lootWpn:1,vmeshes:[],vmats:[],dispose(){e.vmeshes.forEach(i=>{i.material.dispose(),i.dispose()})}};if(n){let i=Ts.get(n);i||(i=Tf(n),Ts.set(n,i));let s=new Yt;s.rotation.x=Math.PI/2,s.position.z=12;let r=Kr(e,i);s.add(r),t.add(s),e.spin=s}return e}function y_(n,t){if(n==="sheep")return d_();let e=$r(),i=[];e.prop=1,e.inner.position.z=0,e.body.position.z=0;for(let s of u_[n]||[]){let r=typeof s[3]=="string"?t&&t[s[3]]||8947848:s[3];if(s[7]==="lid"){e.lid||(e.lid=new Yt,e.lid.position.set(pl[0],0,pl[1]),e.inner.add(e.lid)),e.part(e.lid,s[0],s[1],s[2],r,s[4]-pl[0],s[5],s[6]+s[2]/2-pl[1],s[8]);continue}if(s[7]==="swing"){e.swing||(e.swing=new Yt,e.swing.position.z=z0,e.inner.add(e.swing)),e.part(e.swing,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2-z0,s[8]);continue}let a=e.part(e.inner,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2,s[8]);s[7]&&i.push([a,s[7],a.position.z,a.rotation.z])}return e.anims=i,e}function __(n,t,e){if(n.sheep){p_(n,t,e);return}n.root.position.set(t.x,t.y,(t.z||0)+Es(t,n,e)),n.root.rotation.z=t.face||0,n.root.scale.setScalar(t.size||1),n.swing&&(n.swing.rotation.y=t.swing||0),n.lid&&(n.lid.rotation.y=t.lid||0);for(let[i,s,r]of n.anims)if(s==="bob")i.position.z=r+Math.sin(e*3+t.x)*2.5,i.rotation.z=e*1.6;else if(s==="flame")i.scale.set(1,1,.8+.35*Math.abs(Math.sin(e*14+t.x)));else if(s==="glow"){let a=.85+.15*Math.sin(e*4);i.scale.set(a,a,a)}else(s==="walk"||s==="walk2")&&(i.rotation.y=t.moving?Math.sin(e*12)*(s==="walk"?.6:-.6):0)}var lr={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,stations:[{k:"shop",x:62,y:-22,label:"Shop",col:14700602},{k:"weapons",x:-62,y:26,label:"Weapons",col:13160664},{k:"gym",x:70,y:56,label:"Training",col:7327855},{k:"save",x:22,y:-56,label:"Save progress",col:4885216}],spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34},v_={shop:[[7,7,8,14170682,0,0,0,1],[8,8,2,11020842,0,0,-4],[3,3,4,15261904,0,0,6],[3.6,3.6,1.6,9071168,0,0,8.6],[2,7.4,2,16751242,0,0,1,1]],weapons:[[2.4,1.4,16,13160664,0,0,3,1],[1,1.6,13,16777215,0,0,4,1],[9,2.4,1.8,14262826,0,0,-5.6],[2,2,5,6965802,0,0,-9],[2.8,2.8,2,14262826,0,0,-12.4]],gym:[[14,1.8,1.8,11055288,0,0,0],[3,6,6,3816004,-6,0,0],[3,6,6,3816004,6,0,0],[1.6,7,7,5592414,-8.4,0,0],[1.6,7,7,5592414,8.4,0,0]],save:[[12,2,12,2775712,0,0,0],[6,2.2,4,13160664,0,0,3.6],[2,2.4,3,2775712,1.4,0,3.6],[8,2.2,4.4,15789280,0,0,-3.2],[6,2.4,.8,6982320,0,0,-2.6],[1.6,2.2,1.6,1718896,-5,0,5]]};function b_(){let n=$r(),{part:t,inner:e}=n;n.house=1,n.inner.position.z=0,n.body.position.z=0,n.doorA=0,n.roofK=0,n.lastT=null;let{w:i,d:s,wall:r,course:a,doorW:o,doorH:c}=lr,l=i/2,h=s/2,f=[8016944,6965802,8543286],u=4861984,m=new Yt,x=new Yt,M=new Yt,g=new Yt;e.add(m,x,M),n.front=x,n.roof=M,n.door=g;for(let p=0;p<8;p++)t(e,i-4,(s-4)/8,1,p%2?10122312:9071168,0,-h+2+(p+.5)*(s-4)/8,.5);t(e,64,44,.6,9056304,0,8,1.3),t(e,54,34,.7,13148240,0,8,1.6),t(e,44,24,.8,9056304,0,8,1.9);for(let p=0;p<r/a;p++){let d=p*a+a/2,_=f[p%3];if(t(m,i,4,a-.4,_,0,-h+2,d),t(m,4,s,a-.4,_,-l+2,0,d),t(x,4,s,a-.4,_,l-2,0,d),d>c)t(x,i,4,a-.4,_,0,h-2,d);else{let A=(i-o)/2;t(x,A,4,a-.4,_,-l+A/2,h-2,d),t(x,A,4,a-.4,_,l-A/2,h-2,d)}}for(let[p,d,_]of[[-l,-h,m],[l,-h,m],[-l,h,m],[l,h,x]])t(_,7,7,r+2,u,p+(p<0?3.5:-3.5),d+(d<0?3.5:-3.5),(r+2)/2);t(x,4,6,c+2,u,-o/2-2,h-2,(c+2)/2),t(x,4,6,c+2,u,o/2+2,h-2,(c+2)/2),t(x,o+8,6,3,u,0,h-2,c+1.5);for(let[p,d,_,A,E]of[[-56,-h,18,1.2,m],[64,-h,18,1.2,m],[-l,-6,1.2,16,m],[l,-50,1.2,16,x],[l,14,1.2,16,x]])E&&(t(E,_,A,12,16769184,p+(A>_?p<0?.2:-.2:0),d+(_>A?.2:0),26,1),t(E,_?_+4:2,A?A+4:2,2,4861984,p,d,19));g.position.set(-o/2,h-2,0),x.add(g),t(g,o,2.4,c,5913118,o/2,0,c/2);for(let p=0;p<Math.floor(o/7)-1;p++)t(g,1,2.8,c-2,4861462,6+p*7,0,c/2);t(g,o-2,2.8,1.6,3810322,o/2,0,c*.3),t(g,o-2,2.8,1.6,3810322,o/2,0,c*.75),t(g,2,3.6,2.4,14262826,o-4,0,c/2),t(x,o+16,1.6,9,6045218,0,h+.4,c+8),t(x,o+18,1.8,1.4,8016948,0,h+.5,c+13),t(x,4,4,5,16765056,o/2+8,h+2,c-2,1),t(x,4,4,5,16765056,-o/2-8,h+2,c-2,1);let y=lr.hearth;t(e,26,10,20,6974064,y,-h+9,10),t(e,14,4,6,16747056,y,-h+12,3.5,1),t(e,30,12,3,5592412,y,-h+9,21.5),t(m,12,9,r+18,6974064,y,-h+4.5,20+(r+18)/2-20),t(m,14,11,3,5592412,y,-h+4.5,r+19.5);let b=lr.bed;t(e,22,36,7,6965802,b.x,b.y,3.5),t(e,22,26,3.5,11024954,b.x,b.y+4,8.5),t(e,18,8,4.5,15657696,b.x,b.y-12,9),t(e,24,2,12,5914148,b.x,b.y-18,6),t(e,7,7,8,8016944,b.x+16,b.y-14,4),t(e,3,3,4,16765056,b.x+16,b.y-14,10,1);let w={};for(let p of lr.stations)w[p.k]=p;{let p=w.shop;t(e,12,34,14,8016944,p.x+12,p.y,7),t(e,13,35,2,10122312,p.x+12,p.y,15),t(e,4,4,5,14170682,p.x+12,p.y-9,18.5,1),t(e,4,4,5,3852378,p.x+12,p.y,18.5,1),t(e,4,4,5,4885216,p.x+12,p.y+9,18.5,1),t(e,9,9,12,6965802,p.x+14,p.y+24,6)}{let p=w.weapons;t(e,4,30,22,5914148,p.x-16,p.y,11);for(let d=0;d<3;d++)t(e,1.6,1.6,20,[13160664,11542560,11055288][d],p.x-13,p.y-9+d*9,13);t(e,10,6,4,3816004,p.x-2,p.y-14,10),t(e,6,4,8,3816004,p.x-2,p.y-14,4)}{let p=w.gym;t(e,3,3,22,6965802,p.x+14,p.y+4,11),t(e,9,9,12,13148272,p.x+14,p.y+4,17),t(e,6,6,6,13148272,p.x+14,p.y+4,26),t(e,14,2,2,6965802,p.x+14,p.y+4,19);for(let[d,_]of[[0,-14],[-6,-14]])t(e,5,5,4,3816004,p.x+d,p.y+_,2)}{let p=w.save;t(e,12,12,4,9078392,p.x,p.y,2),t(e,8,8,14,10131082,p.x,p.y,11),t(e,12,12,3,9078392,p.x,p.y,19.5)}for(let p of lr.stations)t(e,18,18,.5,p.col,p.x,p.y,2.3,1);n.icons=[];for(let p of lr.stations){let d=new Yt;d.position.set(p.x,p.y,40),e.add(d);for(let _ of v_[p.k])t(d,_[0],_[1],_[2],_[3],_[4],_[5],_[6],_[7]);n.icons.push({g:d,s:p})}t(m,40,6,2,8016948,66,-h+5,32);for(let p=0;p<4;p++)t(m,5,4,6,[14170682,15255900,3852378,10123992][p],52+p*9,-h+5,36);t(e,10,10,14,6965802,l-12,h-12,7),t(e,10.4,10.4,1.4,3811866,l-12,h-12,11),t(e,10,10,14,6965802,-l+12,h-12,7);let v=[9058858,8007716],S=Math.ceil((s+16)/16);for(let p=0;p<S;p++)t(M,i+16,s+16-p*16,5,v[p%2],0,0,r+2.5+p*5);return t(M,i+16.4,4,3,5909022,0,0,r+2.5+S*5),M.traverse(p=>{p.isMesh&&(p.material=p.material.clone(),p.material.transparent=!0,n.mats.set("roof"+n.mats.size,p.material))}),n}function M_(n,t,e){n.root.position.set(t.x,t.y,0),n.root.rotation.z=0,n.root.scale.setScalar(1),n.root.visible=!0;let i=n.lastT===null?1:Math.min(.1,Math.max(0,e-n.lastT));n.lastT=e;let s=a=>Math.min(1,i*a);n.doorA+=((t.door||0)-n.doorA)*s(5),n.door.rotation.z=-n.doorA*1.7,n.roofK+=((t.inside?1:0)-n.roofK)*s(7);let r=n.roofK;n.roof.position.z=r*20,n.roof.visible=r<.98,n.roof.traverse(a=>{a.isMesh&&(a.material.opacity=1-r,a.material.depthWrite=r<.05,a.castShadow=r<.5)}),n.front.scale.z=1-.75*r;for(let{g:a,s:o}of n.icons){let c=t.station===o.k,l=c?1.9:1.4;a.visible=r>.3,a.position.z=40+Math.sin(e*2.2+o.x)*2.5,a.rotation.z=e*(c?2.4:1.1),a.scale.setScalar(a.scale.x+(l-a.scale.x)*s(8))}}var xl=Math.PI/2,dn=n=>n-xl,B0={punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}},w_=[-3,-2,4,4,1],S_=[3,5,6,5,3],ml=(n,t)=>{let e=Math.max(0,Math.min(4,t*5-.5)),i=Math.min(3,Math.floor(e)),s=e-i,r=s*s*(3-2*s);return n[i]+(n[i+1]-n[i])*r},G0=new Ot(1838380),A_=11.6;function E_(n){if(!(n.smoked&&n.smokeW===n.wpnG)){if(!n.smoked&&n.head)for(let t of[1,-1]){let e=new se(Li(1.4,3.4,2.4),Rf(13671167));e.position.set(A_,t*4.3,6.6),e.material.userData.smoked=1,e.dispose=()=>e.geometry.dispose(),n.head.add(e),(n.vmeshes||(n.vmeshes=[])).push(e)}n.smoked=1,n.smokeW=n.wpnG,n.flash=void 0,n.root.traverse(t=>{let e=t.isMesh&&t.material;!e||e.userData.smoked||!e.color||(e.userData.smoked=1,e.color.lerp(G0,.82),e.userData.base&&e.userData.base.lerp(G0,.82))})}}function bl(n,t){if(n.alpha===t)return;n.alpha=t;let e=t<.99;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material;s.userData.solid===void 0&&(s.userData.solid=!s.transparent),s.userData.solid&&(s.transparent=e,s.opacity=t,s.depthWrite=!e,s.needsUpdate=!0)})}var ep=n=>{let t=Math.max(0,Math.min(1,n)),e=1-Math.pow(1-t,2.1);return{tilt:Math.PI*2*e,lift:Math.sin(Math.min(1,t*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(t*Math.PI)*1.5)}},T_=24,Ml=n=>n.jump>=0?Math.sin(Math.min(1,n.jump)*Math.PI)*T_:0;function Es(n,t,e,i=6){if(t.fzT===e&&t.fz!==void 0)return t.fz;let s=sn.wet(n.x,n.y),r=n.jump>=0,a=s?sn.water-(n.sink?i:0):sn.stand(n.x,n.y),o=t.fzT===void 0?0:Math.min(.1,Math.max(0,e-t.fzT));return t.fzT=e,r||s||t.fzE>0?(t.fz=t.fz===void 0?a:t.fz+(a-t.fz)*(1-Math.exp(-o*14)),t.fzE=r||s?.3:t.fzE-o):t.fz=a,t.wading=s&&!r&&!!n.sink,t.fz}function R_(n,t,e){let i=t.anim,s=t.size||np,r=t.ph!==void 0?t.ph:(t.walk||0)/4*Math.PI*2,a=i==="run",o=0,c=-24,l=0,h=0,f=0,u=0,m=n.headTilt||0,x=24,M=0,g=0,y=0,b=0,w=0,v=0,S=0,p=1;if(i==="walk"||a){let d=Math.cos(r),_=Math.sin(r),A=Math.abs(_),E=a?1+.07*((t.tier||1)-1):1,T=(a?1.08:.72)*E,C=(a?1.15:.6)*E;f=d*T,u=-d*T,w=Math.max(0,_)*(a?4.4:2.2),v=Math.max(0,-_)*(a?4.4:2.2),h=-d*C,l=d*C,S=a?.16:.06,y=d*(a?.2:.1),b=_*(a?.045:.035),c+=A*(a?3:1.3)-(a?1:0),o=a?.2+.05*((t.tier||1)-1)+.03*A:.045,m-=a?.1:0,p=1-(1-A)*(a?.05:.025)}else if(i==="idle"){let d=Math.sin(e*2.4+(n.phase||0));c+=d*.5,h=d*.04,l=-d*.04}else if(i==="attack"){let d=B0[t.mk]||B0.swing,_=Math.max(0,Math.min(1,t.q||0));l=dn(ml(d.f,_)),h=dn(ml(d.b,_)),o=ml(w_,_)*.035*d.lean;let A=ml(S_,_)*.05;f=-A,u=A,d.reach&&(M=d.reach*Math.sin(Math.min(1,_*1.6)*Math.PI))}else if(i==="jump"){let d=Math.max(0,Math.min(1,t.jump||0)),_=Math.sin(d*Math.PI),A=d<.5?1:1-(d-.5)*1.6;f=-1.25*_*A,u=.55*_-.9*Math.max(0,d-.5),w=3.4*_,v=2.2*_,h=-1.7*_,l=-1.35*_,S=.55*_,o=.22*(1-d*1.5),p=1-.07*Math.cos(d*Math.PI*2)*-1,m-=.08*_}else if(i==="charge")l=dn(2.3),h=dn(2.45),o=-.07,c-=1,f=-.15,u=.15,g=(t.chg||0)*.04;else if(i==="beam")l=dn(-.05),h=dn(.08),o=.07,f=-.2,u=.2,g=.02;else if(i==="cast")l=dn(-1.25),h=dn(-1.9),c+=t.f?1:0,o=-.05;else if(i==="fly"){let d=t.moving?1:0;o=.1+.3*d,f=.22+.3*d+Math.sin(e*2.3)*.07,u=.36+.3*d-Math.sin(e*2.1)*.07,h=-.5-.2*d,l=-.25,S=.3,m-=.2*d}else if(i==="guard")l=dn(-.15),h=dn(-.25),c-=1,f=-.2,u=.2;else if(i==="hit"){let d=Math.min(1,(t.hit||.2)*5);o=-.45*d,l=dn(-.6)*d,h=dn(-2.5)*d,m-=.3*d,f=-.1,u=.1}else i==="pickup"&&((t.f||0)<2?(c-=6,o=.35,l=dn(1.2),h=dn(1.9),f=-.5,u=.4):(l=dn(-1.45),h=dn(xl)));if(t.moving&&(i==="attack"||i==="charge"||i==="guard"||i==="cast")){let d=Math.cos(r),_=Math.sin(r);f=d*.6,u=-d*.6,w=Math.max(0,_)*2,v=Math.max(0,-_)*2,c+=Math.abs(_)}if(g){let d=Math.sin(e*47)*g;o+=d,l+=d,h-=d}if(t.dash>=0){let d=ep(t.dash);o=d.tilt,x+=d.lift,f=u=-1.5*d.tuck,w=v=3*d.tuck,h=l=-1.9*d.tuck,m+=.5*d.tuck,p=1-.1*d.tuck}if(t.dead&&(o=-xl,x=7,l=dn(.4),h=dn(2.7),f=-.2,u=.2),t.getup>0&&t.getup<1){let d=t.getup;o=-xl*(1-d)*(1-d),x=7+17*d}if(t.offArt&&t.weapon!=="shield"&&!t.dead&&t.atk&&(h=l),Es(t,n,e,12)!==void 0&&n.wading&&!t.dead&&!(t.dash>=0)){let d=Math.sin(e*2.1+(n.phase||0)*3),_=i==="attack"||i==="charge"||i==="beam"||i==="cast"||i==="guard";f*=.55,u*=.55,w*=.4,v*=.4,c+=d*.9-(t.moving?.6:0),b+=d*.02,t.moving&&(o+=.09),_||(S=Math.max(S,.42),h=h*.5-.5,l=l*.5-.42)}n.inner.position.z=c,n.inner.rotation.set(b,0,y),n.body.position.z=x,n.body.rotation.y=o,n.body.scale.set(1+(1-p)*.6,1+(1-p)*.6,p),n.legZ===void 0&&(n.legZ=n.legL.position.z),n.legL.position.z=n.legZ+w,n.legR.position.z=n.legZ+v,n.legL.rotation.y=f,n.legR.rotation.y=u,n.armL.rotation.set(S,h,0),n.armR.rotation.set(-S,l,0),n.armR.position.x=M,n.head.rotation.set(0,m,-y),t.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.root.position.z=(t.z||0)+Es(t,n,e,12)+Ml(t)-(t.rise!==void 0&&t.rise<1?(1-t.rise)*60:0),n.root.visible=!0,bl(n,t.ghost||(t.blink?.5:1)*(t.stealth?.3:1))}var an={w:9,z:.55,ka:1/2600,lean:.24,tilt:.12,land:2.4,qw:16,qz:.35,breath:.012,look:.42,lookAfter:1.6,lookW:5},H0=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},gl=(n,t,e,i,s,r,a)=>{n[e]+=(s*s*(i-n[t])-2*r*s*n[e])*a,n[t]+=n[e]*a};function V0(n,t,e){let i=n.life;i||(i=n.life={x:t.x,y:t.y,t:e,vx:0,vy:0,ax:0,ay:0,f:0,fv:0,s:0,sv:0,q:0,qv:0,idle:0,look:0,lv:0,lg:0,lt:0,n:0,air:!1,puff:0});let s=Math.min(.1,Math.max(0,e-i.t));i.t=e;let r=t.x-i.x,a=t.y-i.y;if(i.x=t.x,i.y=t.y,r*r+a*a>4e4||t.still||an.off){if(i.vx=i.vy=i.ax=i.ay=i.f=i.fv=i.s=i.sv=i.q=i.qv=i.look=i.lv=0,n.swF=n.swS=0,t.still||an.off){n.body.rotation.x=0;return}r=a=0}if(s>0){let h=1-Math.exp(-s*12),f=i.vx+(r/s-i.vx)*h,u=i.vy+(a/s-i.vy)*h,m=1-Math.exp(-s*10);i.ax+=((f-i.vx)/s-i.ax)*m,i.ay+=((u-i.vy)/s-i.ay)*m,i.vx=f,i.vy=u;let x=Math.cos(t.face||0),M=Math.sin(t.face||0),g=i.ax*x+i.ay*M,y=-i.ax*M+i.ay*x,b=(S,p,d)=>S<p?p:S>d?d:S;gl(i,"f","fv",b(g*an.ka,-.7,1),an.w,an.z,s),gl(i,"s","sv",b(y*an.ka,-1,1),an.w,an.z,s);let w=t.jump>=0||t.dash>=0;i.air&&!w&&!t.dead&&(i.qv-=an.land),i.air=w,gl(i,"q","qv",0,an.qw,an.qz,s),i.puff=Math.max(0,Math.min(1,i.puff+(t.moving&&(t.sprint||t.anim==="run")?s/3:-s/5)));let v=(t.anim==="idle"||!t.anim&&!t.moving)&&!t.act&&!t.atk&&!t.hit;if(i.idle=v?i.idle+s:0,i.idle>an.lookAfter){if(i.lt-=s,i.lt<=0){i.n++;let S=H0(i.n+(n.phase||0)*7);i.lg=S<.3?0:(H0(i.n*3.1+1)-.5)*2*an.look,i.lt=2+S*2}}else i.lg=0,i.lt=0;gl(i,"look","lv",i.lg,an.lookW,.85,s)}n.swF=i.f,n.swS=i.s;let o=n.body;if(o.rotation.x=0,t.dead||t.dash>=0||t.seated||t.getup>0&&t.getup<1)return;o.rotation.y+=an.tilt*i.f,o.rotation.x=-an.lean*i.s;let c=Math.max(-.2,Math.min(.12,i.q)),l=an.breath*(1+1.5*i.puff)*Math.sin(e*(1.9+1.6*i.puff)+(n.phase||0));o.scale.set(o.scale.x*(1-c*.5+l),o.scale.y*(1-c*.5+l),o.scale.z*(1+c+l*.5)),n.head&&(n.head.rotation.z+=i.look)}var np=1.55,C_=new Ot(1,1,1),W0=new zs(1,1);function I_(n,t,e){if(n.house){M_(n,t,e);return}if(n.gwolf){g_(n,t,e);return}if(n.boss){bl(n,U0(n,t,e,Es(t,n,e)));return}if(n.lootWpn){n.root.visible=!0,n.root.position.set(t.x,t.y,(t.z||0)+Math.sin(e*3+t.x)*2),n.root.rotation.z=e*1.6,n.root.scale.setScalar(t.size||1.6);return}if(n.prop){__(n,t,e);return}if(n.form){n.root.visible=!t.blink,n.root.position.set(t.x,t.y,(t.z||0)+Es(t,n,e)+Ml(t)),n.root.rotation.z=t.face,n.root.scale.setScalar(t.size||1);let a=t.art&&c_(n,t.art);n.frames.forEach(c=>{c.visible=c===a});let o=t.hit>0?Math.min(.9,t.hit*4):0;n.vmats.forEach(c=>{c.userData.flash.value=o});return}if(n.root.visible=!0,n.root.position.set(t.x,t.y,(t.z||0)+Es(t,n,e,t.anim&&n.armR?12:6)+Ml(t)-(t.rise!==void 0&&t.rise<1?(1-t.rise)*60:0)),t.weapon!==void 0&&n.armR){let a=n.own&&(!t.weapon||n.own.includes(t.weapon));n.mine=a,n.own&&n.grips.forEach(o=>{o.G.visible=a&&!(o.G===n.offOwn&&!t.offArt)}),vl(n,a?null:t.weapon,a?void 0:t.wc,a?void 0:t.wart)}if(n.armL&&r_(n,n.mine&&n.ownOff?null:t.offArt||null),t.shade&&E_(n),!n.grips&&(t.foe||n.foe)&&(n.foe!==!!t.foe||n.foeW!==n.wpnG)&&(n.foe=!!t.foe,n.foeW=n.wpnG,Xa(n,n.foe)),n.root.rotation.z=t.face,n.root.scale.setScalar(t.size||np),bl(n,t.ghost||(t.blink?.5:1)*(t.stealth?.3:1)),t.anim&&n.armR){R_(n,t,e),V0(n,t,e),n.tick&&n.tick(t,e),X0(n,t,e);return}let i=e*(t.sprint||n.lean?16:11)+(n.phase||0),s=t.moving?Math.sin(i):0;n.inner.position.z=-24+(t.moving?Math.abs(Math.sin(i))*1.6:Math.sin(e*2.4*Math.PI+(n.phase||0))*.5),n.legL.rotation.y=s*.7,n.legR.rotation.y=-s*.7,n.armL.rotation.set(0,-s*.6,0),n.armR.rotation.set(0,s*.6,0),n.head.rotation.set(0,n.headTilt||0,0);let r=(t.sprint&&t.moving?.16:0)+(n.lean||0);if(n.armR.position.x=0,n.armL.position.x=0,t.atk)if(n.lean){let a=Math.sin(e*18);n.armR.rotation.set(0,-1.2-a*.6,0),n.armL.rotation.set(0,-1.2+a*.6,0),r+=.1}else{let a=Math.max(0,Math.min(1,t.q===void 0?.5:t.q)),o=1-(1-a)*(1-a),c=Math.sin(a*Math.PI),l=t.mk||"swing";if(l==="shoot"||l==="bow")n.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-a*3),0),n.armL.rotation.set(0,l==="bow"?-1.45:-.6,0),r-=.06*Math.max(0,1-a*3);else if(l==="thrust"||l==="punch")n.armR.rotation.set(0,-Math.PI/2,0),n.armR.position.x=c*7,n.armL.rotation.set(0,l==="punch"?.5-c*.6:-.4,0),r+=.14*c;else if(l==="cast")n.armR.rotation.set(0,-Math.PI/2-.45*c,0),n.armL.rotation.set(0,-Math.PI/2-.45*c,0),n.armR.position.x=n.armL.position.x=c*3;else if(l==="bash")n.armL.rotation.set(0,-Math.PI/2,0),n.armL.position.x=c*7,n.armR.rotation.set(0,.4,0),r+=.12*c;else{let h=-2.8+3.7*o;n.armR.rotation.set(0,h,0),n.armL.rotation.set(0,l==="heavy"?h:-.5,0),r+=(l==="heavy"?.24:.16)*c}}if(t.guard&&(n.armL.rotation.set(0,-1.3,0),n.armR.rotation.set(0,-1.3,0)),t.hit>0){let a=Math.min(1,t.hit*5);r=-.45*a,n.armL.rotation.set(.9*a,-.6*a,0),n.armR.rotation.set(-.9*a,-.6*a,0),n.head.rotation.y=(n.headTilt||0)-.3*a}if(n.body.position.z=24,t.dash>=0){let a=ep(t.dash);r=a.tilt,n.body.position.z+=a.lift}t.dead&&(r=-Math.PI/2,n.body.position.z=7),n.body.rotation.y=r,t.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.armR&&(n.body.scale.set(1,1,1),V0(n,t,e)),n.tick&&n.tick(t,e),X0(n,t,e)}function X0(n,t,e){if(t.dome){n.dome||(n.dome=new se(W0,new Xe({color:t.dome.col,transparent:!0,opacity:.2,depthWrite:!1,side:2})),n.dome.add(new se(W0,new Xe({color:t.dome.col,wireframe:!0,transparent:!0,opacity:.55,depthWrite:!1}))),n.root.add(n.dome)),n.dome.visible=!0,n.dome.material.color.setHex(t.dome.col),n.dome.children[0].material.color.setHex(t.dome.col);let s=t.dome.r/(t.size||1);n.dome.scale.set(s,s,s*.75),n.dome.material.opacity=.1+.05*Math.sin(e*4),n.dome.children[0].material.opacity=.45+.2*Math.sin(e*4)}else n.dome&&(n.dome.visible=!1);let i=t.hit>0?Math.min(.9,t.hit*4):0;i!==n.flash&&(n.flash=i,n.mats.forEach(s=>{let r=s.userData.base;r?s.emissive.copy(r).lerp(C_,i):s.emissive.setRGB(i,i,i)}),(n.vmats||[]).forEach(s=>{s.userData.flash.value=i}),n.wpnMat&&(n.wpnMat.userData.flash.value=i))}var xf=3e3;function If(n){let t=a=>{let o=a?new Xe({color:16777215}):new Ie({color:16777215}),c=new Rn(Cf,o,xf),l=new Ot(1,1,1);for(let h=0;h<xf;h++)c.setColorAt(h,l);return c.count=0,c.frustumCulled=!1,c.castShadow=!1,n.add(c),c},e=t(!1),i=t(!0),s=new Ce,r=new Ot;return{update(a){let o=0,c=0;for(let l=0;l+5<a.length;l+=6){let h=a[l+5],f=h?i:e,u=h?c:o;if(u>=xf)continue;let m=a[l+3];s.position.set(a[l],a[l+1],a[l+2]+m/2),s.scale.setScalar(m),s.updateMatrix(),f.setMatrixAt(u,s.matrix),r.setHex(a[l+4]),f.setColorAt(u,r),h?c++:o++}e.count=o,i.count=c;for(let l of[e,i])l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0)},dispose(){for(let a of[e,i])n.remove(a),a.material.dispose(),a.dispose()}}}var ip=17*Math.PI/180,q0=Math.sin(ip),yf=Math.cos(ip),Yr=15,yl=-78,Zr=92,$a=96;function L_(n,t,e,i,s=2e3){let r=2*i/t,a=2*i/e;return[r,0,0,0,0,-a*q0,a*yf,-a*yf*n,0,-yf/s,-q0/s,0,0,0,0,1]}var P_=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Y0(n,t){let e=Li(1,1,1),i=t?new Xe({color:16777215}):new Ie({color:16777215}),s=n.length/7,r=new Rn(e,i,Math.max(1,s)),a=new Ce,o=new Ot;for(let c=0;c<s;c++){let l=c*7;a.position.set(n[l],n[l+1],n[l+2]),a.scale.set(n[l+3],n[l+4],n[l+5]),a.updateMatrix(),r.setMatrixAt(c,a.matrix),o.setHex(n[l+6]),r.setColorAt(c,o)}return r.count=s,r.castShadow=!t,r.receiveShadow=!t,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.userData.dispose=()=>{e.dispose(),i.dispose(),r.dispose()},r}function D_(){let n=[],t=[],e=(c,l,h,f,u,m,x,M)=>(M?t:n).push(c,l,h,f,u,m,x),i=(c,l)=>c[Math.floor(P_(l)*c.length)],s=yl;e(0,10,-5,420,300,2,1840400);let r=[7232070,6640193,7823948,6179900,6968900];for(let c=s;c<150;c+=22)for(let l=-210;l<210;l+=22){let h=((c-s)/22&1)*11;e(l+h+11,c+11,-2,20.6,20.6,4,i(r,l*7+c*13))}for(let c=34;c<160;c+=8)e(0,c,.6,30,8,1.2,8003106),e(-16,c,.7,3,8,1.4,13146682),e(16,c,.7,3,8,1.4,13146682);let a=[8024164,7366491,8747628,6840404,7760732,8286818];for(let c=0;c<20;c++){let l=c*10+5,h=(c&1)*13;for(let f=-208;f<=208;f+=26)e(f+h,s-7,l,25,14,9.4,i(a,c*31+f))}for(let c=-208;c<=208;c+=26)e(c,s+3,4,26,6,8,4077618);for(let c of[-Zr,Zr]){e(c,s+8,4,28,22,8,4866875);for(let l=0;l<17;l++)e(c,s+8,13+l*10,20,16,9.4,i([9668728,9010798,10260608],c+l*17));e(c,s+8,184,28,22,8,4866875)}for(let c of[-Zr,Zr])e(c,s+19,$a-12,4,6,4,2760728),e(c,s+22,$a-6,5,5,14,6965802),e(c,s+22,$a+2,7,7,3,3811866);e(-150,s+30,12,22,22,24,8016948),e(-150,s+30,6,23,23,2,3816e3),e(-150,s+30,19,23,23,2,3816e3),e(150,s+30,11,24,22,22,9071168),e(150,s+30,22.5,25,23,2,5914660);let o=(c,l,h,f,u)=>{for(let m=-c;m<=c;m+=u)for(let x=-c;x<=c;x+=u)Math.hypot(x,m)<=c&&e(x,m,l+h/2,u,u,h,i(f,x*3+m*5))};o(48,0,7,[5129790,5655876,4603704],6),o(40,7,6,[9076850,9734780,8287334],6);for(let c=0;c<40;c++){let l=c*Math.PI*2/40;e(Math.cos(l)*38,Math.sin(l)*38,Yr-.6,5,5,1.4,c%2?15253600:13146682)}return o(26,Yr-1.4,1.6,[7103062,7629148],6),{lit:Y0(n,!1),glow:t.length?Y0(t,!0):null}}function N_(){le.enabled=!1;let n=document.createElement("canvas");n.width=n.height=8;let t=new zr({canvas:n,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,stencil:!1,powerPreference:"low-power"});t.outputColorSpace=Vi,t.setPixelRatio(1),t.shadowMap.enabled=!0,t.shadowMap.type=Sa;let e=new Wi,i=new Zi;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=new ks(16771276,4864040,Math.PI*.6);s.position.set(0,0,1),e.add(s);let r=new Hs(16773336,Math.PI*.62),a=new Ce;e.add(a),r.target=a,r.position.set(-90,220,300),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.002,r.shadow.normalBias=.6,Object.assign(r.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900}),e.add(r);let o=[-Zr,Zr].map(p=>{let d=new Bs(16751176,0,260,1.2);return d.position.set(p,yl+40,$a+10),e.add(d),d}),c=D_();e.add(c.lit),c.glow&&e.add(c.glow);let l=new Ie({color:8006186}),h=new Ie({color:3806228}),f=new Ie({color:14727248}),u=new Ie({color:5913122}),m=[],x=(p,d,_,A,E,T,C)=>{let D=Li(p,d,_);m.push(D);let R=new se(D,A);return R.position.set(E,T,C),R.castShadow=!0,R.receiveShadow=!0,e.add(R),R},M=yl+2,g=72;for(let p of[-50,50])x(42,3,3,u,p,M,g+48),x(4,4,4,f,p-22,M,g+48),x(4,4,4,f,p+22,M,g+48),x(32,2,76,h,p,M-1,g+8),x(27,2.4,70,l,p,M-1.4,g+10),x(11,2.4,10,l,p-8,M-1.4,g-30),x(11,2.4,10,l,p+8,M-1.4,g-30),x(9,2,9,f,p,M-3,g+20),x(3.6,2,18,f,p,M-3.2,g+20),x(18,2,3.6,f,p,M-3.2,g+20);let y=new Yt;e.add(y);let b=Lf(y),w=If(e),v=new Ot,S=-1;return{canvas:n,render(p,d){let _=Math.max(16,d.W|0),A=Math.max(16,d.H|0),E=d.t||0;(n.width!==_||n.height!==A)&&t.setSize(_,A,!1);let T=Math.min(A/(_>A*1.1?150:132),_/(_>420?170:150));i.projectionMatrix.fromArray(L_(62,_,A,T)).transpose(),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),d.banner!==void 0&&d.banner!==S&&(S=d.banner,l.color.setHex(S),h.color.copy(v.setHex(S).multiplyScalar(.45)));let C=Array.isArray(p)?p:p?[p]:[];b.update(C.map(N=>Object.assign({},N,{x:N.x||0,y:N.y||0,z:Yr+(N.z||0)})),E);let D=[];o.forEach((N,O)=>{let z=.8+.2*Math.sin(E*11+O*2.1)*Math.sin(E*7.3+O);N.intensity=Math.PI*2.2*z;let G=N.position.x;for(let U=0;U<7;U++){let k=(E*1.6+U/7+O*.37)%1;D.push(G+Math.sin(U*2.3+E*5)*2.5*(1-k),yl+22,$a+4+k*16,4.5*(1-k)+1,k<.35?16773280:k<.7?16752704:13647904,1)}});for(let N=0;N<14;N++){let O=(E*.12+N/14)%1,z=Math.sin(N*12.9898)*110,G=-30+Math.cos(N*4.1)*40;D.push(z+Math.sin(E+N)*6,G,10+O*170,1.6*(1-O)+.4,N%3?16756832:16769184,1)}let R=d.fx;if(R&&R.k>0){let N=R.col||16765040,O=Math.min(1,R.k);for(let z=0;z<32;z++){let G=z*Math.PI*2/32+E*(1.5+2*O),U=44+(R.burst||0)*40;D.push(Math.cos(G)*U,Math.sin(G)*U,Yr+2+Math.max(0,Math.sin(G*3+E*7))*10*O,(2+2*O)*(1-.6*(R.burst||0)),z%3?N:16777215,1)}for(let z=0;z<16;z++){let G=(E*1.4+z/16)%1,U=z*2.4+E*2;D.push(Math.cos(U)*(20+G*14),Math.sin(U)*(20+G*14),Yr+G*110*O,3*(1-G)+.6,z%2?N:16777215,1)}if(R.core&&C[0]){let z=C[0].face||0,G=Math.cos(z)*22,U=Math.sin(z)*22,k=Yr+38,Y=3+9*R.core.k+Math.sin(E*18)*1.2,j=R.core.col;D.push(G,U,k-Y*.3,Y*.6,16777215,1),D.push(G,U,k-Y*.5,Y,j,1);for(let et=0;et<8;et++){let W=(E*3+et/8)%1,st=et*2.1+E,pt=34*(1-W)+5;D.push(G+Math.cos(st)*pt,U+Math.sin(st)*pt,k+(1-W)*8*Math.sin(et),1.4+W,j,1)}}}return w.update(D),t.setRenderTarget(null),t.setClearColor(1182728,1),t.clear(),t.render(e,i),n},dispose(){b.dispose(),w.dispose(),c.lit.userData.dispose(),c.glow&&c.glow.userData.dispose(),m.forEach(p=>p.dispose()),[l,h,f,u].forEach(p=>p.dispose()),t.dispose()}}}function Lf(n){let t=new Map,e=new Map,i=new Map,s=0,r=0,a=o=>{let c=o.kind==="wpn"?x_(o.wart):o.kind==="house"?b_():o.kind==="prop"?y_(o.prop,o.cols):o.kind==="form"?o_():o.kind==="wolf"?l_():o.kind==="gwolf"?m_():o.kind==="boss"?N0(o.art):o.kind==="rig"||o.kind==="det"&&uf.Detective&&o.spec?J0(o.spec||{},o.name||"Detective",o.art):a_(o.art);if(c.phase=s++*1.7,n.add(c.root),o.kind!=="wpn"&&o.kind!=="house"&&o.kind!=="prop"){c.chr=!0,c.xrs=[];let l=[];c.root.traverse(h=>{h.isMesh&&!h.isInstancedMesh&&!h.userData.nomark&&!h.userData.xr&&l.push(h)});for(let h of l){h.renderOrder=10;let f=new se(h.geometry,jy);f.renderOrder=5,f.userData.xr=1,f.visible=!1,f.frustumCulled=h.frustumCulled,h.add(f),c.xrs.push(f)}}return c};return{update(o,c){r++;let l=new Map;for(let h of o)if(h.uid){let f=e.get(h.uid);f&&f.key===(h.key||h.kind||"det")&&f.used!==r&&(f.used=r,l.set(h,f))}for(let h of o){let f=h.key||h.kind||"det",u=t.get(f)||(t.set(f,[]),t.get(f)),m=l.get(h);m||(m=u.find(x=>x.used!==r),m||(m=a(h),m.key=f,u.push(m),m.head&&h.kind==="rig"&&!i.has(f)&&(m.root.updateMatrixWorld(!0),i.set(f,new Zn().setFromObject(m.head).max.z)),m.boss&&!i.has(f)&&i.set(f,m.top)),m.used=r,m.uid!==h.uid&&(e.delete(m.uid),m.uid=h.uid,m.lt=void 0,h.uid&&e.set(h.uid,m))),m.root.visible=!0,I_(m,h,c)}t.forEach(h=>{for(let f of h)f.used!==r&&(f.root.visible=!1)})},xray(o){let c=0;return t.forEach(l=>{for(let h of l){if(!h.chr)continue;let f=o&&h.used===r&&!!h.uid&&String(h.uid)[0]==="p";if(f&&c++,h.xron!==f){h.xron=f;for(let u of h.xrs)u.visible=f}}}),c},top:o=>i.get(o),dispose(){t.forEach(o=>o.forEach(c=>{n.remove(c.root),c.dispose()}))}}}var Ni=Math.PI/180,ss={calm:{th:40*Ni,dm:1,w:4},open:{th:46*Ni,dm:1.1,w:4},forest:{th:34*Ni,dm:.85,w:4},haven:{th:40*Ni,dm:.95,w:4},fight:{th:44*Ni,dm:1,w:4.5},boss:{th:52*Ni,dm:1.1,w:3.2},talk:{th:28*Ni,dm:.65,w:8},fly:{th:70*Ni,dm:2,w:4}},Uf=2.5,sp={th:4*Ni,dm:1.08},Sl=(n,t,e)=>n+(t-n)*e,Pf=(n,t,e)=>n<t?t:n>e?e:n;function U_(n){if(n.calm)return Object.assign({zone:"calm"},ss.calm);let t;if(n.talk)t=Object.assign({zone:"talk"},ss.talk);else if(n.boss)t=Object.assign({zone:"boss"},ss.boss),t.dm=Pf(n.boss.d/320,1.1,1.45);else if(n.foes&&n.foes.n>=3)t=Object.assign({zone:"fight"},ss.fight),t.dm=Pf(n.foes.d/280,1,1.25);else if(n.haven)t=Object.assign({zone:"haven"},ss.haven);else{let e=Pf(((n.dense||0)-.15)/.3,0,1),i=ss.open,s=ss.forest;t={zone:e>.5?"forest":"open",th:Sl(i.th,s.th,e),dm:Sl(i.dm,s.dm,e),w:4}}if(n.jump&&(t.th+=sp.th,t.dm*=sp.dm),n.fly>=0&&n.fly<Uf){let e=1-Math.pow(1-n.fly/Uf,3),i=ss.fly;t={zone:"fly",th:Sl(i.th,t.th,e),dm:Sl(i.dm,t.dm,e),w:30}}return t}function F_(n,t,e,i,s,r,a=0){let o=n[t]-(i-a*r),c=n[e]-a,l=Math.exp(-s*r),h=c+s*o;n[t]=i+(o+h*r)*l,n[e]=a+(c-s*h*r)*l}var Df=(n,t)=>(Math.sin(n*t)+Math.sin(n*t*1.71+1.3)*.6+Math.sin(n*t*2.93+4.1)*.3)/1.9,Nf={move:9,roll:1.5*Ni};function O_(n,t,e){if(e||!(n>0))return{x:0,y:0,roll:0};let i=Math.min(1,n)**2;return{x:Nf.move*i*Df(t,31),y:Nf.move*i*Df(t+7,29),roll:Nf.roll*i*Df(t+3,23)}}var Qr=(n,t,e)=>{let i=Math.imul(n*73856093^t*19349663^e*83492791,1540483477);return i^=i>>>13,i=Math.imul(i,668265261),((i^i>>>15)>>>0)/4294967296},Rs={max:6,cell:170,band:[10,300],top:[.04,.12],odds:.62};function Ff(n,t=1,e=Rs.max){if(!n||!n.persp)return[];let i=wl(n,n.W/2,n.H+120,0),s=jr(n,i.x,i.y,0),r=s.k||n.s,a=n.W/r*.75+300,o=Rs.cell,c=[],l=Math.floor((i.x-a)/o),h=Math.ceil((i.x+a)/o),f=Math.floor((i.y-a)/o),u=Math.ceil((i.y+a)/o);for(let m=l;m<=h;m++)for(let x=f;x<=u;x++){if(Qr(m,x,t)>Rs.odds)continue;let g=(m+.2+.6*Qr(x,m,t+1))*o,y=(x+.2+.6*Qr(m+7,x,t+2))*o,b=jr(n,g,y,0);if(b.y<n.H+Rs.band[0]||b.y>n.H+Rs.band[1]||b.x<-60||b.x>n.W+60||b.w<60)continue;let w=n.H*(1-(Rs.top[0]+(Rs.top[1]-Rs.top[0])*Qr(m,x+3,t))),v=jr(n,g,y,100),S=(b.y-v.y)/100;S<=0||c.push({x:g,y,h:Math.min(900,(b.y-w)/S),r:Qr(m+3,x+5,t),sx:b.x})}for(c.sort((m,x)=>m.sx-x.sx);c.length>e;)c.splice(Math.floor(Qr(c.length,3,t)*c.length),1);return c}function z_(n){let t=new Array(za.length).fill(1),e=i=>{t[Kc(jc(i))]=1.15};return[...n.canopy,...n.shrub,...n.grass,...n.flower,n.trunk,n.gnd,n.glow,n.water.deep,n.water.shallow].forEach(e),t}var Jr=4e3,rp=1;function k_(n,t,e,i,s=rp,r=Jr){return[2/e,0,0,-2*n/e,0,-2/i,2*s/i,2*t/i,0,-1/r,-.01/r,t/r,0,0,0,1]}function IM(n,t,e,i,s,r,a,o){return{x:r/2+(n-i)*o,y:a/2+(t-e*rp-s)*o}}function LM(n){le.enabled=!1;let t=new zr({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});t.outputColorSpace=Vi,t.setPixelRatio(1),t.shadowMap.enabled=!0,t.shadowMap.type=Sa;let e=new Wi,i=new Zi;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=Bd(t),r=Hd(e),a=Vd(e),o=s0(e),c=a0(e,o),l=null,h=document.createElement("canvas");h.width=h.height=4;let f=new jn(h);f.minFilter=f.magFilter=Ae,f.colorSpace=fn,f.flipY=!1,f.generateMipmaps=!1;let u=new $n(1,1);{let I=u.index.array;for(let V=0;V<I.length;V+=3){let J=I[V+1];I[V+1]=I[V+2],I[V+2]=J}}let m=new Xe({map:f,transparent:!0,depthWrite:!1,blending:Qn,blendEquation:gn,blendSrc:Bn,blendDst:di,blendSrcAlpha:Jn,blendDstAlpha:Dn}),x=[0,0],M=new se(u,m);M.frustumCulled=!1,M.renderOrder=1,e.add(M);let g=null,y=null,b=Gr[0],w=null,v=null,S=!1,p=!1,d=new Yt;e.add(d);let _=Lf(d),A=If(d),E=new Map,T=new Map,C=new Yt;e.add(C);let D=new Kn(1,1,1),R=new Ie({color:1714712,side:2}),N=new Ie({color:2241566,side:2}),O=new Ie({color:2768932,side:2}),z=new Ie({color:3824170,side:2}),G=new Ie({color:4876850,side:2}),U=new Ie({color:1840656,side:2}),k=[];for(let I=0;I<6;I++){let V=new Yt,J=new Yt,Z=new Yt,$=(rt,xt,mt,dt,at,At,B,kt)=>{let vt=new se(D,rt);vt.position.set(xt,mt,dt),vt.scale.set(at,At,B),vt.frustumCulled=!1,kt.add(vt)},lt=new se(D,U),gt=new Yt;lt.frustumCulled=!1,lt.scale.set(.1,.1,1),J.add(lt,gt);for(let rt=0;rt<26;rt++){let xt=rt*2.39+I,mt=.44*Math.sqrt((rt+.5)/26),dt=(rt*7+I*3)%5/5;$([R,N,O][(rt+I)%3],Math.cos(xt)*mt,Math.sin(xt)*mt,.12*(1-mt/.44)-.06+.08*dt,.1+.07*dt,.1+.07*((rt*3+I)%4)/4,.07+.04*((rt+I)%3)/2,gt)}for(let rt=0;rt<14;rt++){let xt=rt*2.4+I,mt=.1+.4*((rt*37+I*11)%10)/10,dt=.45+.55*((rt*13+I)%7)/7,at=new se(D,rt%3?z:G);at.position.set(Math.cos(xt)*mt,Math.sin(xt)*mt,dt/2),at.scale.set(.035,.035,dt),at.rotation.set(Math.sin(xt)*.3,Math.cos(xt)*.3,0),at.frustumCulled=!1,Z.add(at)}V.add(J,Z),V.visible=!1,C.add(V),k.push({g:V,br:J,gr:Z,trunk:lt,crown:gt})}for(let I of[R,N,O,z,G])js(I);let Y=I=>{let V=(Z,$)=>st.set(Z).multiplyScalar($).getHex(),J=I.canopy||["#2a4a2a"];R.color.setHex(V(J[0],.62)),N.color.setHex(V(J[1]||J[0],.72)),O.color.setHex(V(J[2]||J[0],.8)),U.color.setHex(V(I.trunk||"#3a2a1a",.7)),z.color.setHex(V(I.grass&&I.grass[0]||"#4a7a3a",.7)),G.color.setHex(V(I.grass&&I.grass[1]||"#5a8a42",.8))},j=()=>{v&&(!!v.userData.light!==p||v.userData.pixel===S)&&(e.remove(v),v.userData.dispose(),v=null),!v&&w&&(v=t0(w,b,p,!S),g=null,e.add(v)),d.visible=S},et=new ue,W=new Ot,st=new Ot,pt=new Ot,wt=(I,V,J)=>"#"+st.set(I).lerp(pt.set(V),J).getHexString(),bt=Math.PI/180,zt=new Set(["oak","pine","maple","willow","cypress","dead"]);function ie(I,V,J){let Z=!!I,$=V.cut||{},lt=V.wx||{},gt=V.night||0,rt=V.hour===void 0?12:V.hour,xt=lt.rain||0,mt=lt.snow||0,dt=lt.gloom||0,at=!!p;I&&J.cam.value.set(I.persp?1:0,is,I.far||4e3,I.Dw||0),J.depthR.value=Jr;let At=Z&&!$.fog?Math.min(.72,.16+.28*xt+.2*mt+.14*dt+.03*gt+(V.stage===8?.24:0)):0;At&&(st.set(b.sky).lerp(pt.set("#8e99a8"),Math.min(1,xt+dt*.6)).lerp(pt.set("#e8eef6"),mt*.5).lerp(pt.set("#33405a"),gt*.6),J.fogCol.value.set(st.r,st.g,st.b)),J.fog.value.set(At,260,1400,0),J.dof.value.set(Z&&!at&&!$.dof?1:0,180,320,3*(V.rw||V.W)/V.W);let B=rt>=7&&rt<17.5&&gt<.2,kt=Z&&!at&&!$.shafts&&B&&zt.has(b.tree)?.075*(1-Math.min(1,dt+xt*.8)):0;if(kt>0&&V.sun&&I){let Dt=V.sun.dir,Gt=Math.hypot(Dt[0],Dt[1])||1,F=-Dt[0]/Gt,L=-Dt[1]/Gt,K=F*I.R[0]+L*I.R[1],_t=F*I.U[0]+L*I.U[1],ut=Math.hypot(K,_t)||1;J.shaft.value.set(kt,K/ut,_t/ut,V.time||0)}else J.shaft.value.x=0;st.set(b.sun),J.shaftCol.value.set(st.r,st.g*.96,st.b*.84);let vt=Math.max(0,1-Math.abs(rt-18.2)/1.3),Xt=Math.max(0,1-Math.abs(rt-6)/1.1),yt=[1,1,1],fe=(Dt,Gt,F,L)=>{yt[0]*=1+(Dt-1)*L,yt[1]*=1+(Gt-1)*L,yt[2]*=1+(F-1)*L};if(Z&&(fe(.95,.99,1.06,Math.min(1,xt+dt*.5)),fe(.99,1.01,1.05,mt*.6),fe(1.07,.98,.89,vt),fe(1.04,.98,.95,Xt),fe(.96,.99,1.05,gt)),J.grade2.value.set(yt[0],yt[1],yt[2]),J.lift2.value.set(0,0,Z?.006*gt:0),J.bloom.value=Z&&!at&&!$.dof?.6:0,J.ray.value=!!V.ray&&!at,V.ray&&!at&&V.sun){let Dt=I?I.R:Sn,Gt=I?I.U:ze,F=V.sun.dir,L=F[0]*Dt[0]+F[1]*Dt[1]+F[2]*(Dt[2]||0),K=F[0]*Gt[0]+F[1]*Gt[1]+F[2]*(Gt[2]||0),_t=Math.hypot(L,K)||1;J.raySun.value.set(L/_t,K/_t,Math.max(0,1-gt))}}return{underCanvas:h,underCtx:h.getContext("2d"),overCanvas:s.overCanvas,overCtx:s.overCtx,post:s,vegKinds:Qh,setStage(I){for(let J of[y,v])J&&(e.remove(J),J.userData.dispose());v=null,w=I,b=I.story?Gr[[0,2,5][I.ci||0]||0]:nf(I.stage),W.set(I.edge),y=e0(I,b,1.2),y?e.add(y):y=null,o.setWeather(b.weather);let V=s.uniforms;return V.grade.value.set(...b.grade),V.lift.value.set(...b.lift),V.sat.value=b.sat,V.ink.value.set(...st.set(b.ink).toArray()),s.setLut(z_(b)),Y(b),j(),b},theme:()=>b,setVoxel(I,V){return S=!!I,V!==void 0&&(p=!!V),j(),S},voxInfo:()=>({on:S,light:p,blocks:v?v.userData.blocks:0,...v?v.userData.info():{}}),voxTop:I=>_.top(I),debug:()=>({scene:e,vox:v,light:r,heroRoot:d,renderer:t}),frame(I){let V=Math.round(I.W*I.dpr),J=Math.round(I.H*I.dpr);(n.width!==V||n.height!==J)&&t.setSize(V,J,!1);let Z=!!(I.iso&&S&&v);s.size(Z?I.rw:I.iw,Z?I.rh:I.ih),(h.width!==I.iw||h.height!==I.ih)&&(h.width=I.iw,h.height=I.ih),(h.width!==x[0]||h.height!==x[1])&&(x[0]=h.width,x[1]=h.height,f.dispose());let $=Z?I.cam:null;et.set(...$?wf($,Jr):Z?Z0(I.cx,I.cy,I.W,I.H,I.s,Jr):k_(I.cx,I.cy,I.vw,I.vh)),i.projectionMatrix.copy(et),i.projectionMatrixInverse.copy(et).invert();let lt=l===null?0:Math.min(.1,Math.max(0,(I.time||0)-l));l=I.time||0;let gt=c.update(lt,I);o.update(lt,I);let rt=(v&&v.userData.glows||[]).filter(dt=>Math.abs(dt.x-I.cx)<I.vw*.7&&Math.abs(dt.y-I.cy)<I.vh*.7).map(dt=>({x:dt.x,y:dt.y,z:dt.z,col:dt.col,r:120,i:.25+.5*(I.night||0)}));r.update({cx:I.cx,cy:I.cy,vw:I.vw,vh:I.vh,sun:{dir:I.sun.dir,col:wt(I.sun.col,b.sun,.35),i:I.sun.i},amb:{sky:wt(I.amb.sky,b.sky,.25),ground:wt(I.amb.ground,b.gnd,.5),i:I.amb.i},lights:I.lights.concat(rt,gt)});{let dt=Z&&I.push||[],at=ke.push.value;for(let At=0;At<8;At++){let B=dt[At];B?at[At].set(B[0],B[1],B[2],B[3]):at[At].w=0}}let xt=I.wx||{};ke.time.value=I.time||0,ke.snow.value=xt.snow||0,ke.wet.value=xt.wet||0,ke.rain.value=xt.rain||0,ke.wind.value=I.reduced?.1:xt.wind===void 0?.3:xt.wind;{let dt=xt.dir===void 0?1:xt.dir,at=Math.SQRT1_2;Z?ke.wdir.value.set(-at*dt,at*dt):ke.wdir.value.set(-dt,0)}y&&y.userData.update(I.time||0,(I.dayLight===void 0?1:I.dayLight)*(1-.22*(xt.gloom||0)),Z);{let dt=v,at=(Z?"v":"p")+Math.round(I.vw/40)+($&&$.persp?"f"+Math.round($.th*20):"");dt&&dt.userData.update&&(!g||g.S!==dt||g.key!==at||Math.hypot(g.x-I.cx,g.y-I.cy)>90)&&(g={S:dt,key:at,x:I.cx,y:I.cy},dt.userData.update($?(At,B)=>Af($,At,B,160*I.s):Z?(At,B)=>Mf(At,B,I.cx,I.cy,I.W,I.H,I.s,160*I.s):(At,B)=>Math.abs(At-I.cx)<I.vw/2+170&&B>I.cy-I.vh/2-130&&B<I.cy+I.vh/2+210))}M.position.set(I.cx,I.cy,2),M.scale.set(I.vw,I.vh,1),M.updateMatrix(),f.needsUpdate=!0,v&&v.userData.tide(I.tide||0),Z||(gi.on.value=0);{let dt=ke.wade.value,at=I.heroes||[],At=I.time||0,B=0;for(let kt of at){let vt=sn.wet(kt.x,kt.y),Xt=kt.key||kt,yt=E.get(Xt);if(E.set(Xt,vt),yt!==void 0&&yt!==vt&&o&&!I.reduced&&o.burst(kt.x,kt.y,sn.water+1,["#e8f4f8",b.water.hi,b.water.foam],{n:16,power:1,up:70,life:.5,size:2,glow:!1}),vt&&B<8){yt===!1&&T.set(Xt,At);let fe=T.get(Xt),Dt=fe===void 0?0:Math.max(0,1-(At-fe)/.8);dt[B++].set(kt.x,kt.y,kt.moving?1:.55,Dt)}}for(;B<8;B++)dt[B].z=0}Z&&(an.off=!!I.still,_.update(I.heroes||[],I.time||0),_.xray(I.xray!==!1),A.update(I.blocks||[]),gi.on.value=I.fade===!1?0:1,$&&(gi.se.value=Math.sin($.th),gi.ce.value=Math.cos($.th)),I.hero?gi.hero.value.set(I.hero.x,I.hero.y):gi.hero.value.set(-1e6,-1e6)),a.begin(I.cy,Jr,I.cardLight,$?{cx:$.cx,cy:$.cy,R:$.R0,V:$.V,depth:(dt,at)=>Sf($,dt,at,0),pz:$.persp?[1,($.far+is)/($.far-is),-2*$.far*is/($.far-is),$.Dw]:null}:Z?{cx:I.cx,cy:I.cy,R:Sn,V:j0,depth:bf}:null);for(let dt of I.cards)a.add(dt.canvas,dt.q,dt.footY,dt.dynamic,dt.sink);a.end();let mt=s.uniforms;mt.tint.value.set(I.tint[0],I.tint[1],I.tint[2],I.tint[3]),mt.edge.value=14*.5/Jr,I.opts&&(mt.usePal.value=I.opts.pal?1:0,mt.useInk.value=I.opts.ink?1:0,mt.useDither.value=I.opts.dither?1:0),mt.charInk.value=Z&&I.outline!==!1?Math.max(1,Math.round(I.rw/I.W*1.2)):0,mt.dark.value=Z&&I.dark||0;{let dt=Z&&I.lamp;mt.lampOn.value=dt?dt.on:0,dt&&(mt.lamp.value.set(dt.u,dt.v,dt.ax,dt.ay),mt.lampS.value.set(dt.sx,dt.sy))}ie($,I,mt);{let dt=$&&$.persp&&I.fg?Ff($,I.fgSeed||1):[];for(let at=0;at<k.length;at++){let At=k[at],B=dt[at];if(At.g.visible=!!B,!B)continue;let kt=I.fg==="branch",vt=kt?85+45*B.r:90+50*B.r,Xt=ke.wdir.value,yt=ke.wind.value,fe=I.time||0,Dt=yt*(.02+.018*Math.sin(fe*(1.2+yt)+at*1.7))+.006*Math.sin(fe*1.9+at);At.br.visible=kt,At.gr.visible=!kt,At.g.position.set(B.x,B.y,0),At.g.rotation.set(-Xt.y*Dt,Xt.x*Dt,B.r*6.283),kt?(At.g.scale.set(vt,vt,vt),At.trunk.scale.z=B.h/vt,At.trunk.position.z=B.h/vt/2,At.crown.position.z=B.h/vt):At.g.scale.set(vt,vt,B.h)}}t.setRenderTarget(s.rt),t.setClearColor(W,1),t.clear(),t.render(e,i),s.render()},stats:()=>o.counts(),dispose(){D.dispose(),R.dispose(),N.dispose(),O.dispose(),z.dispose(),G.dispose(),U.dispose();for(let I of[y,v])I&&I.userData.dispose();_.dispose(),A.dispose(),o.dispose(),c.dispose(),s.dispose(),r.dispose(),a.dispose(),u.dispose(),m.dispose(),f.dispose(),t.dispose()}}}export{Vy as BOSS_BLOCKS,Uf as CAM_FLY,K0 as CAM_FOV,ss as CAM_ZONES,za as DAYRIM64,Jr as DEPTH_R,Yx as EXTRA_KINDS,sn as GROUND,lr as HOUSE,vf as ISO_ELEV,Sn as ISO_R,Wy as ISO_TURN,ze as ISO_U,rp as SHEAR,Gr as STAGE_THEMES,vy as THEME_KEYS,Zx as TREE_KINDS,Qh as VEG_KINDS,i0 as WEATHER,$c as buildLut,$y as camArea,Ef as camCorners,Sf as camDepth,Ky as camFit,Ff as camForeground,Af as camInView,wf as camMatrix,jr as camProject,O_ as camShake,Qy as camSpan,F_ as camSpring,wl as camUnproject,U_ as camZone,N_ as createPreview,LM as createWorld,bf as isoDepth,Mf as isoInView,qy as isoProject,Xy as isoScale,Zy as isoSpan,Yy as isoUnproject,Fx as lutLookup,Kc as nearest,k_ as obliqueMatrix,IM as project,tf as scatterExtras,nf as themeFor,z_ as themeWeights};
