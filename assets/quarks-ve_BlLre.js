import{S as Ni}from"./three-renderer-3ZMNFwTV.js";import{b5 as Ai,cs as gi,cX as at,ac as Qe,b0 as xi,cY as Pi,cZ as Ke,cw as Si,c_ as Ei,cA as Ci,cl as Ui,ae as Ri,af as Fi,cv as ki,bY as Ne,cB as oi,D as ai,ag as Vi,c$ as Bi,g as Le}from"./three-core-DfWblmh3.js";const $=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hi=1234567;const Mi=Math.PI/180,vi=180/Math.PI;function Ji(){const h=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($[h&255]+$[h>>8&255]+$[h>>16&255]+$[h>>24&255]+"-"+$[t&255]+$[t>>8&255]+"-"+$[t>>16&15|64]+$[t>>24&255]+"-"+$[e&63|128]+$[e>>8&255]+"-"+$[e>>16&255]+$[e>>24&255]+$[i&255]+$[i>>8&255]+$[i>>16&255]+$[i>>24&255]).toLowerCase()}function dt(h,t,e){return Math.max(t,Math.min(e,h))}function _i(h,t){return(h%t+t)%t}function Ii(h,t,e,i,s){return i+(h-t)*(s-i)/(e-t)}function Li(h,t,e){return h!==t?(e-h)/(t-h):0}function wi(h,t,e){return(1-e)*h+e*t}function Di(h,t,e,i){return wi(h,t,1-Math.exp(-e*i))}function Gi(h,t=1){return t-Math.abs(_i(h,t*2)-t)}function qi(h,t,e){return h<=t?0:h>=e?1:(h=(h-t)/(e-t),h*h*(3-2*h))}function Xi(h,t,e){return h<=t?0:h>=e?1:(h=(h-t)/(e-t),h*h*h*(h*(h*6-15)+10))}function Hi(h,t){return h+Math.floor(Math.random()*(t-h+1))}function Yi(h,t){return h+Math.random()*(t-h)}function Zi(h){return h*(.5-Math.random())}function Wi(h){h!==void 0&&(hi=h);let t=hi+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qi(h){return h*Mi}function Ki(h){return h*vi}function $i(h){return(h&h-1)===0&&h!==0}function ji(h){return Math.pow(2,Math.ceil(Math.log(h)/Math.LN2))}function ts(h){return Math.pow(2,Math.floor(Math.log(h)/Math.LN2))}function es(h,t,e,i,s){const r=Math.cos,n=Math.sin,a=r(e/2),o=n(e/2),l=r((t+i)/2),c=n((t+i)/2),d=r((t-i)/2),u=n((t-i)/2),m=r((i-t)/2),f=n((i-t)/2);switch(s){case"XYX":h.set(a*c,o*d,o*u,a*l);break;case"YZY":h.set(o*u,a*c,o*d,a*l);break;case"ZXZ":h.set(o*d,o*u,a*c,a*l);break;case"XZX":h.set(a*c,o*f,o*m,a*l);break;case"YXY":h.set(o*m,a*c,o*f,a*l);break;case"ZYZ":h.set(o*f,o*m,a*c,a*l);break;default:console.warn("../math.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(h,t){switch(t.constructor){case Float32Array:return h;case Uint32Array:return h/4294967295;case Uint16Array:return h/65535;case Uint8Array:return h/255;case Int32Array:return Math.max(h/2147483647,-1);case Int16Array:return Math.max(h/32767,-1);case Int8Array:return Math.max(h/127,-1);default:throw new Error("Invalid component type.")}}function ss(h,t){switch(t.constructor){case Float32Array:return h;case Uint32Array:return Math.round(h*4294967295);case Uint16Array:return Math.round(h*65535);case Uint8Array:return Math.round(h*255);case Int32Array:return Math.round(h*2147483647);case Int16Array:return Math.round(h*32767);case Int8Array:return Math.round(h*127);default:throw new Error("Invalid component type.")}}const Nt={DEG2RAD:Mi,RAD2DEG:vi,generateUUID:Ji,clamp:dt,euclideanModulo:_i,mapLinear:Ii,inverseLerp:Li,lerp:wi,damp:Di,pingpong:Gi,smoothstep:qi,smootherstep:Xi,randInt:Hi,randFloat:Yi,randFloatSpread:Zi,seededRandom:Wi,degToRad:Qi,radToDeg:Ki,isPowerOfTwo:$i,ceilPowerOfTwo:ji,floorPowerOfTwo:ts,setQuaternionFromProperEuler:es,normalize:ss,denormalize:is};class U{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,n,a){let o=i[s+0],l=i[s+1],c=i[s+2],d=i[s+3];const u=r[n+0],m=r[n+1],f=r[n+2],p=r[n+3];if(a===0){t[e+0]=o,t[e+1]=l,t[e+2]=c,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=f,t[e+3]=p;return}if(d!==p||o!==u||l!==m||c!==f){let g=1-a;const y=o*u+l*m+c*f+d*p,O=y>=0?1:-1,T=1-y*y;if(T>Number.EPSILON){const x=Math.sqrt(T),v=Math.atan2(x,y*O);g=Math.sin(g*v)/x,a=Math.sin(a*v)/x}const w=a*O;if(o=o*g+u*w,l=l*g+m*w,c=c*g+f*w,d=d*g+p*w,g===1-a){const x=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=x,l*=x,c*=x,d*=x}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,n){const a=i[s],o=i[s+1],l=i[s+2],c=i[s+3],d=r[n],u=r[n+1],m=r[n+2],f=r[n+3];return t[e]=a*f+c*d+o*m-l*u,t[e+1]=o*f+c*u+l*d-a*m,t[e+2]=l*f+c*m+a*u-o*d,t[e+3]=c*f-a*d-o*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new U(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,n=t._order,a=Math.cos,o=Math.sin,l=a(i/2),c=a(s/2),d=a(r/2),u=o(i/2),m=o(s/2),f=o(r/2);switch(n){case"XYZ":this._x=u*c*d+l*m*f,this._y=l*m*d-u*c*f,this._z=l*c*f+u*m*d,this._w=l*c*d-u*m*f;break;case"YXZ":this._x=u*c*d+l*m*f,this._y=l*m*d-u*c*f,this._z=l*c*f-u*m*d,this._w=l*c*d+u*m*f;break;case"ZXY":this._x=u*c*d-l*m*f,this._y=l*m*d+u*c*f,this._z=l*c*f+u*m*d,this._w=l*c*d-u*m*f;break;case"ZYX":this._x=u*c*d-l*m*f,this._y=l*m*d+u*c*f,this._z=l*c*f-u*m*d,this._w=l*c*d+u*m*f;break;case"YZX":this._x=u*c*d+l*m*f,this._y=l*m*d+u*c*f,this._z=l*c*f-u*m*d,this._w=l*c*d-u*m*f;break;case"XZY":this._x=u*c*d-l*m*f,this._y=l*m*d-u*c*f,this._z=l*c*f+u*m*d,this._w=l*c*d+u*m*f;break;default:console.warn("../math.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],n=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10],u=i+a+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(c-o)*m,this._y=(r-l)*m,this._z=(n-s)*m}else if(i>a&&i>d){const m=2*Math.sqrt(1+i-a-d);this._w=(c-o)/m,this._x=.25*m,this._y=(s+n)/m,this._z=(r+l)/m}else if(a>d){const m=2*Math.sqrt(1+a-i-d);this._w=(r-l)/m,this._x=(s+n)/m,this._y=.25*m,this._z=(o+c)/m}else{const m=2*Math.sqrt(1+d-i-a);this._w=(n-s)/m,this._x=(r+l)/m,this._y=(o+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,n=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=i*c+n*a+s*l-r*o,this._y=s*c+n*o+r*a-i*l,this._z=r*c+n*l+i*o-s*a,this._w=n*c-i*a-s*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,n=this._w;let a=n*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=n,this._x=i,this._y=s,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const m=1-e;return this._w=m*n+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),d=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=n*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,i=0){this.isVector3=!0,S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new S(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(li.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(li.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,n=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*n,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*n,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*n,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,n=t.y,a=t.z,o=t.w,l=2*(n*s-a*i),c=2*(a*e-r*s),d=2*(r*i-n*e);return this.x=e+o*l+n*d-a*c,this.y=i+o*c+a*l-r*d,this.z=s+o*d+r*c-n*l,this}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,n=e.x,a=e.y,o=e.z;return this.x=s*o-r*a,this.y=r*n-i*o,this.z=i*a-s*n,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return De.copy(this).projectOnVector(t),this.sub(De)}reflect(t){return this.sub(De.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(dt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}abs(){return this.x=Math.abs(this.x),this.y=Math.abs(this.y),this.z=Math.abs(this.z),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const De=new S,li=new U,_e=2e3,ci=2001;class ht{constructor(t,e,i,s,r,n,a,o,l,c,d,u,m,f,p,g){this.isMatrix4=!0,ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,n,a,o,l,c,d,u,m,f,p,g)}extractPosition(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)}multiplyToArray(t,e,i){return console.error("THREE.Matrix4: .multiplyToArray() has been removed."),this}setRotationFromQuaternion(t){return this.makeRotationFromQuaternion(t)}set(t,e,i,s,r,n,a,o,l,c,d,u,m,f,p,g){const y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=s,y[1]=r,y[5]=n,y[9]=a,y[13]=o,y[2]=l,y[6]=c,y[10]=d,y[14]=u,y[3]=m,y[7]=f,y[11]=p,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/_t.setFromMatrixColumn(t,0).length(),r=1/_t.setFromMatrixColumn(t,1).length(),n=1/_t.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*n,e[9]=i[9]*n,e[10]=i[10]*n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,n=Math.cos(i),a=Math.sin(i),o=Math.cos(s),l=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=n*c,m=n*d,f=a*c,p=a*d;e[0]=o*c,e[4]=-o*d,e[8]=l,e[1]=m+f*l,e[5]=u-p*l,e[9]=-a*o,e[2]=p-u*l,e[6]=f+m*l,e[10]=n*o}else if(t.order==="YXZ"){const u=o*c,m=o*d,f=l*c,p=l*d;e[0]=u+p*a,e[4]=f*a-m,e[8]=n*l,e[1]=n*d,e[5]=n*c,e[9]=-a,e[2]=m*a-f,e[6]=p+u*a,e[10]=n*o}else if(t.order==="ZXY"){const u=o*c,m=o*d,f=l*c,p=l*d;e[0]=u-p*a,e[4]=-n*d,e[8]=f+m*a,e[1]=m+f*a,e[5]=n*c,e[9]=p-u*a,e[2]=-n*l,e[6]=a,e[10]=n*o}else if(t.order==="ZYX"){const u=n*c,m=n*d,f=a*c,p=a*d;e[0]=o*c,e[4]=f*l-m,e[8]=u*l+p,e[1]=o*d,e[5]=p*l+u,e[9]=m*l-f,e[2]=-l,e[6]=a*o,e[10]=n*o}else if(t.order==="YZX"){const u=n*o,m=n*l,f=a*o,p=a*l;e[0]=o*c,e[4]=p-u*d,e[8]=f*d+m,e[1]=d,e[5]=n*c,e[9]=-a*c,e[2]=-l*c,e[6]=m*d+f,e[10]=u-p*d}else if(t.order==="XZY"){const u=n*o,m=n*l,f=a*o,p=a*l;e[0]=o*c,e[4]=-d,e[8]=l*c,e[1]=u*d+p,e[5]=n*c,e[9]=m*d-f,e[2]=f*d-m,e[6]=a*c,e[10]=p*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rs,t,ns)}lookAt(t,e,i){const s=this.elements;return it.subVectors(t,e),it.lengthSq()===0&&(it.z=1),it.normalize(),ft.crossVectors(i,it),ft.lengthSq()===0&&(Math.abs(i.z)===1?it.x+=1e-4:it.z+=1e-4,it.normalize(),ft.crossVectors(i,it)),ft.normalize(),we.crossVectors(it,ft),s[0]=ft.x,s[4]=we.x,s[8]=it.x,s[1]=ft.y,s[5]=we.y,s[9]=it.y,s[2]=ft.z,s[6]=we.z,s[10]=it.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,n=i[0],a=i[4],o=i[8],l=i[12],c=i[1],d=i[5],u=i[9],m=i[13],f=i[2],p=i[6],g=i[10],y=i[14],O=i[3],T=i[7],w=i[11],x=i[15],v=s[0],M=s[4],N=s[8],E=s[12],R=s[1],P=s[5],G=s[9],Y=s[13],C=s[2],b=s[6],k=s[10],J=s[14],X=s[3],z=s[7],I=s[11],D=s[15];return r[0]=n*v+a*R+o*C+l*X,r[4]=n*M+a*P+o*b+l*z,r[8]=n*N+a*G+o*k+l*I,r[12]=n*E+a*Y+o*J+l*D,r[1]=c*v+d*R+u*C+m*X,r[5]=c*M+d*P+u*b+m*z,r[9]=c*N+d*G+u*k+m*I,r[13]=c*E+d*Y+u*J+m*D,r[2]=f*v+p*R+g*C+y*X,r[6]=f*M+p*P+g*b+y*z,r[10]=f*N+p*G+g*k+y*I,r[14]=f*E+p*Y+g*J+y*D,r[3]=O*v+T*R+w*C+x*X,r[7]=O*M+T*P+w*b+x*z,r[11]=O*N+T*G+w*k+x*I,r[15]=O*E+T*Y+w*J+x*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],n=t[1],a=t[5],o=t[9],l=t[13],c=t[2],d=t[6],u=t[10],m=t[14],f=t[3],p=t[7],g=t[11],y=t[15];return f*(+r*o*d-s*l*d-r*a*u+i*l*u+s*a*m-i*o*m)+p*(+e*o*m-e*l*u+r*n*u-s*n*m+s*l*c-r*o*c)+g*(+e*l*d-e*a*m-r*n*d+i*n*m+r*a*c-i*l*c)+y*(-s*a*c-e*o*d+e*a*u+s*n*d-i*n*u+i*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],n=t[4],a=t[5],o=t[6],l=t[7],c=t[8],d=t[9],u=t[10],m=t[11],f=t[12],p=t[13],g=t[14],y=t[15],O=d*g*l-p*u*l+p*o*m-a*g*m-d*o*y+a*u*y,T=f*u*l-c*g*l-f*o*m+n*g*m+c*o*y-n*u*y,w=c*p*l-f*d*l+f*a*m-n*p*m-c*a*y+n*d*y,x=f*d*o-c*p*o-f*a*u+n*p*u+c*a*g-n*d*g,v=e*O+i*T+s*w+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/v;return t[0]=O*M,t[1]=(p*u*r-d*g*r-p*s*m+i*g*m+d*s*y-i*u*y)*M,t[2]=(a*g*r-p*o*r+p*s*l-i*g*l-a*s*y+i*o*y)*M,t[3]=(d*o*r-a*u*r-d*s*l+i*u*l+a*s*m-i*o*m)*M,t[4]=T*M,t[5]=(c*g*r-f*u*r+f*s*m-e*g*m-c*s*y+e*u*y)*M,t[6]=(f*o*r-n*g*r-f*s*l+e*g*l+n*s*y-e*o*y)*M,t[7]=(n*u*r-c*o*r+c*s*l-e*u*l-n*s*m+e*o*m)*M,t[8]=w*M,t[9]=(f*d*r-c*p*r-f*i*m+e*p*m+c*i*y-e*d*y)*M,t[10]=(n*p*r-f*a*r+f*i*l-e*p*l-n*i*y+e*a*y)*M,t[11]=(c*a*r-n*d*r-c*i*l+e*d*l+n*i*m-e*a*m)*M,t[12]=x*M,t[13]=(c*p*s-f*d*s+f*i*u-e*p*u-c*i*g+e*d*g)*M,t[14]=(f*a*s-n*p*s-f*i*o+e*p*o+n*i*g-e*a*g)*M,t[15]=(n*d*s-c*a*s+c*i*o-e*d*o-n*i*u+e*a*u)*M,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,n=t.x,a=t.y,o=t.z,l=r*n,c=r*a;return this.set(l*n+i,l*a-s*o,l*o+s*a,0,l*a+s*o,c*a+i,c*o-s*n,0,l*o-s*a,c*o+s*n,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,n){return this.set(1,i,r,0,t,1,n,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,n=e._y,a=e._z,o=e._w,l=r+r,c=n+n,d=a+a,u=r*l,m=r*c,f=r*d,p=n*c,g=n*d,y=a*d,O=o*l,T=o*c,w=o*d,x=i.x,v=i.y,M=i.z;return s[0]=(1-(p+y))*x,s[1]=(m+w)*x,s[2]=(f-T)*x,s[3]=0,s[4]=(m-w)*v,s[5]=(1-(u+y))*v,s[6]=(g+O)*v,s[7]=0,s[8]=(f+T)*M,s[9]=(g-O)*M,s[10]=(1-(u+p))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=_t.set(s[0],s[1],s[2]).length();const n=_t.set(s[4],s[5],s[6]).length(),a=_t.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ot.copy(this);const l=1/r,c=1/n,d=1/a;return ot.elements[0]*=l,ot.elements[1]*=l,ot.elements[2]*=l,ot.elements[4]*=c,ot.elements[5]*=c,ot.elements[6]*=c,ot.elements[8]*=d,ot.elements[9]*=d,ot.elements[10]*=d,e.setFromRotationMatrix(ot),i.x=r,i.y=n,i.z=a,this}makePerspective(t,e,i,s,r,n,a=_e){const o=this.elements,l=2*r/(e-t),c=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let m,f;if(a===_e)m=-(n+r)/(n-r),f=-2*n*r/(n-r);else if(a===ci)m=-n/(n-r),f=-n*r/(n-r);else throw new Error("Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=f,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,s,r,n,a=_e){const o=this.elements,l=1/(e-t),c=1/(i-s),d=1/(n-r),u=(e+t)*l,m=(i+s)*c;let f,p;if(a===_e)f=(n+r)*d,p=-2*d;else if(a===ci)f=r*d,p=-1*d;else throw new Error("../math.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-m,o[2]=0,o[6]=0,o[10]=p,o[14]=-f,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const _t=new S,ot=new ht,rs=new S(0,0,0),ns=new S(1,1,1),ft=new S,we=new S,it=new S,ui=new ht,di=new U;class Lt{constructor(t=0,e=0,i=0,s=Lt.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new Lt(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],n=s[4],a=s[8],o=s[1],l=s[5],c=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-n,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-n,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-n,l));break;case"YZX":this._z=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-dt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("../math.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ui.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ui,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return di.setFromEuler(this),this.setFromQuaternion(di,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(t){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lt.DEFAULT_ORDER="XYZ";class zt{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new zt(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(dt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,n=this.y-t.y;return this.x=r*i-n*s+t.x,this.y=r*s+n*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}zt.isVector2=!0;class st{constructor(t=0,e=0,i=0,s=1){st.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new st(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s+n[12]*r,this.y=n[1]*e+n[5]*i+n[9]*s+n[13]*r,this.z=n[2]*e+n[6]*i+n[10]*s+n[14]*r,this.w=n[3]*e+n[7]*i+n[11]*s+n[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const o=t.elements,l=o[0],c=o[4],d=o[8],u=o[1],m=o[5],f=o[9],p=o[2],g=o[6],y=o[10];if(Math.abs(c-u)<.01&&Math.abs(d-p)<.01&&Math.abs(f-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+p)<.1&&Math.abs(f+g)<.1&&Math.abs(l+m+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,w=(m+1)/2,x=(y+1)/2,v=(c+u)/4,M=(d+p)/4,N=(f+g)/4;return T>w&&T>x?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=v/i,r=M/i):w>x?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=v/s,r=N/s):x<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),i=M/r,s=N/r),this.set(i,s,r,e),this}let O=Math.sqrt((g-f)*(g-f)+(d-p)*(d-p)+(u-c)*(u-c));return Math.abs(O)<.001&&(O=1),this.x=(g-f)/O,this.y=(d-p)/O,this.z=(u-c)/O,this.w=Math.acos((l+m+y-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mt{constructor(t,e,i,s,r,n,a,o,l){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,n,a,o,l)}set(t,e,i,s,r,n,a,o,l){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=i,c[7]=n,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,n=i[0],a=i[3],o=i[6],l=i[1],c=i[4],d=i[7],u=i[2],m=i[5],f=i[8],p=s[0],g=s[3],y=s[6],O=s[1],T=s[4],w=s[7],x=s[2],v=s[5],M=s[8];return r[0]=n*p+a*O+o*x,r[3]=n*g+a*T+o*v,r[6]=n*y+a*w+o*M,r[1]=l*p+c*O+d*x,r[4]=l*g+c*T+d*v,r[7]=l*y+c*w+d*M,r[2]=u*p+m*O+f*x,r[5]=u*g+m*T+f*v,r[8]=u*y+m*w+f*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],n=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*n*c-e*a*l-i*r*c+i*a*o+s*r*l-s*n*o}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],n=t[4],a=t[5],o=t[6],l=t[7],c=t[8],d=c*n-a*l,u=a*o-c*r,m=l*r-n*o,f=e*d+i*u+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/f;return t[0]=d*p,t[1]=(s*l-c*i)*p,t[2]=(a*i-s*n)*p,t[3]=u*p,t[4]=(c*e-s*o)*p,t[5]=(s*r-a*e)*p,t[6]=m*p,t[7]=(i*o-l*e)*p,t[8]=(n*e-i*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,n,a){const o=Math.cos(r),l=Math.sin(r);return this.set(i*o,i*l,-i*(o*n+l*a)+n+t,-s*l,s*o,-s*(-l*n+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ge.makeScale(t,e)),this}rotate(t){return this.premultiply(Ge.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ge.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new mt().fromArray(this.elements)}}const Ge=new mt;var j;(function(h){h[h.Random=0]="Random",h[h.Loop=1]="Loop",h[h.PingPong=2]="PingPong",h[h.Burst=3]="Burst"})(j||(j={}));function At(h,t,e,i){let s;switch(j.Random===h?t=Math.random():j.Burst===h&&i.isBursting&&(t=i.burstParticleIndex/i.burstParticleCount),e>0?s=Math.floor(t/e)*e:s=t,h){case j.Loop:s=s%1;break;case j.PingPong:s=Math.abs(s%2-1);break}return s}class yt{constructor(t,e,i,s){this.p=[t,e,i,s]}genValue(t){const e=t*t,i=t*t*t,s=1-t,r=s*s,n=r*s;return this.p[0]*n+this.p[1]*r*t*3+this.p[2]*s*e*3+this.p[3]*i}derivativeCoefficients(t){const e=[];for(let i=t,s=i.length-1;s>0;s--){const r=[];for(let n=0;n<s;n++){const a=s*(i[n+1]-i[n]);r.push(a)}e.push(r),i=r}return e}getSlope(t){const e=this.derivativeCoefficients(this.p)[0],i=1-t,s=i*i,r=i*t*2,n=t*t;return s*e[0]+r*e[1]+n*e[2]}controlCurve(t,e){this.p[1]=t/3+this.p[0],this.p[2]=this.p[3]-e/3}hull(t){let e=this.p,i=[],s,r=0,n=0,a=0;const o=[];for(o[r++]=e[0],o[r++]=e[1],o[r++]=e[2],o[r++]=e[3];e.length>1;){for(i=[],n=0,a=e.length-1;n<a;n++)s=t*e[n]+(1-t)*e[n+1],o[r++]=s,i.push(s);e=i}return o}split(t){const e=this.hull(t);return{left:new yt(e[0],e[4],e[7],e[9]),right:new yt(e[9],e[8],e[6],e[3]),span:e}}clone(){return new yt(this.p[0],this.p[1],this.p[2],this.p[3])}toJSON(){return{p0:this.p[0],p1:this.p[1],p2:this.p[2],p3:this.p[3]}}static fromJSON(t){return new yt(t.p0,t.p1,t.p2,t.p3)}}const Dt=h=>({r:h.x,g:h.y,b:h.z,a:h.w}),Gt=h=>new st(h.r,h.g,h.b,h.a),os=(h,t)=>{switch(t){case"Vector3":return new S(h.x,h.y,h.z);case"Vector4":return new st(h.x,h.y,h.z,h.w);case"Color":return new S(h.r,h.g,h.b);case"Number":return h;default:return h}},as=(h,t)=>{switch(t){case"Vector3":return{x:h.x,y:h.y,z:h.z};case"Vector4":return{x:h.x,y:h.y,z:h.z,w:h.w};case"Color":return{r:h.x,g:h.y,b:h.z};case"Number":return h;default:return h}};class Ae{constructor(t,e){this.a=t,this.b=e,this.type="value"}startGen(t){}genColor(t,e){const i=Math.random();return e.copy(this.a).lerp(this.b,i)}toJSON(){return{type:"RandomColor",a:Dt(this.a),b:Dt(this.b)}}static fromJSON(t){return new Ae(Gt(t.a),Gt(t.b))}clone(){return new Ae(this.a.clone(),this.b.clone())}}class bt{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e){return this.indexCount===-1&&this.startGen(t),e.copy(this.a).lerp(this.b,t[this.indexCount])}toJSON(){return{type:"ColorRange",a:Dt(this.a),b:Dt(this.b)}}static fromJSON(t){return new bt(Gt(t.a),Gt(t.b))}clone(){return new bt(this.a.clone(),this.b.clone())}}class pt{constructor(t,e){this.subType=e,this.type="function",this.keys=t}findKey(t){let e=0,i=0,s=this.keys.length-1;for(;i+1<s;)if(e=Math.floor((i+s)/2),t<this.getStartX(e))s=e-1;else if(t>this.getEndX(e))i=e+1;else return e;for(let r=i;r<=s;r++)if(t>=this.getStartX(r)&&t<=this.getEndX(r))return r;return-1}getStartX(t){return this.keys[t][1]}getEndX(t){return t+1<this.keys.length?this.keys[t+1][1]:1}genValue(t,e){const i=this.findKey(e);return this.subType==="Number"?i===-1?this.keys[0][0]:i+1>=this.keys.length?this.keys[this.keys.length-1][0]:(this.keys[i+1][0]-this.keys[i][0])*((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))+this.keys[i][0]:i===-1?t.copy(this.keys[0][0]):i+1>=this.keys.length?t.copy(this.keys[this.keys.length-1][0]):t.copy(this.keys[i][0]).lerp(this.keys[i+1][0],(e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toJSON(){return this.keys[0][0].constructor.name,{type:"CLinearFunction",subType:this.subType,keys:this.keys.map(([t,e])=>({value:as(t,this.subType),pos:e}))}}static fromJSON(t){return new pt(t.keys.map(e=>[os(e.value,t.subType),e.pos]),t.subType)}clone(){return this.subType==="Number"?new pt(this.keys.map(([t,e])=>[t,e]),this.subType):new pt(this.keys.map(([t,e])=>[t.clone(),e]),this.subType)}}const ze=new S;class gt{constructor(t=[[new S(0,0,0),0],[new S(1,1,1),0]],e=[[1,0],[1,1]]){this.type="function",this.color=new pt(t,"Color"),this.alpha=new pt(e,"Number")}genColor(t,e,i){return this.color.genValue(ze,i),e.set(ze.x,ze.y,ze.z,this.alpha.genValue(1,i))}toJSON(){return{type:"Gradient",color:this.color.toJSON(),alpha:this.alpha.toJSON()}}static fromJSON(t){if(t.functions){const e=t.functions.map(i=>[bt.fromJSON(i.function).a,i.start]);return t.functions.length>0&&e.push([bt.fromJSON(t.functions[t.functions.length-1].function).b,1]),new gt(e.map(i=>[new S(i[0].x,i[0].y,i[0].z),i[1]]),e.map(i=>[i[0].w,i[1]]))}else{const e=new gt;return e.alpha=pt.fromJSON(t.alpha),e.color=pt.fromJSON(t.color),e}}clone(){const t=new gt;return t.alpha=this.alpha.clone(),t.color=this.color.clone(),t}startGen(t){}}const qe=new st;class Pe{constructor(t,e){this.indexCount=0,this.type="function",this.gradient1=t,this.gradient2=e}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e,i){return this.gradient1.genColor(t,e,i),this.gradient2.genColor(t,qe,i),t&&t[this.indexCount]!==void 0?e.lerp(qe,t[this.indexCount]):e.lerp(qe,Math.random()),e}toJSON(){return{type:"RandomColorBetweenGradient",gradient1:this.gradient1.toJSON(),gradient2:this.gradient2.toJSON()}}static fromJSON(t){return new Pe(gt.fromJSON(t.gradient1),gt.fromJSON(t.gradient2))}clone(){return new Pe(this.gradient1.clone(),this.gradient2.clone())}}class Tt{constructor(t){this.color=t,this.type="value"}startGen(t){}genColor(t,e){return e.copy(this.color)}toJSON(){return{type:"ConstantColor",color:Dt(this.color)}}static fromJSON(t){return new Tt(Gt(t.color))}clone(){return new Tt(this.color.clone())}}function si(h){switch(h.type){case"ConstantColor":return Tt.fromJSON(h);case"ColorRange":return bt.fromJSON(h);case"RandomColor":return Ae.fromJSON(h);case"Gradient":return gt.fromJSON(h);case"RandomColorBetweenGradient":return Pe.fromJSON(h);default:return new Tt(new st(1,1,1,1))}}class F{constructor(t){this.value=t,this.type="value"}startGen(t){}genValue(t){return this.value}toJSON(){return{type:"ConstantValue",value:this.value}}static fromJSON(t){return new F(t.value)}clone(){return new F(this.value)}}class xt{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genValue(t){return this.indexCount===-1&&this.startGen(t),Nt.lerp(this.a,this.b,t[this.indexCount])}toJSON(){return{type:"IntervalValue",a:this.a,b:this.b}}static fromJSON(t){return new xt(t.a,t.b)}clone(){return new xt(this.a,this.b)}}class hs{constructor(){this.functions=new Array}findFunction(t){let e=0,i=0,s=this.functions.length-1;for(;i+1<s;)if(e=Math.floor((i+s)/2),t<this.getStartX(e))s=e-1;else if(t>this.getEndX(e))i=e+1;else return e;for(let r=i;r<=s;r++)if(t>=this.functions[r][1]&&t<=this.getEndX(r))return r;return-1}getStartX(t){return this.functions[t][1]}setStartX(t,e){t>0&&(this.functions[t][1]=e)}getEndX(t){return t+1<this.functions.length?this.functions[t+1][1]:1}setEndX(t,e){t+1<this.functions.length&&(this.functions[t+1][1]=e)}insertFunction(t,e){const i=this.findFunction(t);this.functions.splice(i+1,0,[e,t])}removeFunction(t){return this.functions.splice(t,1)[0][0]}getFunction(t){return this.functions[t][0]}setFunction(t,e){this.functions[t][0]=e}get numOfFunctions(){return this.functions.length}}class qt extends hs{constructor(t=[[new yt(0,1/3,1/3*2,1),0]]){super(),this.type="function",this.functions=t}genValue(t,e=0){const i=this.findFunction(e);return i===-1?0:this.functions[i][0].genValue((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toSVG(t,e){if(e<1)return"";let i=["M",0,this.functions[0][0].p[0]].join(" ");for(let s=1/e;s<=1;s+=1/e)i=[i,"L",s*t,this.genValue(void 0,s)].join(" ");return i}toJSON(){return{type:"PiecewiseBezier",functions:this.functions.map(([t,e])=>({function:t.toJSON(),start:e}))}}static fromJSON(t){return new qt(t.functions.map(e=>[yt.fromJSON(e.function),e.start]))}clone(){return new qt(this.functions.map(([t,e])=>[t.clone(),e]))}startGen(t){}}function A(h){switch(h.type){case"ConstantValue":return F.fromJSON(h);case"IntervalValue":return xt.fromJSON(h);case"PiecewiseBezier":return qt.fromJSON(h);default:return new F(0)}}class Xt{constructor(){this.indexCount=0,this.type="rotation"}startGen(t){this.indexCount=t.length,t.push(new U);let e,i,s,r,n,a;do e=Math.random()*2-1,i=Math.random()*2-1,s=e*e+i*i;while(s>1);do r=Math.random()*2-1,n=Math.random()*2-1,a=r*r+n*n;while(a>1);const o=Math.sqrt((1-s)/a);t[this.indexCount].set(e,i,o*r,o*n)}genValue(t,e,i,s){return this.indexCount===-1&&this.startGen(t),e.copy(t[this.indexCount]),e}toJSON(){return{type:"RandomQuat"}}static fromJSON(t){return new Xt}clone(){return new Xt}}class Ht{constructor(t,e){this.axis=t,this.angle=e,this.type="rotation"}startGen(t){this.angle.startGen(t)}genValue(t,e,i,s){return e.setFromAxisAngle(this.axis,this.angle.genValue(t,s)*i)}toJSON(){return{type:"AxisAngle",axis:{x:this.axis.x,y:this.axis.y,z:this.axis.z},angle:this.angle.toJSON()}}static fromJSON(t){return new Ht(new S(t.axis.x,t.axis.y,t.axis.z),A(t.angle))}clone(){return new Ht(this.axis.clone(),this.angle.clone())}}class Ee{constructor(t,e,i,s){this.angleX=t,this.angleY=e,this.angleZ=i,this.type="rotation",this.eular=new Lt(0,0,0,s)}startGen(t){this.angleX.startGen(t),this.angleY.startGen(t),this.angleZ.startGen(t)}genValue(t,e,i,s){return this.eular.set(this.angleX.genValue(t,s)*i,this.angleY.genValue(t,s)*i,this.angleZ.genValue(t,s)*i),e.setFromEuler(this.eular)}toJSON(){return{type:"Euler",angleX:this.angleX.toJSON(),angleY:this.angleY.toJSON(),angleZ:this.angleZ.toJSON(),eulerOrder:this.eular.order}}static fromJSON(t){return new Ee(A(t.angleX),A(t.angleY),A(t.angleZ),t.eulerOrder)}clone(){return new Ee(this.angleX,this.angleY,this.angleZ,this.eular.order)}}function zi(h){switch(h.type){case"AxisAngle":return Ht.fromJSON(h);case"Euler":return Ee.fromJSON(h);case"RandomQuat":return Xt.fromJSON(h);default:return new Xt}}class St{constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="vec3function"}startGen(t){this.x.startGen(t),this.y.startGen(t),this.z.startGen(t)}genValue(t,e,i){return e.set(this.x.genValue(t,i),this.y.genValue(t,i),this.z.genValue(t,i))}toJSON(){return{type:"Vector3Function",x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new St(A(t.x),A(t.y),A(t.z))}clone(){return new St(this.x,this.y,this.z)}}function ls(h){return h.type==="Vector3Function"?St.fromJSON(h):new St(new F(0),new F(0),new F(0))}function Ce(h){switch(h.type){case"ConstantValue":case"IntervalValue":case"PiecewiseBezier":return A(h);case"AxisAngle":case"RandomQuat":case"Euler":return zi(h);case"Vector3Function":return ls(h);default:return new F(0)}}class Yt{constructor(t={}){this.type="cone",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.angle=t.angle??Math.PI/6,this.mode=t.mode??j.Random,this.spread=t.spread??0,this.speed=t.speed??new F(1),this.memory=[]}update(t,e){j.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=At(this.mode,this.currentValue,this.spread,e),s=Nt.lerp(1-this.thickness,1,Math.random()),r=i*this.arc,n=Math.sqrt(s),a=Math.sin(r),o=Math.cos(r);t.position.x=n*o,t.position.y=n*a,t.position.z=0;const l=this.angle*n;t.velocity.set(0,0,Math.cos(l)).addScaledVector(t.position,Math.sin(l)).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius)}toJSON(){return{type:"cone",radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Yt({radius:t.radius,arc:t.arc,thickness:t.thickness,angle:t.angle,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new Yt({radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class Zt{constructor(t={}){this.type="circle",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??j.Random,this.spread=t.spread??0,this.speed=t.speed??new F(1),this.memory=[]}update(t,e){this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e}initialize(t,e){const i=At(this.mode,this.currentValue,this.spread,e),s=Nt.lerp(1-this.thickness,1,Math.random()),r=i*this.arc;t.position.x=Math.cos(r),t.position.y=Math.sin(r),t.position.z=0,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*s)}toJSON(){return{type:"circle",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Zt({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new Zt({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}function be(h,t){return Math.floor(Math.random()*(t-h))+h}const Me=new S(0,1,0),ve=new S(0,0,0),cs=new S(1,1,1),mi=new S(0,0,1);class Wt{constructor(t={}){this.type="donut",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.donutRadius=t.donutRadius??this.radius*.2,this.mode=t.mode??j.Random,this.spread=t.spread??0,this.speed=t.speed??new F(1),this.memory=[],this._m1=new ht}update(t,e){j.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=At(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=Nt.lerp(1-this.thickness,1,Math.random()),n=i*this.arc,a=s*Math.PI*2,o=Math.sin(n),l=Math.cos(n);if(t.position.x=this.radius*l,t.position.y=this.radius*o,t.position.z=0,t.velocity.z=this.donutRadius*r*Math.sin(a),t.velocity.x=this.donutRadius*r*Math.cos(a)*l,t.velocity.y=this.donutRadius*r*Math.cos(a)*o,t.position.add(t.velocity),t.velocity.normalize().multiplyScalar(t.startSpeed),t.rotation instanceof U){const c=t.rotation;c.x===0&&c.y===0&&c.z===0&&c.w===1&&(this._m1.lookAt(ve,t.velocity,Me),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"donut",radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Wt({radius:t.radius,arc:t.arc,thickness:t.thickness,donutRadius:t.donutRadius,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new Wt({radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class Qt{constructor(){this.type="point",this._m1=new ht}update(t,e){}initialize(t){const e=Math.random(),i=Math.random(),s=e*Math.PI*2,r=Math.acos(2*i-1),n=Math.cbrt(Math.random()),a=Math.sin(s),o=Math.cos(s),l=Math.sin(r),c=Math.cos(r);if(t.velocity.x=n*l*o,t.velocity.y=n*l*a,t.velocity.z=n*c,t.velocity.multiplyScalar(t.startSpeed),t.position.setScalar(0),t.rotation instanceof U){const d=t.rotation;d.x===0&&d.y===0&&d.z===0&&d.w===1&&(this._m1.lookAt(ve,t.velocity,Me),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"point"}}static fromJSON(t){return new Qt}clone(){return new Qt}}class Ot{constructor(t={}){this.type="sphere",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??j.Random,this.spread=t.spread??0,this.speed=t.speed??new F(1),this.memory=[],this._m1=new ht}update(t,e){j.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=At(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=Nt.lerp(1-this.thickness,1,Math.random()),n=i*this.arc,a=Math.acos(2*s-1),o=Math.sin(n),l=Math.cos(n),c=Math.sin(a),d=Math.cos(a);if(t.position.x=c*l,t.position.y=c*o,t.position.z=d,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*r),t.rotation instanceof U){const u=t.rotation;u.x===0&&u.y===0&&u.z===0&&u.w===1&&(this._m1.lookAt(ve,t.position,Me),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"sphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Ot({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new Ot({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class Kt{constructor(t={}){this.type="hemisphere",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??j.Random,this.spread=t.spread??0,this.speed=t.speed??new F(1),this.memory=[],this._m1=new ht}update(t,e){j.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=At(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=Nt.lerp(1-this.thickness,1,Math.random()),n=i*this.arc,a=Math.acos(s),o=Math.sin(n),l=Math.cos(n),c=Math.sin(a),d=Math.cos(a);if(t.position.x=c*l,t.position.y=c*o,t.position.z=d,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*r),t.rotation instanceof U){const u=t.rotation;u.x===0&&u.y===0&&u.z===0&&u.w===1&&(this._m1.lookAt(ve,t.position,Me),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"hemisphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Kt({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new Kt({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class $t{constructor(t={}){this.type="grid",this.width=t.width??1,this.height=t.height??1,this.column=t.column??10,this.row=t.row??10}initialize(t){const e=Math.floor(Math.random()*this.row),i=Math.floor(Math.random()*this.column);t.position.x=i*this.width/this.column-this.width/2,t.position.y=e*this.height/this.row-this.height/2,t.position.z=0,t.velocity.set(0,0,t.startSpeed)}toJSON(){return{type:"grid",width:this.width,height:this.height,column:this.column,row:this.row}}static fromJSON(t){return new $t(t)}clone(){return new $t({width:this.width,height:this.height,column:this.column,row:this.row})}update(t,e){}}class jt{constructor(t={}){this.type="rectangle",this.currentValue=0,this.width=t.width??10,this.height=t.height??10,this.thickness=t.thickness??1,this.mode=t.mode??j.Random,this.spread=t.spread??0,this.speed=t.speed??new F(1),this.memory=[],this._m1=new ht}update(t,e){this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e}initialize(t,e){const i=At(this.mode,this.currentValue,this.spread,e),s=2*(this.width+this.height),r=i*s;let n,a;r<this.width?(n=r-this.width/2,a=-this.height/2):r<this.width+this.height?(n=this.width/2,a=r-this.width-this.height/2):r<2*this.width+this.height?(n=this.width/2-(r-this.width-this.height),a=this.height/2):(n=-this.width/2,a=this.height/2-(r-2*this.width-this.height));const o=Math.random(),l=1-this.thickness*o;if(t.position.x=n*l,t.position.y=a*l,t.position.z=0,t.velocity.x=n,t.velocity.y=a,t.velocity.z=0,t.velocity.normalize().multiplyScalar(t.startSpeed),t.rotation instanceof U){const c=t.rotation;c.x===0&&c.y===0&&c.z===0&&c.w===1&&(this._m1.lookAt(ve,t.velocity,Me),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"rectangle",width:this.width,height:this.height,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new jt({width:t.width,height:t.height,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new jt({width:this.width,height:this.height,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}const $e={circle:{type:"circle",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Zt,loadJSON:Zt.fromJSON},cone:{type:"cone",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Yt,loadJSON:Yt.fromJSON},donut:{type:"donut",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["donutRadius",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Wt,loadJSON:Wt.fromJSON},point:{type:"point",params:[],constructor:Qt,loadJSON:Qt.fromJSON},sphere:{type:"sphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Ot,loadJSON:Ot.fromJSON},hemisphere:{type:"hemisphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Kt,loadJSON:Kt.fromJSON},grid:{type:"grid",params:[["width",["number"]],["height",["number"]],["rows",["number"]],["column",["number"]]],constructor:$t,loadJSON:$t.fromJSON},rectangle:{type:"rectangle",params:[["width",["number"]],["height",["number"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:jt,loadJSON:jt.fromJSON}};function us(h,t){return $e[h.type].loadJSON(h,t)}class te{constructor(t){this.color=t,this.type="ColorOverLife"}initialize(t){this.color.startGen(t.memory)}update(t,e){this.color.genColor(t.memory,t.color,t.age/t.life),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON()}}static fromJSON(t){return new te(si(t.color))}clone(){return new te(this.color.clone())}reset(){}}class ee{constructor(t){this.angularVelocity=t,this.type="RotationOverLife"}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){typeof t.rotation=="number"&&(t.rotation+=e*this.angularVelocity.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new ee(A(t.angularVelocity))}frameUpdate(t){}clone(){return new ee(this.angularVelocity.clone())}reset(){}}class ie{constructor(t){this.angularVelocity=t,this.type="Rotation3DOverLife",this.tempQuat=new U,this.tempQuat2=new U}initialize(t){t.rotation instanceof U&&(t.angularVelocity=new U,this.angularVelocity.startGen(t.memory))}update(t,e){t.rotation instanceof U&&(this.angularVelocity.genValue(t.memory,this.tempQuat,e,t.age/t.life),t.rotation.multiply(this.tempQuat))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new ie(zi(t.angularVelocity))}frameUpdate(t){}clone(){return new ie(this.angularVelocity.clone())}reset(){}}class se{initialize(t,e){this.ps=e,this.x.startGen(t.memory),this.y.startGen(t.memory),this.z.startGen(t.memory)}constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="ForceOverLife",this._temp=new S,this._tempScale=new S,this._tempQ=new U}update(t,e){this._temp.set(this.x.genValue(t.memory,t.age/t.life),this.y.genValue(t.memory,t.age/t.life),this.z.genValue(t.memory,t.age/t.life)),this.ps.worldSpace?t.velocity.addScaledVector(this._temp,e):(this._temp.multiply(this._tempScale).applyQuaternion(this._tempQ),t.velocity.addScaledVector(this._temp,e))}toJSON(){return{type:this.type,x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new se(A(t.x),A(t.y),A(t.z))}frameUpdate(t){if(this.ps&&!this.ps.worldSpace){const e=this._temp,i=this._tempQ,s=this._tempScale;this.ps.emitter.matrixWorld.decompose(e,i,s),i.invert(),s.set(1/s.x,1/s.y,1/s.z)}}clone(){return new se(this.x.clone(),this.y.clone(),this.z.clone())}reset(){}}class re{initialize(t){this.size.startGen(t.memory)}constructor(t){this.size=t,this.type="SizeOverLife"}update(t){this.size instanceof St?this.size.genValue(t.memory,t.size,t.age/t.life).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,size:this.size.toJSON()}}static fromJSON(t){return new re(Ce(t.size))}frameUpdate(t){}clone(){return new re(this.size.clone())}reset(){}}class ne{initialize(t){this.speed.startGen(t.memory)}constructor(t){this.speed=t,this.type="SpeedOverLife"}update(t){t.speedModifier=this.speed.genValue(t.memory,t.age/t.life)}toJSON(){return{type:this.type,speed:this.speed.toJSON()}}static fromJSON(t){return new ne(A(t.speed))}frameUpdate(t){}clone(){return new ne(this.speed.clone())}reset(){}}class oe{constructor(t){this.frame=t,this.type="FrameOverLife"}initialize(t){this.frame.startGen(t.memory)}update(t,e){this.frame instanceof qt&&(t.uvTile=this.frame.genValue(t.memory,t.age/t.life))}frameUpdate(t){}toJSON(){return{type:this.type,frame:this.frame.toJSON()}}static fromJSON(t){return new oe(A(t.frame))}clone(){return new oe(this.frame.clone())}reset(){}}class ae{constructor(t,e=new S(0,1,0)){this.orbitSpeed=t,this.axis=e,this.type="OrbitOverLife",this.temp=new S,this.rotation=new U}initialize(t){this.orbitSpeed.startGen(t.memory)}update(t,e){this.temp.copy(t.position).projectOnVector(this.axis),this.rotation.setFromAxisAngle(this.axis,this.orbitSpeed.genValue(t.memory,t.age/t.life)*e),t.position.sub(this.temp),t.position.applyQuaternion(this.rotation),t.position.add(this.temp)}frameUpdate(t){}toJSON(){return{type:this.type,orbitSpeed:this.orbitSpeed.toJSON(),axis:[this.axis.x,this.axis.y,this.axis.z]}}static fromJSON(t){return new ae(A(t.orbitSpeed),t.axis?new S(t.axis[0],t.axis[1],t.axis[2]):void 0)}clone(){return new ae(this.orbitSpeed.clone())}reset(){}}class Xe{constructor(t){this.data=t,this.next=null,this.prev=null}hasPrev(){return this.prev!==null}hasNext(){return this.next!==null}}class ds{constructor(){this.length=0,this.head=this.tail=null}isEmpty(){return this.head===null}clear(){this.length=0,this.head=this.tail=null}front(){return this.head===null?null:this.head.data}back(){return this.tail===null?null:this.tail.data}dequeue(){if(this.head){const t=this.head.data;return this.head=this.head.next,this.head?this.head.prev=null:this.tail=null,this.length--,t}}pop(){if(this.tail){const t=this.tail.data;return this.tail=this.tail.prev,this.tail?this.tail.next=null:this.head=null,this.length--,t}}queue(t){const e=new Xe(t);this.tail||(this.tail=e),this.head&&(this.head.prev=e,e.next=this.head),this.head=e,this.length++}push(t){const e=new Xe(t);this.head||(this.head=e),this.tail&&(this.tail.next=e,e.prev=this.tail),this.tail=e,this.length++}insertBefore(t,e){const i=new Xe(e);i.next=t,i.prev=t.prev,i.prev!==null&&(i.prev.next=i),i.next.prev=i,t==this.head&&(this.head=i),this.length++}remove(t){if(this.head===null||this.tail===null)return;let e=this.head;for(t===this.head.data&&(this.head=this.head.next),t===this.tail.data&&(this.tail=this.tail.prev);e.next!==null&&e.data!==t;)e=e.next;e.data===t&&(e.prev!==null&&(e.prev.next=e.next),e.next!==null&&(e.next.prev=e.prev),this.length--)}*values(){let t=this.head;for(;t!==null;)yield t.data,t=t.next}}class ms{constructor(){this.startSpeed=0,this.startColor=new st,this.startSize=new S(1,1,1),this.position=new S,this.velocity=new S,this.age=0,this.life=1,this.size=new S(1,1,1),this.speedModifier=1,this.rotation=0,this.color=new st,this.uvTile=0,this.memory=[]}get died(){return this.age>=this.life}reset(){this.memory.length=0}}class fs{constructor(t,e,i){this.position=t,this.size=e,this.color=i}}class je{constructor(){this.startSpeed=0,this.startColor=new st,this.startSize=new S(1,1,1),this.position=new S,this.velocity=new S,this.age=0,this.life=1,this.size=new S(1,1,1),this.length=100,this.speedModifier=1,this.color=new st,this.previous=new ds,this.uvTile=0,this.memory=[]}update(){for(this.age<=this.life?this.previous.push(new fs(this.position.clone(),this.size.x,this.color.clone())):this.previous.length>0&&this.previous.dequeue();this.previous.length>this.length;)this.previous.dequeue()}get died(){return this.age>=this.life}reset(){this.memory.length=0,this.previous.clear()}}class he{initialize(t){this.width.startGen(t.memory)}constructor(t){this.width=t,this.type="WidthOverLength"}update(t){if(t instanceof je){const e=t.previous.values();for(let i=0;i<t.previous.length;i++){const s=e.next();s.value.size=this.width.genValue(t.memory,(t.previous.length-i)/t.length)}}}frameUpdate(t){}toJSON(){return{type:this.type,width:this.width.toJSON()}}static fromJSON(t){return new he(A(t.width))}clone(){return new he(this.width.clone())}reset(){}}class le{constructor(t,e){this.direction=t,this.magnitude=e,this.type="ApplyForce",this.memory={data:[],dataCount:0},this.magnitudeValue=this.magnitude.genValue(this.memory)}initialize(t){}update(t,e){t.velocity.addScaledVector(this.direction,this.magnitudeValue*e)}frameUpdate(t){this.magnitudeValue=this.magnitude.genValue(this.memory)}toJSON(){return{type:this.type,direction:[this.direction.x,this.direction.y,this.direction.z],magnitude:this.magnitude.toJSON()}}static fromJSON(t){return new le(new S(t.direction[0],t.direction[1],t.direction[2]),A(t.magnitude??t.force))}clone(){return new le(this.direction.clone(),this.magnitude.clone())}reset(){}}class ce{constructor(t,e){this.center=t,this.magnitude=e,this.type="GravityForce",this.temp=new S}initialize(t){}update(t,e){this.temp.copy(this.center).sub(t.position).normalize(),t.velocity.addScaledVector(this.temp,this.magnitude/t.position.distanceToSquared(this.center)*e)}frameUpdate(t){}toJSON(){return{type:this.type,center:[this.center.x,this.center.y,this.center.z],magnitude:this.magnitude}}static fromJSON(t){return new ce(new S(t.center[0],t.center[1],t.center[2]),t.magnitude)}clone(){return new ce(this.center.clone(),this.magnitude)}reset(){}}class ue{constructor(t){this.angle=t,this.type="ChangeEmitDirection",this._temp=new S,this._q=new U,this.memory={data:[],dataCount:0}}initialize(t){const e=t.velocity.length();e!=0&&(t.velocity.normalize(),t.velocity.x===0&&t.velocity.y===0?this._temp.set(0,t.velocity.z,0):this._temp.set(-t.velocity.y,t.velocity.x,0),this.angle.startGen(this.memory),this._q.setFromAxisAngle(this._temp.normalize(),this.angle.genValue(this.memory)),this._temp.copy(t.velocity),t.velocity.applyQuaternion(this._q),this._q.setFromAxisAngle(this._temp,Math.random()*Math.PI*2),t.velocity.applyQuaternion(this._q),t.velocity.setLength(e))}update(t,e){}frameUpdate(t){}toJSON(){return{type:this.type,angle:this.angle.toJSON()}}static fromJSON(t){return new ue(A(t.angle))}clone(){return new ue(this.angle)}reset(){}}var wt;(function(h){h[h.Death=0]="Death",h[h.Birth=1]="Birth",h[h.Frame=2]="Frame"})(wt||(wt={}));class de{constructor(t,e,i,s=wt.Frame,r=1){this.particleSystem=t,this.useVelocityAsBasis=e,this.subParticleSystem=i,this.mode=s,this.emitProbability=r,this.type="EmitSubParticleSystem",this.q_=new U,this.v_=new S,this.v2_=new S,this.subEmissions=new Array,this.subParticleSystem&&this.subParticleSystem.system&&(this.subParticleSystem.system.onlyUsedByOther=!0)}initialize(t){}update(t,e){this.mode===wt.Frame?this.emit(t,e):this.mode===wt.Birth&&t.age===0?this.emit(t,e):this.mode===wt.Death&&t.age+e>=t.life&&this.emit(t,e)}emit(t,e){if(!this.subParticleSystem||Math.random()>this.emitProbability)return;const i=new ht;this.setMatrixFromParticle(i,t),this.subEmissions.push({burstParticleCount:0,burstParticleIndex:0,isBursting:!1,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,matrix:i,travelDistance:0,particle:t})}frameUpdate(t){if(this.subParticleSystem)for(let e=0;e<this.subEmissions.length;e++)if(this.subEmissions[e].time>=this.subParticleSystem.system.duration)this.subEmissions[e]=this.subEmissions[this.subEmissions.length-1],this.subEmissions.length=this.subEmissions.length-1,e--;else{const i=this.subEmissions[e];i.particle&&i.particle.age<i.particle.life?this.setMatrixFromParticle(i.matrix,i.particle):i.particle=void 0,this.subParticleSystem.system.emit(t,i,i.matrix)}}toJSON(){return{type:this.type,subParticleSystem:this.subParticleSystem?this.subParticleSystem.uuid:"",useVelocityAsBasis:this.useVelocityAsBasis,mode:this.mode,emitProbability:this.emitProbability}}static fromJSON(t,e){return new de(e,t.useVelocityAsBasis,t.subParticleSystem,t.mode,t.emitProbability)}clone(){return new de(this.particleSystem,this.useVelocityAsBasis,this.subParticleSystem,this.mode,this.emitProbability)}reset(){}setMatrixFromParticle(t,e){let i;if(e.rotation===void 0||this.useVelocityAsBasis)if(e.velocity.x===0&&e.velocity.y===0&&(e.velocity.z===1||e.velocity.z===0))t.set(1,0,0,e.position.x,0,1,0,e.position.y,0,0,1,e.position.z,0,0,0,1);else{this.v_.copy(mi).cross(e.velocity),this.v2_.copy(e.velocity).cross(this.v_);const s=this.v_.length(),r=this.v2_.length();t.set(this.v_.x/s,this.v2_.x/r,e.velocity.x,e.position.x,this.v_.y/s,this.v2_.y/r,e.velocity.y,e.position.y,this.v_.z/s,this.v2_.z/r,e.velocity.z,e.position.z,0,0,0,1)}else e.rotation instanceof U?i=e.rotation:(this.q_.setFromAxisAngle(mi,e.rotation),i=this.q_),t.compose(e.position,i,cs);this.particleSystem.worldSpace||t.multiplyMatrices(this.particleSystem.emitter.matrixWorld,t)}}const ps=.5*(Math.sqrt(3)-1),It=(3-Math.sqrt(3))/6,ys=1/3,ct=1/6,gs=(Math.sqrt(5)-1)/4,Z=(5-Math.sqrt(5))/20,H=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),q=new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]);class bi{constructor(t=Math.random){const e=typeof t=="function"?t:Ss(t);this.p=xs(e),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=this.p[i&255],this.permMod12[i]=this.perm[i]%12}noise2D(t,e){const i=this.permMod12,s=this.perm;let r=0,n=0,a=0;const o=(t+e)*ps,l=Math.floor(t+o),c=Math.floor(e+o),d=(l+c)*It,u=l-d,m=c-d,f=t-u,p=e-m;let g,y;f>p?(g=1,y=0):(g=0,y=1);const O=f-g+It,T=p-y+It,w=f-1+2*It,x=p-1+2*It,v=l&255,M=c&255;let N=.5-f*f-p*p;if(N>=0){const P=i[v+s[M]]*3;N*=N,r=N*N*(H[P]*f+H[P+1]*p)}let E=.5-O*O-T*T;if(E>=0){const P=i[v+g+s[M+y]]*3;E*=E,n=E*E*(H[P]*O+H[P+1]*T)}let R=.5-w*w-x*x;if(R>=0){const P=i[v+1+s[M+1]]*3;R*=R,a=R*R*(H[P]*w+H[P+1]*x)}return 70*(r+n+a)}noise3D(t,e,i){const s=this.permMod12,r=this.perm;let n,a,o,l;const c=(t+e+i)*ys,d=Math.floor(t+c),u=Math.floor(e+c),m=Math.floor(i+c),f=(d+u+m)*ct,p=d-f,g=u-f,y=m-f,O=t-p,T=e-g,w=i-y;let x,v,M,N,E,R;O>=T?T>=w?(x=1,v=0,M=0,N=1,E=1,R=0):O>=w?(x=1,v=0,M=0,N=1,E=0,R=1):(x=0,v=0,M=1,N=1,E=0,R=1):T<w?(x=0,v=0,M=1,N=0,E=1,R=1):O<w?(x=0,v=1,M=0,N=0,E=1,R=1):(x=0,v=1,M=0,N=1,E=1,R=0);const P=O-x+ct,G=T-v+ct,Y=w-M+ct,C=O-N+2*ct,b=T-E+2*ct,k=w-R+2*ct,J=O-1+3*ct,X=T-1+3*ct,z=w-1+3*ct,I=d&255,D=u&255,W=m&255;let L=.6-O*O-T*T-w*w;if(L<0)n=0;else{const V=s[I+r[D+r[W]]]*3;L*=L,n=L*L*(H[V]*O+H[V+1]*T+H[V+2]*w)}let rt=.6-P*P-G*G-Y*Y;if(rt<0)a=0;else{const V=s[I+x+r[D+v+r[W+M]]]*3;rt*=rt,a=rt*rt*(H[V]*P+H[V+1]*G+H[V+2]*Y)}let Q=.6-C*C-b*b-k*k;if(Q<0)o=0;else{const V=s[I+N+r[D+E+r[W+R]]]*3;Q*=Q,o=Q*Q*(H[V]*C+H[V+1]*b+H[V+2]*k)}let tt=.6-J*J-X*X-z*z;if(tt<0)l=0;else{const V=s[I+1+r[D+1+r[W+1]]]*3;tt*=tt,l=tt*tt*(H[V]*J+H[V+1]*X+H[V+2]*z)}return 32*(n+a+o+l)}noise4D(t,e,i,s){const r=this.perm;let n,a,o,l,c;const d=(t+e+i+s)*gs,u=Math.floor(t+d),m=Math.floor(e+d),f=Math.floor(i+d),p=Math.floor(s+d),g=(u+m+f+p)*Z,y=u-g,O=m-g,T=f-g,w=p-g,x=t-y,v=e-O,M=i-T,N=s-w;let E=0,R=0,P=0,G=0;x>v?E++:R++,x>M?E++:P++,x>N?E++:G++,v>M?R++:P++,v>N?R++:G++,M>N?P++:G++;const Y=E>=3?1:0,C=R>=3?1:0,b=P>=3?1:0,k=G>=3?1:0,J=E>=2?1:0,X=R>=2?1:0,z=P>=2?1:0,I=G>=2?1:0,D=E>=1?1:0,W=R>=1?1:0,L=P>=1?1:0,rt=G>=1?1:0,Q=x-Y+Z,tt=v-C+Z,V=M-b+Z,K=N-k+Z,et=x-J+2*Z,Mt=v-X+2*Z,vt=M-z+2*Z,nt=N-I+2*Z,lt=x-D+3*Z,Re=v-W+3*Z,Fe=M-L+3*Z,ke=N-rt+3*Z,Ve=x-1+4*Z,Be=v-1+4*Z,Je=M-1+4*Z,Ie=N-1+4*Z,Et=u&255,Ct=m&255,Ut=f&255,Rt=p&255;let Ft=.6-x*x-v*v-M*M-N*N;if(Ft<0)n=0;else{const B=r[Et+r[Ct+r[Ut+r[Rt]]]]%32*4;Ft*=Ft,n=Ft*Ft*(q[B]*x+q[B+1]*v+q[B+2]*M+q[B+3]*N)}let kt=.6-Q*Q-tt*tt-V*V-K*K;if(kt<0)a=0;else{const B=r[Et+Y+r[Ct+C+r[Ut+b+r[Rt+k]]]]%32*4;kt*=kt,a=kt*kt*(q[B]*Q+q[B+1]*tt+q[B+2]*V+q[B+3]*K)}let Vt=.6-et*et-Mt*Mt-vt*vt-nt*nt;if(Vt<0)o=0;else{const B=r[Et+J+r[Ct+X+r[Ut+z+r[Rt+I]]]]%32*4;Vt*=Vt,o=Vt*Vt*(q[B]*et+q[B+1]*Mt+q[B+2]*vt+q[B+3]*nt)}let Bt=.6-lt*lt-Re*Re-Fe*Fe-ke*ke;if(Bt<0)l=0;else{const B=r[Et+D+r[Ct+W+r[Ut+L+r[Rt+rt]]]]%32*4;Bt*=Bt,l=Bt*Bt*(q[B]*lt+q[B+1]*Re+q[B+2]*Fe+q[B+3]*ke)}let Jt=.6-Ve*Ve-Be*Be-Je*Je-Ie*Ie;if(Jt<0)c=0;else{const B=r[Et+1+r[Ct+1+r[Ut+1+r[Rt+1]]]]%32*4;Jt*=Jt,c=Jt*Jt*(q[B]*Ve+q[B+1]*Be+q[B+2]*Je+q[B+3]*Ie)}return 27*(n+a+o+l+c)}}function xs(h){const t=new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let e=0;e<255;e++){const i=e+~~(h()*(256-e)),s=t[e];t[e]=t[i],t[i]=s}return t}function Ss(h){let t=0,e=0,i=0,s=1;const r=Ms();return t=r(" "),e=r(" "),i=r(" "),t-=r(h),t<0&&(t+=1),e-=r(h),e<0&&(e+=1),i-=r(h),i<0&&(i+=1),function(){const n=2091639*t+s*23283064365386963e-26;return t=e,e=i,i=n-(s=n|0)}}function Ms(){let h=4022871197;return function(t){t=t.toString();for(let e=0;e<t.length;e++){h+=t.charCodeAt(e);let i=.02519603282416938*h;h=i>>>0,i-=h,i*=h,h=i>>>0,i-=h,h+=i*4294967296}return(h>>>0)*23283064365386963e-26}}class me{constructor(t,e,i,s){this.scale=t,this.octaves=e,this.velocityMultiplier=i,this.timeScale=s,this.type="TurbulenceField",this.generator=new bi,this.timeOffset=new S,this.temp=new S,this.temp2=new S,this.timeOffset.x=Math.random()/this.scale.x*this.timeScale.x,this.timeOffset.y=Math.random()/this.scale.y*this.timeScale.y,this.timeOffset.z=Math.random()/this.scale.z*this.timeScale.z}initialize(t){}update(t,e){const i=t.position.x/this.scale.x,s=t.position.y/this.scale.y,r=t.position.z/this.scale.z;this.temp.set(0,0,0);let n=1;for(let a=0;a<this.octaves;a++)this.temp2.set(this.generator.noise4D(i*n,s*n,r*n,this.timeOffset.x*n)/n,this.generator.noise4D(i*n,s*n,r*n,this.timeOffset.y*n)/n,this.generator.noise4D(i*n,s*n,r*n,this.timeOffset.z*n)/n),this.temp.add(this.temp2),n*=2;this.temp.multiply(this.velocityMultiplier),t.velocity.addScaledVector(this.temp,e)}toJSON(){return{type:this.type,scale:[this.scale.x,this.scale.y,this.scale.z],octaves:this.octaves,velocityMultiplier:[this.velocityMultiplier.x,this.velocityMultiplier.y,this.velocityMultiplier.z],timeScale:[this.timeScale.x,this.timeScale.y,this.timeScale.z]}}frameUpdate(t){this.timeOffset.x+=t*this.timeScale.x,this.timeOffset.y+=t*this.timeScale.y,this.timeOffset.z+=t*this.timeScale.z}static fromJSON(t){return new me(new S(t.scale[0],t.scale[1],t.scale[2]),t.octaves,new S(t.velocityMultiplier[0],t.velocityMultiplier[1],t.velocityMultiplier[2]),new S(t.timeScale[0],t.timeScale[1],t.timeScale[2]))}clone(){return new me(this.scale.clone(),this.octaves,this.velocityMultiplier.clone(),this.timeScale.clone())}reset(){}}const ut=[],He=new S,Ye=new U;class fe{constructor(t,e,i=new F(1),s=new F(0)){if(this.frequency=t,this.power=e,this.positionAmount=i,this.rotationAmount=s,this.type="Noise",this.duration=0,ut.length===0)for(let r=0;r<100;r++)ut.push(new bi)}initialize(t){t.lastPosNoise=new S,typeof t.rotation=="number"?t.lastRotNoise=0:t.lastRotNoise=new U,t.generatorIndex=[be(0,100),be(0,100),be(0,100),be(0,100)],this.positionAmount.startGen(t.memory),this.rotationAmount.startGen(t.memory),this.frequency.startGen(t.memory),this.power.startGen(t.memory)}update(t,e){let i=this.frequency.genValue(t.memory,t.age/t.life),s=this.power.genValue(t.memory,t.age/t.life),r=this.positionAmount.genValue(t.memory,t.age/t.life),n=this.rotationAmount.genValue(t.memory,t.age/t.life);r>0&&t.lastPosNoise!==void 0&&(t.position.sub(t.lastPosNoise),He.set(ut[t.generatorIndex[0]].noise2D(0,t.age*i)*s*r,ut[t.generatorIndex[1]].noise2D(0,t.age*i)*s*r,ut[t.generatorIndex[2]].noise2D(0,t.age*i)*s*r),t.position.add(He),t.lastPosNoise.copy(He)),n>0&&t.lastRotNoise!==void 0&&(typeof t.rotation=="number"?(t.rotation-=t.lastRotNoise,t.rotation+=ut[t.generatorIndex[3]].noise2D(0,t.age*i)*Math.PI*s*n):(t.lastRotNoise.invert(),t.rotation.multiply(t.lastRotNoise),Ye.set(ut[t.generatorIndex[0]].noise2D(0,t.age*i)*s*n,ut[t.generatorIndex[1]].noise2D(0,t.age*i)*s*n,ut[t.generatorIndex[2]].noise2D(0,t.age*i)*s*n,ut[t.generatorIndex[3]].noise2D(0,t.age*i)*s*n).normalize(),t.rotation.multiply(Ye),t.lastRotNoise.copy(Ye)))}toJSON(){return{type:this.type,frequency:this.frequency.toJSON(),power:this.power.toJSON(),positionAmount:this.positionAmount.toJSON(),rotationAmount:this.rotationAmount.toJSON()}}frameUpdate(t){this.duration+=t}static fromJSON(t){return new fe(A(t.frequency),A(t.power),A(t.positionAmount),A(t.rotationAmount))}clone(){return new fe(this.frequency.clone(),this.power.clone(),this.positionAmount.clone(),this.rotationAmount.clone())}reset(){}}class pe{constructor(t,e){this.color=t,this.speedRange=e,this.type="ColorBySpeed"}initialize(t){this.color.startGen(t.memory)}update(t,e){const i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.color.genColor(t.memory,t.color,i),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new pe(si(t.color),xt.fromJSON(t.speedRange))}clone(){return new pe(this.color.clone(),this.speedRange.clone())}reset(){}}class ye{initialize(t){this.size.startGen(t.memory)}constructor(t,e){this.size=t,this.speedRange=e,this.type="SizeBySpeed"}update(t){const e=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.size instanceof St?this.size.genValue(t.memory,t.size,e).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,e))}toJSON(){return{type:this.type,size:this.size.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new ye(Ce(t.size),xt.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new ye(this.size.clone(),this.speedRange.clone())}reset(){}}class ge{constructor(t,e){this.angularVelocity=t,this.speedRange=e,this.type="RotationBySpeed",this.tempQuat=new U}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){if(typeof t.rotation=="number"){const i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);t.rotation+=e*this.angularVelocity.genValue(t.memory,i)}}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new ge(A(t.angularVelocity),xt.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new ge(this.angularVelocity.clone(),this.speedRange.clone())}reset(){}}class xe{initialize(t){this.speed.startGen(t.memory)}constructor(t,e){this.speed=t,this.dampen=e,this.type="LimitSpeedOverLife"}update(t,e){let i=t.velocity.length(),s=this.speed.genValue(t.memory,t.age/t.life);if(i>s){const r=(i-s)/i;t.velocity.multiplyScalar(1-r*this.dampen*e*20)}}toJSON(){return{type:this.type,speed:this.speed.toJSON(),dampen:this.dampen}}static fromJSON(t){return new xe(A(t.speed),t.dampen)}frameUpdate(t){}clone(){return new xe(this.speed.clone(),this.dampen)}reset(){}}const Ue={ApplyForce:{type:"ApplyForce",constructor:le,params:[["direction",["vec3"]],["magnitude",["value"]]],loadJSON:le.fromJSON},Noise:{type:"Noise",constructor:fe,params:[["frequency",["value"]],["power",["value"]],["positionAmount",["value"]],["rotationAmount",["value"]]],loadJSON:fe.fromJSON},TurbulenceField:{type:"TurbulenceField",constructor:me,params:[["scale",["vec3"]],["octaves",["number"]],["velocityMultiplier",["vec3"]],["timeScale",["vec3"]]],loadJSON:me.fromJSON},GravityForce:{type:"GravityForce",constructor:ce,params:[["center",["vec3"]],["magnitude",["number"]]],loadJSON:ce.fromJSON},ColorOverLife:{type:"ColorOverLife",constructor:te,params:[["color",["colorFunc"]]],loadJSON:te.fromJSON},RotationOverLife:{type:"RotationOverLife",constructor:ee,params:[["angularVelocity",["value","valueFunc"]]],loadJSON:ee.fromJSON},Rotation3DOverLife:{type:"Rotation3DOverLife",constructor:ie,params:[["angularVelocity",["rotationFunc"]]],loadJSON:ie.fromJSON},SizeOverLife:{type:"SizeOverLife",constructor:re,params:[["size",["value","valueFunc","vec3Func"]]],loadJSON:re.fromJSON},ColorBySpeed:{type:"ColorBySpeed",constructor:pe,params:[["color",["colorFunc"]],["speedRange",["range"]]],loadJSON:pe.fromJSON},RotationBySpeed:{type:"RotationBySpeed",constructor:ge,params:[["angularVelocity",["value","valueFunc"]],["speedRange",["range"]]],loadJSON:ge.fromJSON},SizeBySpeed:{type:"SizeBySpeed",constructor:ye,params:[["size",["value","valueFunc","vec3Func"]],["speedRange",["range"]]],loadJSON:ye.fromJSON},SpeedOverLife:{type:"SpeedOverLife",constructor:ne,params:[["speed",["value","valueFunc"]]],loadJSON:ne.fromJSON},FrameOverLife:{type:"FrameOverLife",constructor:oe,params:[["frame",["value","valueFunc"]]],loadJSON:oe.fromJSON},ForceOverLife:{type:"ForceOverLife",constructor:se,params:[["x",["value","valueFunc"]],["y",["value","valueFunc"]],["z",["value","valueFunc"]]],loadJSON:se.fromJSON},OrbitOverLife:{type:"OrbitOverLife",constructor:ae,params:[["orbitSpeed",["value","valueFunc"]],["axis",["vec3"]]],loadJSON:ae.fromJSON},WidthOverLength:{type:"WidthOverLength",constructor:he,params:[["width",["value","valueFunc"]]],loadJSON:he.fromJSON},ChangeEmitDirection:{type:"ChangeEmitDirection",constructor:ue,params:[["angle",["value"]]],loadJSON:ue.fromJSON},EmitSubParticleSystem:{type:"EmitSubParticleSystem",constructor:de,params:[["particleSystem",["self"]],["useVelocityAsBasis",["boolean"]],["subParticleSystem",["particleSystem"]],["mode",["number"]],["emitProbability",["number"]]],loadJSON:de.fromJSON},LimitSpeedOverLife:{type:"LimitSpeedOverLife",constructor:xe,params:[["speed",["value","valueFunc"]],["dampen",["number"]]],loadJSON:xe.fromJSON}};function vs(h,t){return Ue[h.type]?Ue[h.type].loadJSON(h,t):null}const _s=[];function ws(h){if(!_s.find(e=>e.id===h.id)){for(const e of h.emitterShapes)$e[e.type]||($e[e.type]=e);for(const e of h.behaviors)Ue[e.type]||(Ue[e.type]=e)}}class Se{get geometry(){return this._geometry}set geometry(t){if(this._geometry=t,t===void 0||typeof t=="string")return;const e=new Bi;this._triangleIndexToArea.length=0;let i=0;if(!t.getIndex())return;const s=t.getIndex().array,r=s.length/3;this._triangleIndexToArea.push(0);for(let n=0;n<r;n++)e.setFromAttributeAndIndices(t.getAttribute("position"),s[n*3],s[n*3+1],s[n*3+2]),i+=e.getArea(),this._triangleIndexToArea.push(i);t.userData.triangleIndexToArea=this._triangleIndexToArea}constructor(t){this.type="mesh_surface",this._triangleIndexToArea=[],this._tempA=new Le,this._tempB=new Le,this._tempC=new Le,t&&(this.geometry=t)}initialize(t){const e=this._geometry;if(!e||e.getIndex()===null){t.position.set(0,0,0),t.velocity.set(0,0,1).multiplyScalar(t.startSpeed);return}const i=this._triangleIndexToArea.length-1;let s=0,r=i;const n=Math.random()*this._triangleIndexToArea[i];for(;s+1<r;){const m=Math.floor((s+r)/2);n<this._triangleIndexToArea[m]?r=m:s=m}let a=Math.random(),o=Math.random();a+o>1&&(a=1-a,o=1-o);const l=e.getIndex().array[s*3],c=e.getIndex().array[s*3+1],d=e.getIndex().array[s*3+2],u=e.getAttribute("position");this._tempA.fromBufferAttribute(u,l),this._tempB.fromBufferAttribute(u,c),this._tempC.fromBufferAttribute(u,d),this._tempB.sub(this._tempA),this._tempC.sub(this._tempA),this._tempA.addScaledVector(this._tempB,a).addScaledVector(this._tempC,o),t.position.copy(this._tempA),this._tempA.copy(this._tempB).cross(this._tempC).normalize(),t.velocity.copy(this._tempA).normalize().multiplyScalar(t.startSpeed)}toJSON(){return{type:"mesh_surface",mesh:this._geometry?this._geometry.uuid:""}}static fromJSON(t,e){return new Se(e.geometries[t.geometry])}clone(){return new Se(this._geometry)}update(t,e){}}const zs={id:"three.quarks",emitterShapes:[{type:"mesh_surface",params:[["geometry",["geometry"]]],constructor:Se,loadJSON:Se.fromJSON}],behaviors:[]};var bs=`
#ifdef SOFT_PARTICLES

    /* #ifdef LOGDEPTH
    float distSample = linearize_depth_log(sampleDepth, near, far);
    #else
    float distSample = ortho ? linearize_depth_ortho(sampleDepth, near, far) : linearize_depth(sampleDepth, near, far);
    #endif */

    vec2 p2 = projPosition.xy / projPosition.w;
    
    p2 = 0.5 * p2 + 0.5;

    float readDepth = texture2D(depthTexture, p2.xy).r;
    float viewDepth = linearize_depth(readDepth);

    float softParticlesFade = saturate(SOFT_INV_FADE_DISTANCE * ((viewDepth - SOFT_NEAR_FADE) - linearDepth));
    
    gl_FragColor *= softParticlesFade;

    //gl_FragColor = vec4(softParticlesFade , 0, 0, 1);
#endif
`,Ts=`
#ifdef SOFT_PARTICLES

    uniform sampler2D depthTexture;
    uniform vec4 projParams;
    uniform vec2 softParams;

    varying vec4 projPosition;
    varying float linearDepth;

    #define SOFT_NEAR_FADE softParams.x
    #define SOFT_INV_FADE_DISTANCE softParams.y

    #define zNear projParams.x
    #define zFar projParams.y

    float linearize_depth(float d)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }

#endif
`,Os=`
#ifdef SOFT_PARTICLES
    varying vec4 projPosition;
    varying float linearDepth;
#endif
`,Ns=`
#ifdef SOFT_PARTICLES
    projPosition = gl_Position;
    linearDepth = -mvPosition.z;
#endif
`,As=`
#ifdef USE_MAP
    vec4 texelColor = texture2D( map, vUv);
    #ifdef TILE_BLEND
        texelColor = mix( texelColor, texture2D( map, vUvNext ), vUvBlend );
    #endif
    diffuseColor *= texelColor;
#endif
`,Ps=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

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

#endif
`,Es=`
#ifdef UV_TILE
    attribute float uvTile;
    uniform vec2 tileCount;
    
    mat3 makeTileTransform(float uvTile) {
        float col = mod(uvTile, tileCount.x);
        float row = (tileCount.y - floor(uvTile / tileCount.x) - 1.0);
        
        return mat3(
          1.0 / tileCount.x, 0.0, 0.0,
          0.0, 1.0 / tileCount.y, 0.0, 
          col / tileCount.x, row / tileCount.y, 1.0);
    }
#else
    mat3 makeTileTransform(float uvTile) {
        return mat3(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
    }
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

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

#endif
`,Cs=`
#ifdef UV_TILE
    mat3 tileTransform = makeTileTransform(floor(uvTile));
    #ifdef TILE_BLEND
        mat3 nextTileTransform = makeTileTransform(ceil(uvTile));
        vUvBlend = fract(uvTile);
    #endif
#else
    mat3 tileTransform = makeTileTransform(0.0);
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

vUv = (tileTransform *vec3( uv, 1 )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vUvNext = (nextTileTransform *vec3( uv, 1 )).xy;
#endif

#endif
#ifdef USE_MAP

vMapUv = ( tileTransform * (mapTransform * vec3( MAP_UV, 1 ) )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vMapUvNext = (nextTileTransform * (mapTransform * vec3( MAP_UV, 1 ))).xy;
#endif

#endif
#ifdef USE_ALPHAMAP

vAlphaMapUv = ( tileTransform * (alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) )).xy;
    
#endif
#ifdef USE_LIGHTMAP

vLightMapUv = ( tileTransform * (lightMapTransform * vec3( LIGHTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_AOMAP

vAoMapUv = ( tileTransform * (aoMapTransform * vec3( AOMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_BUMPMAP

vBumpMapUv = ( tileTransform * (bumpMapTransform * vec3( BUMPMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_NORMALMAP

vNormalMapUv = ( tileTransform * (normalMapTransform * vec3( NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

vDisplacementMapUv = ( tileTransform * (displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_EMISSIVEMAP

vEmissiveMapUv = ( tileTransform * (emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_METALNESSMAP

vMetalnessMapUv = ( tileTransform * (metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ROUGHNESSMAP

vRoughnessMapUv = ( tileTransform * (roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ANISOTROPYMAP

vAnisotropyMapUv = ( tileTransform * (anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOATMAP

vClearcoatMapUv = ( tileTransform * (clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

vClearcoatNormalMapUv = ( tileTransform * (clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

vClearcoatRoughnessMapUv = ( tileTransform * (clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

vIridescenceMapUv = ( tileTransform * (iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

vIridescenceThicknessMapUv = ( tileTransform * (iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

vSheenColorMapUv = ( tileTransform * (sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

vSheenRoughnessMapUv = ( tileTransform * (sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULARMAP

vSpecularMapUv = ( tileTransform * (specularMapTransform * vec3( SPECULARMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

vSpecularColorMapUv = ( tileTransform * (specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

vSpecularIntensityMapUv = ( tileTransform * (specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

vTransmissionMapUv = ( tileTransform * transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_THICKNESSMAP

vThicknessMapUv = ( tileTransform * thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) )).xy;

#endif

`;function Us(){const h=Ni;h&&(h.tile_pars_vertex=Es,h.tile_vertex=Cs,h.tile_pars_fragment=Ps,h.tile_fragment=As,h.soft_pars_vertex=Os,h.soft_vertex=Ns,h.soft_pars_fragment=Ts,h.soft_fragment=bs)}class Rs extends gi{constructor(t){super(),this.type="ParticleEmitter",this.system=t}clone(){const t=this.system.clone();return t.emitter.copy(this,!0),t.emitter}dispose(){}extractFromCache(t){const e=[];for(const i in t){const s=t[i];delete s.metadata,e.push(s)}return e}toJSON(t,e={}){const i=this.children;this.children=this.children.filter(r=>r.type!=="ParticleSystemPreview");const s=super.toJSON(t);return this.children=i,this.system!==null&&(s.object.ps=this.system.toJSON(t,e)),s}}var _;(function(h){h[h.BillBoard=0]="BillBoard",h[h.StretchedBillBoard=1]="StretchedBillBoard",h[h.Mesh=2]="Mesh",h[h.Trail=3]="Trail",h[h.HorizontalBillBoard=4]="HorizontalBillBoard",h[h.VerticalBillBoard=5]="VerticalBillBoard"})(_||(_={}));class Ti extends Vi{constructor(t){super(),this.type="VFXBatch",this.visibleSystems_=[],this.maxParticles=1e3,this.systems=new Set;const e=new Ne;e.mask=t.layers.mask;const i=t.material.clone();i.defines={},Object.assign(i.defines,t.material.defines),this.settings={instancingGeometry:t.instancingGeometry,renderMode:t.renderMode,renderOrder:t.renderOrder,material:i,uTileCount:t.uTileCount,vTileCount:t.vTileCount,blendTiles:t.blendTiles,softParticles:t.softParticles,softNearFade:t.softNearFade,softFarFade:t.softFarFade,layers:e},this.frustumCulled=!1,this.renderOrder=this.settings.renderOrder}addSystem(t){this.systems.add(t)}removeSystem(t){this.systems.delete(t)}applyDepthTexture(t){const e=this.material.uniforms.depthTexture;e&&e.value!==t&&(e.value=t,this.material.needsUpdate=!0)}getVisibleSystems(){return Array.from(this.systems).filter(t=>t.emitter.visible)}collectVisibleSystems(){const t=this.visibleSystems_;t.length=0;for(const e of this.systems)e.emitter.visible&&t.push(e);return t}}const Fs=new S(0,0,1),Ze=new U,ks=new S,Vs=new S;new S;const fi=60,Te=new Ai(1,1,1,1);class ti{set time(t){this.emissionState.time=t}get time(){return this.emissionState.time}get layers(){return this.rendererSettings.layers}get texture(){return this.rendererSettings.material.map}set texture(t){this.rendererSettings.material.map=t,this.neededToUpdateRender=!0}get material(){return this.rendererSettings.material}set material(t){this.rendererSettings.material=t,this.neededToUpdateRender=!0}get uTileCount(){return this.rendererSettings.uTileCount}set uTileCount(t){this.rendererSettings.uTileCount=t,this.neededToUpdateRender=!0}get vTileCount(){return this.rendererSettings.vTileCount}set vTileCount(t){this.rendererSettings.vTileCount=t,this.neededToUpdateRender=!0}get blendTiles(){return this.rendererSettings.blendTiles}set blendTiles(t){this.rendererSettings.blendTiles=t,this.neededToUpdateRender=!0}get softParticles(){return this.rendererSettings.softParticles}set softParticles(t){this.rendererSettings.softParticles=t,this.neededToUpdateRender=!0}get softNearFade(){return this.rendererSettings.softNearFade}set softNearFade(t){this.rendererSettings.softNearFade=t,this.neededToUpdateRender=!0}get softFarFade(){return this.rendererSettings.softFarFade}set softFarFade(t){this.rendererSettings.softFarFade=t,this.neededToUpdateRender=!0}get instancingGeometry(){return this.rendererSettings.instancingGeometry}set instancingGeometry(t){this.restart(),this.particles.length=0,this.rendererSettings.instancingGeometry=t,this.neededToUpdateRender=!0}get renderMode(){return this.rendererSettings.renderMode}set renderMode(t){if(this.rendererSettings.renderMode!==t){let e=!1;switch(this.rendererSettings.renderMode===_.Trail&&(e=!0),this.rendererSettings.renderMode===_.Mesh&&(this.startRotation=new F(0)),t){case _.Trail:this.rendererEmitterSettings={startLength:new F(30),followLocalOrigin:!1},e=!0;break;case _.Mesh:this.rendererEmitterSettings={geometry:Te},this.startRotation=new Ht(new S(0,1,0),new F(0));break;case _.StretchedBillBoard:this.rendererEmitterSettings={speedFactor:0,lengthFactor:2},this.rendererSettings.instancingGeometry=Te;break;case _.BillBoard:case _.VerticalBillBoard:case _.HorizontalBillBoard:this.rendererEmitterSettings={},this.rendererSettings.instancingGeometry=Te;break}this.rendererSettings.renderMode=t,e&&(this.restart(),this.particles.length=0),this.neededToUpdateRender=!0}}get renderOrder(){return this.rendererSettings.renderOrder}set renderOrder(t){this.rendererSettings.renderOrder=t,this.neededToUpdateRender=!0}get blending(){return this.rendererSettings.material.blending}set blending(t){this.rendererSettings.material.blending=t,this.neededToUpdateRender=!0}constructor(t){if(this.temp=new S,this.travelDistance=0,this.normalMatrix=new mt,this.memory=[],this.listeners={},this.firstTimeUpdate=!0,this.autoDestroy=t.autoDestroy===void 0?!1:t.autoDestroy,this.duration=t.duration??1,this.looping=t.looping===void 0?!0:t.looping,this.prewarm=t.prewarm===void 0?!1:t.prewarm,this.startLife=t.startLife??new F(5),this.startSpeed=t.startSpeed??new F(0),this.startRotation=t.startRotation??new F(0),this.startSize=t.startSize??new F(1),this.startColor=t.startColor??new Tt(new st(1,1,1,1)),this.emissionOverTime=t.emissionOverTime??new F(10),this.emissionOverDistance=t.emissionOverDistance??new F(0),this.emissionBursts=t.emissionBursts??[],this.onlyUsedByOther=t.onlyUsedByOther??!1,this.emitterShape=t.shape??new Ot,this.behaviors=t.behaviors??new Array,this.worldSpace=t.worldSpace??!1,this.rendererEmitterSettings=t.rendererEmitterSettings??{},t.renderMode===_.StretchedBillBoard){const e=this.rendererEmitterSettings;t.speedFactor!==void 0&&(e.speedFactor=t.speedFactor),e.speedFactor=e.speedFactor??0,e.lengthFactor=e.lengthFactor??0}this.rendererSettings={instancingGeometry:t.instancingGeometry??Te,renderMode:t.renderMode??_.BillBoard,renderOrder:t.renderOrder??0,material:t.material,uTileCount:t.uTileCount??1,vTileCount:t.vTileCount??1,blendTiles:t.blendTiles??!1,softParticles:t.softParticles??!1,softNearFade:t.softNearFade??0,softFarFade:t.softFarFade??0,layers:t.layers??new Ne},this.neededToUpdateRender=!0,this.particles=new Array,this.startTileIndex=t.startTileIndex||new F(0),this.emitter=new Rs(this),this.paused=!1,this.particleNum=0,this.emissionState={isBursting:!1,burstParticleIndex:0,burstParticleCount:0,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,travelDistance:0},this.emissionBursts.forEach(e=>e.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1}pause(){this.paused=!0}play(){this.paused=!1}stop(){this.restart(),this.pause()}spawn(t,e,i){Ze.setFromRotationMatrix(i);const s=ks,r=Ze,n=Vs;i.decompose(s,r,n);for(let a=0;a<t;a++){for(e.burstParticleIndex=a,this.particleNum++;this.particles.length<this.particleNum;)this.rendererSettings.renderMode===_.Trail?this.particles.push(new je):this.particles.push(new ms);const o=this.particles[this.particleNum-1];if(o.reset(),o.speedModifier=1,this.startColor.startGen(o.memory),this.startColor.genColor(o.memory,o.startColor,this.emissionState.time),o.color.copy(o.startColor),this.startSpeed.startGen(o.memory),o.startSpeed=this.startSpeed.genValue(o.memory,e.time/this.duration),this.startLife.startGen(o.memory),o.life=this.startLife.genValue(o.memory,e.time/this.duration),o.age=0,this.startSize.startGen(o.memory),this.startSize.type==="vec3function")this.startSize.genValue(o.memory,o.startSize,e.time/this.duration);else{const l=this.startSize.genValue(o.memory,e.time/this.duration);o.startSize.set(l,l,l)}if(this.startTileIndex.startGen(o.memory),o.uvTile=this.startTileIndex.genValue(o.memory),o.size.copy(o.startSize),this.rendererSettings.renderMode===_.Mesh||this.rendererSettings.renderMode===_.BillBoard||this.rendererSettings.renderMode===_.VerticalBillBoard||this.rendererSettings.renderMode===_.HorizontalBillBoard||this.rendererSettings.renderMode===_.StretchedBillBoard){const l=o;this.startRotation.startGen(o.memory),this.rendererSettings.renderMode===_.Mesh?(l.rotation instanceof U||(l.rotation=new U),this.startRotation.type==="rotation"?this.startRotation.genValue(o.memory,l.rotation,1,e.time/this.duration):l.rotation.setFromAxisAngle(Fs,this.startRotation.genValue(l.memory,e.time/this.duration))):this.startRotation.type==="rotation"?l.rotation=0:l.rotation=this.startRotation.genValue(l.memory,e.time/this.duration)}else if(this.rendererSettings.renderMode===_.Trail){const l=o;this.rendererEmitterSettings.startLength.startGen(l.memory),l.length=this.rendererEmitterSettings.startLength.genValue(l.memory,e.time/this.duration)}if(this.emitterShape.initialize(o,e),this.rendererSettings.renderMode===_.Trail&&this.rendererEmitterSettings.followLocalOrigin){const l=o;l.localPosition=new S().copy(l.position)}this.worldSpace?(o.position.applyMatrix4(i),o.startSize.multiply(n).abs(),o.size.copy(o.startSize),o.velocity.multiply(n).applyMatrix3(this.normalMatrix),o.rotation&&o.rotation instanceof U&&o.rotation.multiplyQuaternions(Ze,o.rotation)):this.onlyUsedByOther&&(o.parentMatrix=i);for(let l=0;l<this.behaviors.length;l++)this.behaviors[l].initialize(o,this)}}endEmit(){this.emitEnded=!0,this.autoDestroy&&(this.markForDestroy=!0),this.fire({type:"emitEnd",particleSystem:this})}dispose(){this._renderer&&this._renderer.deleteSystem(this),this.emitter.dispose(),this.emitter.parent&&this.emitter.parent.remove(this.emitter),this.fire({type:"destroy",particleSystem:this})}restart(){this.memory.length=0,this.paused=!1,this.particleNum=0,this.emissionState.isBursting=!1,this.emissionState.burstIndex=0,this.emissionState.burstWaveIndex=0,this.emissionState.time=0,this.emissionState.waitEmiting=0,this.behaviors.forEach(t=>{t.reset()}),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1,this.emissionBursts.forEach(t=>t.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory)}update(t){if(this.paused)return;let e=this.emitter;for(;e.parent;)e=e.parent;if(e.type!=="Scene"){this.dispose();return}if(this.firstTimeUpdate&&(this.firstTimeUpdate=!1,this.emitter.updateWorldMatrix(!0,!1)),this.emitEnded&&this.particleNum===0){this.markForDestroy&&this.emitter.parent&&this.dispose();return}if(this.looping&&this.prewarm&&!this.prewarmed){this.prewarmed=!0;for(let i=0;i<this.duration*fi;i++)this.update(1/fi)}t>.1&&(t=.1),this.neededToUpdateRender&&(this._renderer&&this._renderer.updateSystem(this),this.neededToUpdateRender=!1),this.onlyUsedByOther||this.emit(t,this.emissionState,this.emitter.matrixWorld),this.emitterShape.update(this,t);for(let i=0;i<this.behaviors.length;i++){this.behaviors[i].frameUpdate(t);for(let s=0;s<this.particleNum;s++)this.particles[s].died||this.behaviors[i].update(this.particles[s],t)}for(let i=0;i<this.particleNum;i++)this.rendererEmitterSettings.followLocalOrigin&&this.particles[i].localPosition?(this.particles[i].position.copy(this.particles[i].localPosition),this.particles[i].parentMatrix?this.particles[i].position.applyMatrix4(this.particles[i].parentMatrix):this.particles[i].position.applyMatrix4(this.emitter.matrixWorld)):this.particles[i].position.addScaledVector(this.particles[i].velocity,t*this.particles[i].speedModifier),this.particles[i].age+=t;if(this.rendererSettings.renderMode===_.Trail)for(let i=0;i<this.particleNum;i++)this.particles[i].update();for(let i=0;i<this.particleNum;i++){const s=this.particles[i];s.died&&(!(s instanceof je)||s.previous.length===0)&&(this.particles[i]=this.particles[this.particleNum-1],this.particles[this.particleNum-1]=s,this.particleNum--,i--,this.fire({type:"particleDied",particleSystem:this,particle:s}))}}emit(t,e,i){e.time>this.duration&&(this.looping?(e.time-=this.duration,e.burstIndex=0,this.behaviors.forEach(r=>{r.reset()})):!this.emitEnded&&!this.onlyUsedByOther&&this.endEmit()),this.normalMatrix.getNormalMatrix(i);const s=Math.ceil(e.waitEmiting);for(this.spawn(s,e,i),e.waitEmiting-=s;e.burstIndex<this.emissionBursts.length&&this.emissionBursts[e.burstIndex].time<=e.time;){if(Math.random()<this.emissionBursts[e.burstIndex].probability){const r=this.emissionBursts[e.burstIndex].count.genValue(this.memory,this.time);e.isBursting=!0,e.burstParticleCount=r,this.spawn(r,e,i),e.isBursting=!1}e.burstIndex++}if(!this.emitEnded&&(e.waitEmiting+=t*this.emissionOverTime.genValue(this.memory,e.time/this.duration),e.previousWorldPos!=null)){this.temp.set(i.elements[12],i.elements[13],i.elements[14]),e.travelDistance+=e.previousWorldPos.distanceTo(this.temp);const r=this.emissionOverDistance.genValue(this.memory,e.time/this.duration);if(e.travelDistance*r>0){const n=Math.floor(e.travelDistance*r);e.travelDistance-=n/r,e.waitEmiting+=n}}e.previousWorldPos===void 0&&(e.previousWorldPos=new S),e.previousWorldPos.set(i.elements[12],i.elements[13],i.elements[14]),e.time+=t}toJSON(t,e={}){if((t===void 0||typeof t=="string")&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}}),t.materials[this.rendererSettings.material.uuid]=this.rendererSettings.material.toJSON(t),e.useUrlForImage&&this.texture?.source!==void 0){const n=this.texture.source;t.images[n.uuid]={uuid:n.uuid,url:this.texture.image.url}}let s;this.renderMode===_.Trail?s={startLength:this.rendererEmitterSettings.startLength.toJSON(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===_.Mesh?s={}:this.renderMode===_.StretchedBillBoard?s={speedFactor:this.rendererEmitterSettings.speedFactor,lengthFactor:this.rendererEmitterSettings.lengthFactor}:s={};const r=this.rendererSettings.instancingGeometry;return t.geometries&&!t.geometries[r.uuid]&&(t.geometries[r.uuid]=r.toJSON()),{version:"3.0",autoDestroy:this.autoDestroy,looping:this.looping,prewarm:this.prewarm,duration:this.duration,shape:this.emitterShape.toJSON(),startLife:this.startLife.toJSON(),startSpeed:this.startSpeed.toJSON(),startRotation:this.startRotation.toJSON(),startSize:this.startSize.toJSON(),startColor:this.startColor.toJSON(),emissionOverTime:this.emissionOverTime.toJSON(),emissionOverDistance:this.emissionOverDistance.toJSON(),emissionBursts:this.emissionBursts.map(n=>({time:n.time,count:n.count.toJSON(),probability:n.probability,interval:n.interval,cycle:n.cycle})),onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry.uuid,renderOrder:this.renderOrder,renderMode:this.renderMode,rendererEmitterSettings:s,material:this.rendererSettings.material.uuid,layers:this.layers.mask,startTileIndex:this.startTileIndex.toJSON(),uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.rendererSettings.softParticles,softFarFade:this.rendererSettings.softFarFade,softNearFade:this.rendererSettings.softNearFade,behaviors:this.behaviors.map(n=>n.toJSON()),worldSpace:this.worldSpace}}static fromJSON(t,e,i){const s=us(t.shape,e);let r;if(t.renderMode===_.Trail){const o=t.rendererEmitterSettings;r={startLength:o.startLength!=null?A(o.startLength):new F(30),followLocalOrigin:o.followLocalOrigin}}else t.renderMode===_.Mesh?r={}:t.renderMode===_.StretchedBillBoard?(r=t.rendererEmitterSettings,t.speedFactor!=null&&(r.speedFactor=t.speedFactor)):r={};const n=new Ne;t.layers&&(n.mask=t.layers);const a=new ti({autoDestroy:t.autoDestroy,looping:t.looping,prewarm:t.prewarm,duration:t.duration,shape:s,startLife:A(t.startLife),startSpeed:A(t.startSpeed),startRotation:Ce(t.startRotation),startSize:Ce(t.startSize),startColor:si(t.startColor),emissionOverTime:A(t.emissionOverTime),emissionOverDistance:A(t.emissionOverDistance),emissionBursts:t.emissionBursts?.map(o=>({time:o.time,count:typeof o.count=="number"?new F(o.count):A(o.count),probability:o.probability??1,interval:o.interval??.1,cycle:o.cycle??1})),onlyUsedByOther:t.onlyUsedByOther,instancingGeometry:e.geometries[t.instancingGeometry],renderMode:t.renderMode,rendererEmitterSettings:r,renderOrder:t.renderOrder,layers:n,material:t.material?e.materials[t.material]:t.texture?new oi({map:e.textures[t.texture],transparent:t.transparent??!0,blending:t.blending,side:ai}):new oi({color:16777215,transparent:!0,blending:xi,side:ai}),startTileIndex:typeof t.startTileIndex=="number"?new F(t.startTileIndex):A(t.startTileIndex),uTileCount:t.uTileCount,vTileCount:t.vTileCount,blendTiles:t.blendTiles,softParticles:t.softParticles,softFarFade:t.softFarFade,softNearFade:t.softNearFade,behaviors:[],worldSpace:t.worldSpace});return a.behaviors=t.behaviors.map(o=>{const l=vs(o,a);return l&&l.type==="EmitSubParticleSystem"&&(i[o.subParticleSystem]=l),l}).filter(o=>o!==null),a}addBehavior(t){this.behaviors.push(t)}getRendererSettings(){return this.rendererSettings}addEventListener(t,e){this.listeners[t]||(this.listeners[t]=[]),this.listeners[t].push(e)}removeAllEventListeners(t){this.listeners[t]&&(this.listeners[t]=[])}removeEventListener(t,e){if(this.listeners[t]){const i=this.listeners[t].indexOf(e);i!==-1&&this.listeners[t].splice(i,1)}}fire(t){this.listeners[t.type]&&this.listeners[t.type].forEach(e=>e(t))}clone(){const t=[];for(const r of this.emissionBursts){const n={};Object.assign(n,r),t.push(n)}const e=[];for(const r of this.behaviors)e.push(r.clone());let i;this.renderMode===_.Trail?i={startLength:this.rendererEmitterSettings.startLength.clone(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===_.StretchedBillBoard?i={lengthFactor:this.rendererEmitterSettings.lengthFactor,speedFactor:this.rendererEmitterSettings.speedFactor}:i={};const s=new Ne;return s.mask=this.layers.mask,new ti({autoDestroy:this.autoDestroy,looping:this.looping,duration:this.duration,shape:this.emitterShape.clone(),startLife:this.startLife.clone(),startSpeed:this.startSpeed.clone(),startRotation:this.startRotation.clone(),startSize:this.startSize.clone(),startColor:this.startColor.clone(),emissionOverTime:this.emissionOverTime.clone(),emissionOverDistance:this.emissionOverDistance.clone(),emissionBursts:t,onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry,renderMode:this.renderMode,renderOrder:this.renderOrder,rendererEmitterSettings:i,material:this.rendererSettings.material,startTileIndex:this.startTileIndex,uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.softParticles,softFarFade:this.softFarFade,softNearFade:this.softNearFade,behaviors:e,worldSpace:this.worldSpace,layers:s})}}function Pt(h,t){const e=h.reduce((i,s)=>i+s.stride*(s.half?2:4),0);return{buffers:h,bytesPerInstance:e,...t}}const Oi=Pt([{stride:12,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"size",itemSize:3,offset:4},{name:"uvTile",itemSize:1,offset:7},{name:"color",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:null}),Bs=Pt([{stride:16,half:!1,attributes:[...Oi.buffers[0].attributes,{name:"velocity",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:{buffer:0,offset:12}}),Js=Pt([{stride:16,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3},{name:"rotation",itemSize:4,offset:4},{name:"size",itemSize:3,offset:8},{name:"color",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:0,offset:4},rotationSize:4,size:{buffer:0,offset:8},color:{buffer:0,offset:12},velocity:null}),ei=Pt([{stride:5,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"uvTile",itemSize:1,offset:4}]},{stride:8,half:!0,attributes:[{name:"color",itemSize:4,offset:0},{name:"size",itemSize:4,offset:4}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:null}),Is=Pt([ei.buffers[0],{stride:12,half:!0,attributes:[...ei.buffers[1].attributes,{name:"velocity",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:{buffer:1,offset:8}}),Ls=Pt([{stride:4,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3}]},{stride:12,half:!0,attributes:[{name:"rotation",itemSize:4,offset:0},{name:"color",itemSize:4,offset:4},{name:"size",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:1,offset:0},rotationSize:4,color:{buffer:1,offset:4},size:{buffer:1,offset:8},velocity:null});function Ds(){return typeof globalThis.Float16Array=="function"}function pi(h,t={}){const e=t.halfFloat===!0&&Ds();switch(h){case _.Mesh:return e?Ls:Js;case _.StretchedBillBoard:return e?Is:Bs;case _.BillBoard:case _.HorizontalBillBoard:case _.VerticalBillBoard:return e?ei:Oi;default:throw new Error("render mode unavailable")}}const yi={stride:17,position:0,previous:3,next:6,side:9,width:10,uv:11,color:13,attributes:[{name:"position",itemSize:3,offset:0},{name:"previous",itemSize:3,offset:3},{name:"next",itemSize:3,offset:6},{name:"side",itemSize:1,offset:9},{name:"width",itemSize:1,offset:10},{name:"uv",itemSize:2,offset:11},{name:"color",itemSize:4,offset:13}]};class Gs extends Ti{get instanceBuffer(){return this.instanceBuffers[0]}constructor(t){super(t),this.instanceBuffers=[],this.scratch_=null,this.repack_=null,this.vector_=new S,this.vector2_=new S,this.vector3_=new S,this.quaternion_=new U,this.quaternion2_=new U,this.quaternion3_=new U,this.rotationMat_=new mt,this.rotationMat2_=new mt,this.maxParticles=1e3,this.layout=pi(t.renderMode)}get fullLayout(){return pi(this.settings.renderMode)}buildExpandableBuffers(){this.instanceBuffers=this.layout.buffers.map(e=>{const i=this.maxParticles*e.stride,s=e.half?new globalThis.Float16Array(i):new Float32Array(i),r=new Pi(s,e.stride,1);r.setUsage(Ke);for(const n of e.attributes)this.geometry.setAttribute(n.name,new Si(r,n.itemSize,n.offset));return r});const t=this.fullLayout;if(this.layout!==t){this.scratch_=new Float32Array(this.maxParticles*t.buffers[0].stride);const e=t.buffers[0].attributes,i=[];this.layout.buffers.forEach((s,r)=>{for(const n of s.attributes){const a=e.find(o=>o.name===n.name);i.push(r,n.offset,a.offset,Math.min(n.itemSize,a.itemSize))}}),this.repack_=new Int32Array(i)}else this.scratch_=null,this.repack_=null}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new Ei,this.geometry.instanceCount=0,this.geometry.setIndex(this.settings.instancingGeometry.getIndex()),this.settings.instancingGeometry.hasAttribute("normal")&&this.geometry.setAttribute("normal",this.settings.instancingGeometry.getAttribute("normal")),this.geometry.setAttribute("position",this.settings.instancingGeometry.getAttribute("position")),this.settings.instancingGeometry.hasAttribute("uv")&&this.geometry.setAttribute("uv",this.settings.instancingGeometry.getAttribute("uv")),this.buildExpandableBuffers()}expandBuffers(t){for(;t>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){const t=this.collectVisibleSystems();let e=0;for(let f=0;f<t.length;f++)e+=t[f].particleNum;e>this.maxParticles&&this.expandBuffers(e);const i=this.fullLayout,s=i.buffers[0].stride,r=i.offset.offset,n=i.rotation.offset,a=i.size.offset,o=i.uvTile.offset,l=i.color.offset,c=i.velocity?i.velocity.offset:-1,d=this.settings.renderMode===_.Mesh,u=this.scratch_??this.instanceBuffers[0].array;let m=0;for(let f=0;f<t.length;f++){const p=t[f],g=p.emitter;g.updateMatrixWorld&&(g.updateWorldMatrix(!0,!1),g.updateMatrixWorld(!0));const y=p.particles,O=p.particleNum,T=this.quaternion2_,w=this.vector2_,x=this.vector3_;p.emitter.matrixWorld.decompose(w,T,x),this.rotationMat_.setFromMatrix4(p.emitter.matrixWorld);const v=p.worldSpace,M=p.emitter.matrixWorld.elements,N=Math.abs(x.x),E=Math.abs(x.y),R=Math.abs(x.z);let P=0,G=0;c>=0&&(P=p.rendererEmitterSettings.speedFactor,P===0&&(P=.001),G=p.rendererEmitterSettings.lengthFactor);for(let Y=0;Y<O;Y++,m++){const C=y[Y],b=m*s;if(d){let z;if(v)z=C.rotation;else{let I;C.parentMatrix?I=this.quaternion3_.setFromRotationMatrix(C.parentMatrix):I=T,z=this.quaternion_,z.copy(I).multiply(C.rotation)}u[b+n]=z.x,u[b+n+1]=z.y,u[b+n+2]=z.z,u[b+n+3]=z.w}else u[b+n]=C.rotation;const k=C.position,J=C.size;if(v)u[b+r]=k.x,u[b+r+1]=k.y,u[b+r+2]=k.z,u[b+a]=J.x,u[b+a+1]=J.y,u[b+a+2]=J.z;else{const z=C.parentMatrix?C.parentMatrix.elements:M,I=k.x,D=k.y,W=k.z,L=1/(z[3]*I+z[7]*D+z[11]*W+z[15]);u[b+r]=(z[0]*I+z[4]*D+z[8]*W+z[12])*L,u[b+r+1]=(z[1]*I+z[5]*D+z[9]*W+z[13])*L,u[b+r+2]=(z[2]*I+z[6]*D+z[10]*W+z[14])*L,C.parentMatrix?(u[b+a]=J.x,u[b+a+1]=J.y,u[b+a+2]=J.z):(u[b+a]=J.x*N,u[b+a+1]=J.y*E,u[b+a+2]=J.z*R)}const X=C.color;if(u[b+l]=X.x,u[b+l+1]=X.y,u[b+l+2]=X.z,u[b+l+3]=X.w,u[b+o]=C.uvTile,c>=0){let z;v?z=C.velocity:(z=this.vector_,C.parentMatrix?(this.rotationMat2_.setFromMatrix4(C.parentMatrix),z.copy(C.velocity).applyMatrix3(this.rotationMat2_)):z.copy(C.velocity).applyMatrix3(this.rotationMat_)),u[b+c]=z.x*P,u[b+c+1]=z.y*P,u[b+c+2]=z.z*P,u[b+c+3]=G}}}if(this.geometry.instanceCount=m,this.repack_!==null&&this.repack(m,s),m>0)for(let f=0;f<this.instanceBuffers.length;f++){const p=this.instanceBuffers[f];p.clearUpdateRanges(),p.addUpdateRange(0,m*this.layout.buffers[f].stride),p.needsUpdate=!0}}repack(t,e){const i=this.scratch_,s=this.repack_,r=this.layout.buffers;for(let n=0;n<s.length;n+=4){const a=s[n],o=this.instanceBuffers[a].array,l=r[a].stride,c=s[n+1],d=s[n+2],u=s[n+3];for(let m=0;m<t;m++){const f=m*l+c,p=m*e+d;for(let g=0;g<u;g++)o[f+g]=i[p+g]}}}dispose(){this.geometry.dispose()}}class qs extends Ti{constructor(t){super(t),this.vector_=new S,this.vector2_=new S,this.vector3_=new S,this.quaternion_=new U,this.maxParticles=1e4}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new Ri,this.geometry.setDrawRange(0,0);const t=this.maxParticles*2,e=t<=65536?new Uint16Array(this.maxParticles*6):new Uint32Array(this.maxParticles*6);this.indexBuffer=new Fi(e,1),this.indexBuffer.setUsage(Ke),this.geometry.setIndex(this.indexBuffer);const i=yi;this.vertexBuffer=new ki(new Float32Array(t*i.stride),i.stride),this.vertexBuffer.setUsage(Ke);for(const s of i.attributes)this.geometry.setAttribute(s.name,new Si(this.vertexBuffer,s.itemSize,s.offset))}expandBuffers(t){for(;t>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){let t=0,e=0,i=0;const s=this.collectVisibleSystems();for(let w=0;w<s.length;w++){const x=s[w];for(let v=0;v<x.particleNum;v++)i+=x.particles[v].previous.length*2}i>this.maxParticles&&this.expandBuffers(i);const r=yi,n=r.stride,a=r.position,o=r.previous,l=r.next,c=r.side,d=r.width,u=r.uv,m=r.color,f=this.vertexBuffer.array,p=this.indexBuffer.array,g=this.settings.uTileCount,y=this.settings.vTileCount,O=1/g,T=1/y;for(let w=0;w<s.length;w++){const x=s[w],v=x.emitter;v.updateMatrixWorld&&(v.updateWorldMatrix(!0,!1),v.updateMatrixWorld(!0));const M=this.quaternion_,N=this.vector2_,E=this.vector3_;x.emitter.matrixWorld.decompose(N,M,E);const R=(Math.abs(E.x)+Math.abs(E.y)+Math.abs(E.z))/3,P=x.worldSpace,G=x.emitter.matrixWorld.elements,Y=x.particles,C=x.particleNum;for(let b=0;b<C;b++){const k=Y[b],J=k.uvTile%y,X=Math.floor(k.uvTile/y+.001),z=P?null:k.parentMatrix?k.parentMatrix.elements:G,I=P||k.parentMatrix?1:R,D=k.previous.length,W=k.previous.values();let L=W.next(),rt=L.value,Q=rt;L.done||(L=W.next());let tt;L.value!==void 0?tt=L.value:tt=Q;for(let V=0;V<D;V++,t+=2){const K=t*n,et=K+n;We(f,K+a,et+a,Q.position,z),We(f,K+o,et+o,rt.position,z),We(f,K+l,et+l,tt.position,z),f[K+c]=1,f[et+c]=-1;const Mt=Q.size*I;f[K+d]=Mt,f[et+d]=Mt;const vt=(V/D+J)*O;f[K+u]=vt,f[K+u+1]=(y-X-1)*T,f[et+u]=vt,f[et+u+1]=(y-X)*T;const nt=Q.color;if(f[K+m]=nt.x,f[K+m+1]=nt.y,f[K+m+2]=nt.z,f[K+m+3]=nt.w,f[et+m]=nt.x,f[et+m+1]=nt.y,f[et+m+2]=nt.z,f[et+m+3]=nt.w,V+1<D){const lt=e*3;p[lt]=t,p[lt+1]=t+1,p[lt+2]=t+2,p[lt+3]=t+2,p[lt+4]=t+1,p[lt+5]=t+3,e+=2}rt=Q,Q=tt,L.done||(L=W.next(),L.value!==void 0&&(tt=L.value))}}}this.vertexBuffer.clearUpdateRanges(),this.vertexBuffer.addUpdateRange(0,t*n),this.vertexBuffer.needsUpdate=!0,this.indexBuffer.clearUpdateRanges(),this.indexBuffer.addUpdateRange(0,e*3),this.indexBuffer.needsUpdate=!0,this.geometry.setDrawRange(0,e*3)}dispose(){this.geometry.dispose()}}function We(h,t,e,i,s){let r=i.x,n=i.y,a=i.z;if(s!==null){const o=1/(s[3]*r+s[7]*n+s[11]*a+s[15]),l=(s[0]*r+s[4]*n+s[8]*a+s[12])*o,c=(s[1]*r+s[5]*n+s[9]*a+s[13])*o,d=(s[2]*r+s[6]*n+s[10]*a+s[14])*o;r=l,n=c,a=d}h[t]=r,h[t+1]=n,h[t+2]=a,h[e]=r,h[e+1]=n,h[e+2]=a}var Oe=`

#include <common>
#include <color_pars_fragment>
#include <map_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <alphatest_pars_fragment>

#include <tile_pars_fragment>
#include <soft_pars_fragment>

void main() {

    #include <clipping_planes_fragment>
    
    vec3 outgoingLight = vec3( 0.0 );
    vec4 diffuseColor = vColor;
    
    #include <logdepthbuf_fragment>
    
    #include <tile_fragment>
    #include <alphatest_fragment>

    outgoingLight = diffuseColor.rgb;
    
    #ifdef USE_COLOR_AS_ALPHA
    gl_FragColor = vec4( outgoingLight, diffuseColor.r );
    #else
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );
    #endif
    
    #include <soft_fragment>
    #include <tonemapping_fragment>
}
`,Xs=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;

void main() {
	
    vec2 alignedPosition = position.xy * size.xy;
    
    vec2 rotatedPosition;
    rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
    rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
#ifdef HORIZONTAL
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.x += rotatedPosition.x;
    mvPosition.z -= rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
#elif defined(VERTICAL)
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.y += rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
    mvPosition.x += rotatedPosition.x;
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    mvPosition.xy += rotatedPosition;
#endif

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>

	#include <clipping_planes_vertex>

	#include <tile_vertex>
	#include <soft_vertex>
}
`,Hs=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
// attribute vec4 color;

void main() {

    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;
    
    mat4 matrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);
    
    vec4 mvPosition = modelViewMatrix * (matrix * vec4( position, 1.0 ));

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
    #include <tile_vertex>
    #include <soft_vertex>
}
`,ri=`
#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
#include <tile_pars_vertex>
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

    #include <tile_vertex>
    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;

    mat4 particleMatrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);

#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>

#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>

	// replace defaultnormal_vertex
	vec3 transformedNormal = objectNormal;
    mat3 m = mat3( particleMatrix );
    transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
    transformedNormal = m * transformedNormal;
    transformedNormal = normalMatrix * transformedNormal;
    #ifdef FLIP_SIDED
        transformedNormal = - transformedNormal;
    #endif
    #ifdef USE_TANGENT
        vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
        #ifdef FLIP_SIDED
        transformedTangent = - transformedTangent;
        #endif
    #endif

	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>

	// replace include <project_vertex>
  vec4 mvPosition = vec4( transformed, 1.0 );
  mvPosition = modelViewMatrix * (particleMatrix * mvPosition);
	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	
	vViewPosition = - mvPosition.xyz;
	
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
    vWorldPosition = worldPosition.xyz;
#endif
}
`,Ys=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;
attribute vec4 velocity;

uniform float speedFactor;

void main() {
    float lengthFactor = velocity.w;
    float avgSize = (size.x + size.y) * 0.5;
#ifdef USE_SKEW
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;

    vec3 scaledPos = vec3(position.xy * size.xy, position.z);
    float vlength = length(viewVelocity);
    vec3 projVelocity =  dot(scaledPos, viewVelocity) * viewVelocity / vlength;
    mvPosition.xyz += scaledPos + projVelocity * (speedFactor / avgSize + lengthFactor / vlength);
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;
    float vlength = length(viewVelocity); 
    mvPosition.xyz += position.y * normalize(cross(mvPosition.xyz, viewVelocity)) * avgSize; // switch the cross to  match unity implementation
    mvPosition.xyz -= (position.x + 0.5) * viewVelocity * (1.0 + lengthFactor / vlength) * avgSize; // minus position.x to match unity implementation
#endif
	vColor = color;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <tile_vertex>
	#include <soft_vertex>
}
`;function ii(h){return h===0?"uv":`uv${h}`}class Zs extends Ci{constructor(t){super(t)}onBeforeCompile(t,e){super.onBeforeCompile(t,e),t.vertexShader=ri}}class Ws extends Ui{constructor(t){super(t)}onBeforeCompile(t,e){super.onBeforeCompile(t,e),t.vertexShader=ri}}class Qs extends Gs{constructor(t){super(t),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;const t={},e={};this.settings.material.type!=="MeshStandardMaterial"&&this.settings.material.type!=="MeshPhysicalMaterial"&&(t.map=new at(this.settings.material.map)),this.settings.material.alphaTest&&(e.USE_ALPHATEST="",t.alphaTest=new at(this.settings.material.alphaTest)),e.USE_UV="";const i=this.settings.uTileCount,s=this.settings.vTileCount;(i>1||s>1)&&(e.UV_TILE="",t.tileCount=new at(new zt(i,s))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(e.USE_COLOR_AS_ALPHA=""),this.settings.material.normalMap&&(e.USE_NORMALMAP="",e.NORMALMAP_UV=ii(this.settings.material.normalMap.channel),t.normalMapTransform=new at(new mt().copy(this.settings.material.normalMap.matrix))),this.settings.material.map&&(e.USE_MAP="",this.settings.blendTiles&&(e.TILE_BLEND=""),e.MAP_UV=ii(this.settings.material.map.channel),t.mapTransform=new at(new mt().copy(this.settings.material.map.matrix))),e.USE_COLOR_ALPHA="";let r;if(this.settings.softParticles){e.SOFT_PARTICLES="";const a=this.settings.softNearFade,o=1/(this.settings.softFarFade-this.settings.softNearFade);t.softParams=new at(new zt(a,o)),t.depthTexture=new at(null);const l=t.projParams=new at(new st);r=(c,d,u)=>{l.value.set(u.near,u.far,0,0)}}let n=!1;if(this.settings.renderMode===_.BillBoard||this.settings.renderMode===_.VerticalBillBoard||this.settings.renderMode===_.HorizontalBillBoard||this.settings.renderMode===_.Mesh){let a,o;this.settings.renderMode===_.Mesh?this.settings.material.type==="MeshStandardMaterial"||this.settings.material.type==="MeshPhysicalMaterial"?(e.USE_COLOR="",a=ri,o=Oe,n=!0):(a=Hs,o=Oe):(a=Xs,o=Oe),this.settings.renderMode===_.VerticalBillBoard?e.VERTICAL="":this.settings.renderMode===_.HorizontalBillBoard&&(e.HORIZONTAL="");let l=!1;this.settings.renderMode===_.Mesh&&(this.settings.material.type==="MeshStandardMaterial"?(this.material=new Zs({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=e,l=!0):this.settings.material.type==="MeshPhysicalMaterial"&&(this.material=new Ws({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=e,l=!0)),l||(this.material=new Qe({uniforms:t,defines:e,vertexShader:a,fragmentShader:o,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest,lights:n}))}else if(this.settings.renderMode===_.StretchedBillBoard)t.speedFactor=new at(1),this.material=new Qe({uniforms:t,defines:e,vertexShader:Ys,fragmentShader:Oe,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest});else throw new Error("render mode unavailable");this.material&&r&&(this.material.onBeforeRender=r)}}var Ks=`

#include <common>
#include <tile_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform sampler2D alphaMap;
uniform float useAlphaMap;
uniform float visibility;
uniform float alphaTest;

varying vec4 vColor;
    
void main() {
    #include <clipping_planes_fragment>
    #include <logdepthbuf_fragment>

    vec4 diffuseColor = vColor;
    
    #ifdef USE_MAP
    #include <tile_fragment>
    #ifndef USE_COLOR_AS_ALPHA
    #endif
    #endif
    if( useAlphaMap == 1. ) diffuseColor.a *= texture2D( alphaMap, vUv).a;
    if( diffuseColor.a < alphaTest ) discard;
    gl_FragColor = diffuseColor;

    #include <fog_fragment>
    #include <tonemapping_fragment>
}`,$s=`
#include <common>
#include <tile_pars_vertex>
#include <color_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <fog_pars_vertex>

attribute vec3 previous;
attribute vec3 next;
attribute float side;
attribute float width;

uniform vec2 resolution;
uniform float lineWidth;
uniform float sizeAttenuation;
    
vec2 fix(vec4 i, float aspect) {
    vec2 res = i.xy / i.w;
    res.x *= aspect;
    return res;
}
    
void main() {

    #include <tile_vertex>
    
    float aspect = resolution.x / resolution.y;

    vColor = color;

    mat4 m = projectionMatrix * modelViewMatrix;
    vec4 finalPosition = m * vec4( position, 1.0 );
    vec4 prevPos = m * vec4( previous, 1.0 );
    vec4 nextPos = m * vec4( next, 1.0 );

    vec2 currentP = fix( finalPosition, aspect );
    vec2 prevP = fix( prevPos, aspect );
    vec2 nextP = fix( nextPos, aspect );

    float w = lineWidth * width;

    vec2 dir;
    if( nextP == currentP ) dir = normalize( currentP - prevP );
    else if( prevP == currentP ) dir = normalize( nextP - currentP );
    else {
        vec2 dir1 = normalize( currentP - prevP );
        vec2 dir2 = normalize( nextP - currentP );
        dir = normalize( dir1 + dir2 );

        vec2 perp = vec2( -dir1.y, dir1.x );
        vec2 miter = vec2( -dir.y, dir.x );
        //w = clamp( w / dot( miter, perp ), 0., 4., * lineWidth * width );

    }

    //vec2 normal = ( cross( vec3( dir, 0. ) vec3( 0., 0., 1. ) ) ).xy;
    vec4 normal = vec4( -dir.y, dir.x, 0., 1. );
    normal.xy *= .5 * w;
    normal *= projectionMatrix;
    if( sizeAttenuation == 0. ) {
        normal.xy *= finalPosition.w;
        normal.xy /= ( vec4( resolution, 0., 1. ) * projectionMatrix ).xy;
    }

    finalPosition.xy += normal.xy * side;

    gl_Position = finalPosition;

    vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;class js extends qs{constructor(t){super(t),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;const t={lineWidth:{value:1},map:{value:null},useMap:{value:0},alphaMap:{value:null},useAlphaMap:{value:0},resolution:{value:new zt(1,1)},sizeAttenuation:{value:1},visibility:{value:1},alphaTest:{value:0}},e={};if(e.USE_UV="",e.USE_COLOR_ALPHA="",this.settings.material.map&&(e.USE_MAP="",e.MAP_UV=ii(this.settings.material.map.channel),t.map=new at(this.settings.material.map),t.mapTransform=new at(new mt().copy(this.settings.material.map.matrix))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(e.USE_COLOR_AS_ALPHA=""),this.settings.renderMode===_.Trail)this.material=new Qe({uniforms:t,defines:e,vertexShader:$s,fragmentShader:Ks,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,side:this.settings.material.side,blending:this.settings.material.blending||xi,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha});else throw new Error("render mode unavailable")}}class ni extends gi{constructor(){super(),this.batches=[],this.systemToBatchIndex=new Map,this.type="BatchedRenderer",this.depthTexture=null}static equals(t,e){return t.material.side===e.material.side&&t.material.blending===e.material.blending&&t.material.blendSrc===e.material.blendSrc&&t.material.blendDst===e.material.blendDst&&t.material.blendEquation===e.material.blendEquation&&t.material.premultipliedAlpha===e.material.premultipliedAlpha&&t.material.transparent===e.material.transparent&&t.material.depthTest===e.material.depthTest&&t.material.type===e.material.type&&t.material.alphaTest===e.material.alphaTest&&t.material.map===e.material.map&&t.renderMode===e.renderMode&&t.blendTiles===e.blendTiles&&t.softParticles===e.softParticles&&t.softFarFade===e.softFarFade&&t.softNearFade===e.softNearFade&&t.uTileCount===e.uTileCount&&t.vTileCount===e.vTileCount&&t.instancingGeometry===e.instancingGeometry&&t.renderOrder===e.renderOrder&&t.layers.mask===e.layers.mask}addSystem(t){t._renderer=this;const e=t.getRendererSettings();for(let s=0;s<this.batches.length;s++)if(ni.equals(this.batches[s].settings,e)){this.batches[s].addSystem(t),this.systemToBatchIndex.set(t,s);return}const i=this.createBatch(e);this.depthTexture&&i.applyDepthTexture(this.depthTexture),i.addSystem(t),this.batches.push(i),this.systemToBatchIndex.set(t,this.batches.length-1),this.add(i)}deleteSystem(t){const e=this.systemToBatchIndex.get(t);e!=null&&(this.batches[e].removeSystem(t),this.systemToBatchIndex.delete(t))}setDepthTexture(t){this.depthTexture=t;for(const e of this.batches)e.applyDepthTexture(t)}updateSystem(t){this.deleteSystem(t),this.addSystem(t)}update(t){this.systemToBatchIndex.forEach((e,i)=>{i.update(t)});for(let e=0;e<this.batches.length;e++)this.batches[e].update()}}class ir extends ni{constructor(){super()}createBatch(t){switch(t.renderMode){case _.Trail:return new js(t);case _.Mesh:case _.BillBoard:case _.VerticalBillBoard:case _.HorizontalBillBoard:case _.StretchedBillBoard:return new Qs(t)}throw new Error("render mode unavailable")}}Us();ws(zs);console.log("%c Particle system powered by three.quarks. https://quarks.art/","font-size: 14px; font-weight: bold;");export{ir as B,F as C,ti as P,_ as R,Qt as a};
