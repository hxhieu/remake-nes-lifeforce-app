import{U as Gt,c as $a,N as zt,S as ln,C as ke,M as kt,R as ja,e as tt,w as ze,V as Mt,l as Di,F as Qa,a as $r,W as Ii,b as Vt,d as $e,L as en,H as Xt,D as Ht,B as Tt,f as cn,g as Ge,p as Ja,h as vi,i as li,j as fn,k as tn,m as Ui,n as eo,o as to,A as vn,O as no,q as io,r as ro,s as ao,t as oo,u as so,v as lo,x as co,y as fo,z as uo,E as po,G as ho,I as mo,J as _o,Z as go,K as jr,P as Bn,Q as Gn,T as Qr,X as xt,Y as ci,_ as wn,$ as Et,a0 as vo,a1 as So,a2 as Jr,a3 as Eo,a4 as ea,a5 as Mo,a6 as ta,a7 as xo,a8 as Be,a9 as To,aa as Ro,ab as Ao,ac as un,ad as mt,ae as zn,af as Nn,ag as gt,ah as Dn,ai as bo,aj as on,ak as Mn,al as dn,am as An,an as Wt,ao as pn,ap as na,aq as nn,ar as yi,as as Co,at as ia,au as Yt,av as hn,aw as qe,ax as Lo,ay as In,az as Po,aA as $n,aB as Zt,aC as wo,aD as No,aE as Xn,aF as It,aG as ra,aH as an,aI as aa,aJ as oa,aK as sa,aL as Hn,aM as la,aN as ca,aO as Do,aP as Io,aQ as Uo,aR as yo,aS as Oo,aT as Fo,aU as Bo,aV as Go,aW as Oi,aX as Ho,aY as Un,aZ as Vo,a_ as Fi,a$ as Bi,b0 as Gi,b1 as ko,b2 as Hi,b3 as Wo,b4 as fi,b5 as fa,b6 as ua,b7 as da,b8 as pa,b9 as zo,ba as Xo,bb as Ko,bc as qo,bd as ha,be as Yo,bf as Zo,bg as $o,bh as jn,bi as Qn,bj as Jn,bk as ei,bl as Vi,bm as ki,bn as Wi,bo as zi,bp as Xi,bq as Ki,br as qi,bs as Yi,bt as Zi,bu as ui,bv as $i,bw as ji,bx as Qi,by as Ji,bz as er,bA as tr,bB as nr,bC as ir,bD as rr,bE as ar,bF as or,bG as sr,bH as lr,bI as cr,bJ as fr,bK as ur,bL as dr,bM as pr,bN as hr,bO as mr,bP as di,bQ as _r,bR as ma,bS as gr,bT as _a,bU as jo,bV as Qo,bW as vr,bX as St,bY as Jo,bZ as ga,b_ as va,b$ as Sa,c0 as Ea,c1 as Ma,c2 as xa,c3 as Ta,c4 as yn,c5 as On,c6 as es,c7 as ts,c8 as ns,c9 as is,ca as rs,cb as pi,cc as as,cd as os,ce as ss,cf as ls,cg as hi,ch as Ra,ci as cs,cj as Rn,ck as Aa,cl as Ut,cm as fs,cn as ba,co as us,cp as Ca,cq as La,cr as Sr,cs as Si,ct as ds,cu as ps,cv as hs,cw as ms,cx as _s,cy as ti,cz as gs,cA as Vn,cB as xn,cC as vs,cD as Ss,cE as Es,cF as Ms,cG as xs,cH as Ts,cI as ni,cJ as Rs,cK as As,cL as bs,cM as Cs,cN as Ls,cO as Pa,cP as Er,cQ as Mr,cR as xr,cS as Ps,cT as ws,cU as Ns,cV as Ds,cW as Is}from"./three-core-C8hATvdc.js";function wa(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Us(e){const n=new WeakMap;function t(c,h){const g=c.array,v=c.usage,m=g.byteLength,S=e.createBuffer();e.bindBuffer(h,S),e.bufferData(h,g,v),c.onUploadCallback();let T;if(g instanceof Float32Array)T=e.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)T=e.HALF_FLOAT;else if(g instanceof Uint16Array)T=e.UNSIGNED_SHORT;else if(g instanceof Int16Array)T=e.SHORT;else if(g instanceof Uint32Array)T=e.UNSIGNED_INT;else if(g instanceof Int32Array)T=e.INT;else if(g instanceof Int8Array)T=e.BYTE;else if(g instanceof Uint8Array)T=e.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)T=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:T,bytesPerElement:g.BYTES_PER_ELEMENT,version:c.version,size:m}}function i(c,h,g){const v=h.array,m=h.updateRanges;if(e.bindBuffer(g,c),m.length===0)e.bufferSubData(g,0,v);else{m.sort(r);let S=0;for(let T=1;T<m.length;T++){const w=m[S],p=m[T];p.start<=w.start+w.count+1?w.count=Math.max(w.count,p.start+p.count-w.start):(++S,m[S]=p)}m.length=S+1;for(let T=0,w=m.length;T<w;T++){const p=m[T];e.bufferSubData(g,p.start*v.BYTES_PER_ELEMENT,v,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(e.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const v=n.get(c);(!v||v.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const g=n.get(c);if(g===void 0)n.set(c,t(c,h));else if(g.version<c.version){if(g.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,c,h),g.version=c.version}}return{get:a,remove:o,update:l}}var ys=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Os=`#ifdef USE_ALPHAHASH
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
#endif`,Fs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vs=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ks=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ws=`#ifdef USE_BATCHING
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
#endif`,zs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ks=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ys=`#ifdef USE_IRIDESCENCE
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
#endif`,Zs=`#ifdef USE_BUMPMAP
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
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Js=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,el=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,il=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rl=`#define PI 3.141592653589793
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
} // validated`,al=`vec3 transformedNormal = objectNormal;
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
#endif`,ol=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ll=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fl="gl_FragColor = linearToOutputTexel( gl_FragColor );",ul=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dl=`#ifdef USE_ENVMAP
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
#endif`,pl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hl=`#ifdef USE_ENVMAP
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
#endif`,ml=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_l=`#ifdef USE_ENVMAP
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
#endif`,gl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,El=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ml=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Al=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bl=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nl=`PhysicalMaterial material;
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
#endif`,Dl=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Il=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ul=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,yl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ol=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Fl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zl=`#if defined( USE_POINTS_UV )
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
#endif`,Xl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ql=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yl=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$l=`#ifdef USE_MORPHTARGETS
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
#endif`,jl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ql=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ic=`#ifdef USE_NORMALMAP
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
#endif`,rc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ac=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_c=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sc=`float getShadowMask() {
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
}`,Ec=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mc=`#ifdef USE_SKINNING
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
#endif`,xc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tc=`#ifdef USE_SKINNING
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
#endif`,Rc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ac=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lc=`#ifdef USE_TRANSMISSION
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
#endif`,Pc=`#ifdef USE_TRANSMISSION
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
#endif`,wc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ic=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yc=`uniform sampler2D t2D;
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
}`,Oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fc=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hc=`#include <common>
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
}`,Vc=`#if DEPTH_PACKING == 3200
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
}`,kc=`#define DISTANCE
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
}`,Wc=`#define DISTANCE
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
}`,zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kc=`uniform float scale;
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
}`,qc=`uniform vec3 diffuse;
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
}`,Yc=`#include <common>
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
}`,Zc=`uniform vec3 diffuse;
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
}`,$c=`#define LAMBERT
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
}`,jc=`#define LAMBERT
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
}`,Qc=`#define MATCAP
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
}`,Jc=`#define MATCAP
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
}`,ef=`#define NORMAL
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
}`,tf=`#define NORMAL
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
}`,nf=`#define PHONG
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
}`,rf=`#define PHONG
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
}`,af=`#define STANDARD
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
}`,of=`#define STANDARD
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
}`,sf=`#define TOON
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
}`,lf=`#define TOON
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
}`,cf=`uniform float size;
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
}`,ff=`uniform vec3 diffuse;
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
}`,uf=`#include <common>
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
}`,df=`uniform vec3 color;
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
}`,pf=`uniform float rotation;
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
}`,hf=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:ys,alphahash_pars_fragment:Os,alphamap_fragment:Fs,alphamap_pars_fragment:Bs,alphatest_fragment:Gs,alphatest_pars_fragment:Hs,aomap_fragment:Vs,aomap_pars_fragment:ks,batching_pars_vertex:Ws,batching_vertex:zs,begin_vertex:Xs,beginnormal_vertex:Ks,bsdfs:qs,iridescence_fragment:Ys,bumpmap_pars_fragment:Zs,clipping_planes_fragment:$s,clipping_planes_pars_fragment:js,clipping_planes_pars_vertex:Qs,clipping_planes_vertex:Js,color_fragment:el,color_pars_fragment:tl,color_pars_vertex:nl,color_vertex:il,common:rl,defaultnormal_vertex:al,displacementmap_pars_vertex:ol,displacementmap_vertex:sl,emissivemap_fragment:ll,emissivemap_pars_fragment:cl,colorspace_fragment:fl,colorspace_pars_fragment:ul,envmap_fragment:dl,envmap_common_pars_fragment:pl,envmap_pars_fragment:hl,envmap_pars_vertex:ml,envmap_physical_pars_fragment:bl,envmap_vertex:_l,fog_vertex:gl,fog_pars_vertex:vl,fog_fragment:Sl,fog_pars_fragment:El,gradientmap_pars_fragment:Ml,lightmap_pars_fragment:xl,lights_lambert_fragment:Tl,lights_lambert_pars_fragment:Rl,lights_pars_begin:Al,lights_toon_fragment:Cl,lights_toon_pars_fragment:Ll,lights_phong_fragment:Pl,lights_phong_pars_fragment:wl,lights_physical_fragment:Nl,lights_physical_pars_fragment:Dl,lights_fragment_begin:Il,lights_fragment_maps:Ul,lights_fragment_end:yl,lightprobes_pars_fragment:Ol,logdepthbuf_fragment:Fl,logdepthbuf_pars_fragment:Bl,logdepthbuf_pars_vertex:Gl,logdepthbuf_vertex:Hl,map_fragment:Vl,map_pars_fragment:kl,map_particle_fragment:Wl,map_particle_pars_fragment:zl,metalnessmap_fragment:Xl,metalnessmap_pars_fragment:Kl,morphinstance_vertex:ql,morphcolor_vertex:Yl,morphnormal_vertex:Zl,morphtarget_pars_vertex:$l,morphtarget_vertex:jl,normal_fragment_begin:Ql,normal_fragment_maps:Jl,normal_pars_fragment:ec,normal_pars_vertex:tc,normal_vertex:nc,normalmap_pars_fragment:ic,clearcoat_normal_fragment_begin:rc,clearcoat_normal_fragment_maps:ac,clearcoat_pars_fragment:oc,iridescence_pars_fragment:sc,opaque_fragment:lc,packing:cc,premultiplied_alpha_fragment:fc,project_vertex:uc,dithering_fragment:dc,dithering_pars_fragment:pc,roughnessmap_fragment:hc,roughnessmap_pars_fragment:mc,shadowmap_pars_fragment:_c,shadowmap_pars_vertex:gc,shadowmap_vertex:vc,shadowmask_pars_fragment:Sc,skinbase_vertex:Ec,skinning_pars_vertex:Mc,skinning_vertex:xc,skinnormal_vertex:Tc,specularmap_fragment:Rc,specularmap_pars_fragment:Ac,tonemapping_fragment:bc,tonemapping_pars_fragment:Cc,transmission_fragment:Lc,transmission_pars_fragment:Pc,uv_pars_fragment:wc,uv_pars_vertex:Nc,uv_vertex:Dc,worldpos_vertex:Ic,background_vert:Uc,background_frag:yc,backgroundCube_vert:Oc,backgroundCube_frag:Fc,cube_vert:Bc,cube_frag:Gc,depth_vert:Hc,depth_frag:Vc,distance_vert:kc,distance_frag:Wc,equirect_vert:zc,equirect_frag:Xc,linedashed_vert:Kc,linedashed_frag:qc,meshbasic_vert:Yc,meshbasic_frag:Zc,meshlambert_vert:$c,meshlambert_frag:jc,meshmatcap_vert:Qc,meshmatcap_frag:Jc,meshnormal_vert:ef,meshnormal_frag:tf,meshphong_vert:nf,meshphong_frag:rf,meshphysical_vert:af,meshphysical_frag:of,meshtoon_vert:sf,meshtoon_frag:lf,points_vert:cf,points_frag:ff,shadow_vert:uf,shadow_frag:df,sprite_vert:pf,sprite_frag:hf};class Ei extends Vt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new da(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xn(5,5,5),a=new un({name:"CubemapFromEquirect",uniforms:fi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tt,blending:on});a.uniforms.tEquirect.value=t;const o=new gt(r,a),l=t.minFilter;return t.minFilter===en&&(t.minFilter=xt),new vi(1,10,this).update(n,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}class Na{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new vi(1,10,null),this._boxMesh=new gt(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===fn||n.mapping===tn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rr(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tr(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function kn(e,n,t){return new Ei(e,{minFilter:en,generateMipmaps:n,type:Xt,colorSpace:It,depthBuffer:t})}function mn(e,n,t){return new un({name:e,uniforms:n,vertexShader:De.cube_vert,fragmentShader:t,side:Tt,blending:on,depthTest:!1,depthWrite:!1})}function Tr(e){return mn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rr(e){return mn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const mf=256,Ar=256,_f=512;class gf{constructor(n){this._cubeMapGenerator=new Na(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(li(6/a),16),mf),l=Math.min(2*o,Ar),c=2/l,h=2/o,g=Math.max(Math.sqrt(Math.max(a*a-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=kn(o,!1,!1),i.texture.minFilter=xt);const v=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=vf());const m=this._blurMaterial.uniforms;return m.envMap.value=v.texture,m.falloff.value=-.5/(g*g),m.level.value=Math.log2(v.width/l),m.sourceSize.value=l,m.radius.value=o>16?Math.ceil(4*g/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,r=n.mapping===fn||n.mapping===tn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(li(r),Ar),_f);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kn(a,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function vf(){return mn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ue={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Bt={basic:{uniforms:St([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:St([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:St([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:St([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:St([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:St([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:St([ue.points,ue.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:St([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:St([ue.common,ue.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:St([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:St([ue.sprite,ue.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:St([ue.common,ue.displacementmap,{referencePosition:{value:new Ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:St([ue.lights,ue.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Bt.physical={uniforms:St([Bt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const Ln={r:0,b:0,g:0},Sf=new kt,Da=new Be;Da.set(-1,0,0,0,1,0,0,0,1);function Ef(e,n,t,i,r,a){const o=new ke(0);let l=r===!0?0:1,c,h,g=null,v=0,m=null,S=new WeakMap,T=null;function w(L){let M=L.isScene===!0?L.background:null;if(M&&M.isTexture){const s=M.mapping;(s===fn||s===tn||s===yn||s===On)&&L.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(L):M=n.get(M)}return M}function p(L){const M=L.background;let s=S.get(L);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},S.set(L,s));const E=L.backgroundBlurriness;if(s.texture!==M||s.version!==M.pmremVersion||s.blurriness!==E){const H=M.image;if(!(H&&(M.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;T===null&&(T=new gf(e)),s.renderTarget=T.fromTexture(M,E,s.renderTarget),s.texture!==M&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),M.addEventListener("dispose",s.onTextureDispose),s.texture=M),s.version=M.pmremVersion,s.blurriness=E}return s.renderTarget.texture}function d(L){let M=!1;const s=w(L);s===null?N(o,l):s&&s.isColor&&(N(s,1),M=!0);const E=e.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function R(L,M){const s=w(M);s&&s.isCubeTexture?(h===void 0&&(h=new gt(new Xn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:fi(Bt.backgroundCube.uniforms),vertexShader:Bt.backgroundCube.vertexShader,fragmentShader:Bt.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,H,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=s,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sf.makeRotationFromEuler(M.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Da),h.material.toneMapped=$e.getTransfer(s.colorSpace)!==qe,(g!==s||v!==s.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,g=s,v=s.version,m=e.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):s&&s.isTexture&&(c===void 0&&(c=new gt(new fa(2,2),new un({name:"BackgroundMaterial",uniforms:fi(Bt.background.uniforms),vertexShader:Bt.background.vertexShader,fragmentShader:Bt.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=s,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$e.getTransfer(s.colorSpace)!==qe,s.matrixAutoUpdate===!0&&s.updateMatrix(),c.material.uniforms.uvTransform.value.copy(s.matrix),(g!==s||v!==s.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,g=s,v=s.version,m=e.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null))}function N(L,M){L.getRGB(Ln,ua(e)),t.buffers.color.setClear(Ln.r,Ln.g,Ln.b,M,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),S=new WeakMap,T!==null&&(T.dispose(),T=null)}return{getClearColor:function(){return o},setClearColor:function(L,M=1){o.set(L),l=M,N(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,N(o,l)},render:d,addToRenderList:R,dispose:b}}function Mf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=m(null);let a=r,o=!1;function l(F,K,U,W,Q){let j=!1;const G=v(F,W,U,K);a!==G&&(a=G,h(a.object)),j=S(F,W,U,Q),j&&T(F,W,U,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(F,K,U,W),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function c(){return e.createVertexArray()}function h(F){return e.bindVertexArray(F)}function g(F){return e.deleteVertexArray(F)}function v(F,K,U,W){const Q=W.wireframe===!0;let j=i[K.id];j===void 0&&(j={},i[K.id]=j);const G=F.isInstancedMesh===!0?F.id:0;let J=j[G];J===void 0&&(J={},j[G]=J);let q=J[U.id];q===void 0&&(q={},J[U.id]=q);let te=q[Q];return te===void 0&&(te=m(c()),q[Q]=te),te}function m(F){const K=[],U=[],W=[];for(let Q=0;Q<t;Q++)K[Q]=0,U[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:U,attributeDivisors:W,object:F,attributes:{},index:null}}function S(F,K,U,W){const Q=a.attributes,j=K.attributes;let G=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){const Me=Q[q];let xe=j[q];if(xe===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(xe=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(xe=F.instanceColor)),Me===void 0||Me.attribute!==xe||xe&&Me.data!==xe.data)return!0;G++}return a.attributesNum!==G||a.index!==W}function T(F,K,U,W){const Q={},j=K.attributes;let G=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){let Me=j[q];Me===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Me=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Me=F.instanceColor));const xe={};xe.attribute=Me,Me&&Me.data&&(xe.data=Me.data),Q[q]=xe,G++}a.attributes=Q,a.attributesNum=G,a.index=W}function w(){const F=a.newAttributes;for(let K=0,U=F.length;K<U;K++)F[K]=0}function p(F){d(F,0)}function d(F,K){const U=a.newAttributes,W=a.enabledAttributes,Q=a.attributeDivisors;U[F]=1,W[F]===0&&(e.enableVertexAttribArray(F),W[F]=1),Q[F]!==K&&(e.vertexAttribDivisor(F,K),Q[F]=K)}function R(){const F=a.newAttributes,K=a.enabledAttributes;for(let U=0,W=K.length;U<W;U++)K[U]!==F[U]&&(e.disableVertexAttribArray(U),K[U]=0)}function N(F,K,U,W,Q,j,G){G===!0?e.vertexAttribIPointer(F,K,U,Q,j):e.vertexAttribPointer(F,K,U,W,Q,j)}function b(F,K,U,W){w();const Q=W.attributes,j=U.getAttributes(),G=K.defaultAttributeValues;for(const J in j){const q=j[J];if(q.location>=0){let te=Q[J];if(te===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){const Me=te.normalized,xe=te.itemSize,We=n.get(te);if(We===void 0)continue;const X=We.buffer,pe=We.type,ve=We.bytesPerElement,be=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===ha;if(te.isInterleavedBufferAttribute){const he=te.data,ye=he.isInterleavedBuffer===!0?he.stride:he.itemSize,vt=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)d(q.location+Le,he.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le);e.bindBuffer(e.ARRAY_BUFFER,X);for(let Le=0;Le<q.locationSize;Le++)N(q.location+Le,xe/q.locationSize,pe,Me,ye*ve,(vt+xe/q.locationSize*Le)*ve,be)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)d(q.location+he,te.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<q.locationSize;he++)p(q.location+he);e.bindBuffer(e.ARRAY_BUFFER,X);for(let he=0;he<q.locationSize;he++)N(q.location+he,xe/q.locationSize,pe,Me,xe*ve,xe/q.locationSize*he*ve,be)}}else if(G!==void 0){const Me=G[J];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(q.location,Me);break;case 3:e.vertexAttrib3fv(q.location,Me);break;case 4:e.vertexAttrib4fv(q.location,Me);break;default:e.vertexAttrib1fv(q.location,Me)}}}}R()}function L(){H();for(const F in i){const K=i[F];for(const U in K){const W=K[U];for(const Q in W){const j=W[Q];for(const G in j)g(j[G].object),delete j[G];delete W[Q]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;const K=i[F.id];for(const U in K){const W=K[U];for(const Q in W){const j=W[Q];for(const G in j)g(j[G].object),delete j[G];delete W[Q]}}delete i[F.id]}function s(F){for(const K in i){const U=i[K];for(const W in U){const Q=U[W];if(Q[F.id]===void 0)continue;const j=Q[F.id];for(const G in j)g(j[G].object),delete j[G];delete Q[F.id]}}}function E(F){for(const K in i){const U=i[K],W=F.isInstancedMesh===!0?F.id:0,Q=U[W];if(Q!==void 0){for(const j in Q){const G=Q[j];for(const J in G)g(G[J].object),delete G[J];delete Q[j]}delete U[W],Object.keys(U).length===0&&delete i[K]}}}function H(){P(),o=!0,a!==r&&(a=r,h(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:H,resetDefaultState:P,dispose:L,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:s,initAttributes:w,enableAttribute:p,disableUnusedAttributes:R}}function xf(e,n,t){let i;function r(c){i=c}function a(c,h){e.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,g){g!==0&&(e.drawArraysInstanced(i,c,h,g),t.update(h,i,g))}function l(c,h,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,g);let m=0;for(let S=0;S<g;S++)m+=h[S];t.update(m,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=l}function Tf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(s){return!(s!==Zt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(s){const E=s===Xt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==Gt&&s!==Wt&&!E&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const g=c(h);g!==h&&(ze("WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);const v=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),N=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:v,maxTextures:S,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:b,maxSamples:L,samples:M}}function Rf(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new To,l=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,m){const S=v.length!==0||m||i!==0||r;return r=m,i=v.length,S},this.beginShadows=function(){a=!0,g(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,m){t=g(v,m,0)},this.setState=function(v,m,S){const T=v.clippingPlanes,w=v.clipIntersection,p=v.clipShadows,d=e.get(v);if(!r||T===null||T.length===0||a&&!p)a?g(null):h();else{const R=a?0:i,N=R*4;let b=d.clippingState||null;c.value=b,b=g(T,m,N,S);for(let L=0;L!==N;++L)b[L]=t[L];d.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=R}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function g(v,m,S,T){const w=v!==null?v.length:0;let p=null;if(w!==0){if(p=c.value,T!==!0||p===null){const d=S+w*4,R=m.matrixWorldInverse;l.getNormalMatrix(R),(p===null||p.length<d)&&(p=new Float32Array(d));for(let N=0,b=S;N!==w;++N,b+=4)o.copy(v[N]).applyMatrix4(R,l),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=w,n.numIntersection=0,p}}const br=256,Af=3,bf=20,Ia=256,Ua=16,Cf=3,Lf=new Ge,Pf=new ke;class Wn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Na(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:l=Lf}=a,c=this._renderer;this._setSize(o);const h=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const v=c.autoClear,m=c.autoClearColor,S=c.autoClearDepth,T=c.autoClearStencil,w=n.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(n.background=c.getClearColor(Pf));const p=new vi(i,r,g);return p.position.copy(l),p.update(c,n),c.autoClear=v,c.autoClearColor=m,c.autoClearDepth=S,c.autoClearStencil=T,n.background=w,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(br,li(n))}_fromTexture(n,t){n.mapping===fn||n.mapping===tn?this._setSize(n.image.length===0?br:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=kn(n,!1,!1),i=Math.log2(n)-Af;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=wf(),this._integrationMaterial=Nf());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ua);for(let o=0;o<=i;o++){const l=Wn.lodToRoughness(o,i);if(o>i-Cf)a.roughness.value=l,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(Ia*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Df());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(a,0,i)}}function wf(){return mn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ia}u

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
	`)}function Nf(){return mn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ua}},`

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
	`)}function Df(){return mn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bf}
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
	`)}function If(e){let n=new WeakMap,t=new WeakMap,i=null;function r(m,S=!1){return m==null?null:S?o(m):a(m)}function a(m){if(m&&m.isTexture){const S=m.mapping;if(S===yn||S===On)if(n.has(m)){const T=n.get(m).texture;return l(T,m.mapping)}else{const T=m.image;if(T&&T.height>0){const w=new Ei(T.height);return w.fromEquirectangularTexture(e,m),n.set(m,w),m.addEventListener("dispose",h),l(w.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const S=m.mapping,T=S===yn||S===On,w=S===fn||S===tn;if(T||w){let p=t.get(m);const d=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new Wn(e)),p=T?i.fromEquirectangular(m,p):i.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),p.texture;if(p!==void 0)return p.texture;{const R=m.image;return T&&R&&R.height>0||w&&R&&c(R)?(i===null&&(i=new Wn(e)),p=T?i.fromEquirectangular(m):i.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),m.addEventListener("dispose",g),p.texture):null}}}return m}function l(m,S){return S===yn?m.mapping=fn:S===On&&(m.mapping=tn),m}function c(m){let S=0;const T=6;for(let w=0;w<T;w++)m[w]!==void 0&&S++;return S===T}function h(m){const S=m.target;S.removeEventListener("dispose",h);const T=n.get(S);T!==void 0&&(n.delete(S),T.dispose())}function g(m){const S=m.target;S.removeEventListener("dispose",g);const T=t.get(S);T!==void 0&&(t.delete(S),T.dispose())}function v(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:v}}function Uf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ra("WebGLRenderer: "+i+" extension not supported."),r}}}function yf(e,n,t,i){const r={},a=new WeakMap,o=new FinalizationRegistry(T=>delete r[T]);function l(T){c(T.target)}function c(T){T.index!==null&&n.remove(T.index);for(const p in T.attributes)n.remove(T.attributes[p]);T.removeEventListener("dispose",l),delete r[T.id],o.unregister(T);const w=a.get(T);w&&(n.remove(w),a.delete(T)),i.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,t.memory.geometries--}function h(T,w){return r[w.id]!==void 0||(w.addEventListener("dispose",l),r[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function g(T){const w=T.attributes;for(const p in w)n.update(w[p],e.ARRAY_BUFFER)}function v(T){const w=T.index,p=T.attributes.position;let d=0;if(p===void 0)return;const R=w!==null?w.count:p.count-1,N=p.count>=65535?jo:Qo,b=new N(Math.ceil(R/3)*6,1),L=b.array;if(w!==null){const s=w.array;d=w.version;for(let E=0,H=0;E<R;E+=3){const P=s[E+0],F=s[E+1],K=s[E+2];L[H++]=P,L[H++]=F,L[H++]=F,L[H++]=K,L[H++]=K,L[H++]=P}}else{d=p.version;for(let s=0,E=0;s<R;s+=3){const H=s+0,P=s+1,F=s+2;L[E++]=H,L[E++]=P,L[E++]=P,L[E++]=F,L[E++]=F,L[E++]=H}}b.version=d;const M=a.get(T);M&&n.remove(M),a.set(T,b)}function m(T){const w=a.get(T);if(w){const p=T.index;p!==null&&w.version<p.version&&v(T)}else v(T);return a.get(T)}function S(){for(const T in r){const w=r[T].deref();w!==void 0&&c(w)}}return{get:h,update:g,getWireframeAttribute:m,dispose:S}}function Of(e,n,t){let i;function r(v){i=v}let a,o;function l(v){a=v.type,o=v.bytesPerElement}function c(v,m){e.drawElements(i,m,a,v*o),t.update(m,i,1)}function h(v,m,S){S!==0&&(e.drawElementsInstanced(i,m,a,v*o,S),t.update(m,i,S))}function g(v,m,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,v,0,S);let w=0;for(let p=0;p<S;p++)w+=m[p];t.update(w,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=g}function Ff(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,l){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=l*(a/3);break;case e.LINES:t.lines+=l*(a/2);break;case e.LINE_STRIP:t.lines+=l*(a-1);break;case e.LINE_LOOP:t.lines+=l*a;break;case e.POINTS:t.points+=l*a;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Bf(e,n,t){const i=new WeakMap,r=new Mt;function a(o,l,c){const h=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,v=g!==void 0?g.length:0;let m=i.get(l);if(m===void 0||m.count!==v){let H=function(){s.dispose(),i.delete(l),l.removeEventListener("dispose",H)};m!==void 0&&m.texture.dispose();const S=l.morphAttributes.position!==void 0,T=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],R=l.morphAttributes.color||[];let N=0;S===!0&&(N=1),T===!0&&(N=2),w===!0&&(N=3);let b=l.attributes.position.count*N,L=1;b>n.maxTextureSize&&(L=Math.ceil(b/n.maxTextureSize),b=n.maxTextureSize);const M=new Float32Array(b*L*4*v),s=new ma(M,b,L,v);s.type=Wt,s.needsUpdate=!0;const E=N*4;for(let P=0;P<v;P++){const F=p[P],K=d[P],U=R[P],W=b*L*4*P;for(let Q=0;Q<F.count;Q++){const j=Q*E;S===!0&&(r.fromBufferAttribute(F,Q),M[W+j+0]=r.x,M[W+j+1]=r.y,M[W+j+2]=r.z,M[W+j+3]=0),T===!0&&(r.fromBufferAttribute(K,Q),M[W+j+4]=r.x,M[W+j+5]=r.y,M[W+j+6]=r.z,M[W+j+7]=0),w===!0&&(r.fromBufferAttribute(U,Q),M[W+j+8]=r.x,M[W+j+9]=r.y,M[W+j+10]=r.z,M[W+j+11]=U.itemSize===4?r.w:1)}}m={count:v,texture:s,size:new mt(b,L)},i.set(l,m),l.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let S=0;for(let w=0;w<h.length;w++)S+=h[w];const T=l.morphTargetsRelative?1:1-S;c.getUniforms().setValue(e,"morphTargetBaseInfluence",T),c.getUniforms().setValue(e,"morphTargetInfluences",h)}c.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:a}}function Gf(e,n,t,i,r){let a=new WeakMap;function o(h){const g=r.render.frame,v=h.geometry,m=n.get(h,v);if(a.get(m)!==g&&(n.update(m),a.set(m,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),a.get(h)!==g&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),a.set(h,g))),h.isSkinnedMesh){const S=h.skeleton;a.get(S)!==g&&(S.update(),a.set(S,g))}return m}function l(){a=new WeakMap}function c(h){const g=h.target;g.removeEventListener("dispose",c),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}const Hf={[Ta]:"LINEAR_TONE_MAPPING",[xa]:"REINHARD_TONE_MAPPING",[Ma]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[Sa]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[ga]:"CUSTOM_TONE_MAPPING"};function Vf(e,n,t,i,r,a){const o=new Vt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,h=null;const g=new zn;g.setAttribute("position",new yi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new yi([0,2,0,0,2,0],2));const v=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new gt(g,v),S=new ia(-1,1,1,-1,0,1);let T=null,w=null,p=!1,d,R=null,N=[],b=!1,L=performance.now();this.setSize=function(M,s){o.setSize(M,s),l!==null&&l.setSize(M,s),c!==null&&c.setSize(M,s);for(let E=0;E<N.length;E++){const H=N[E];H.setSize&&H.setSize(M,s)}},this.setEffects=function(M){N=M,b=N.length>0&&N[0].isRenderPass===!0;const s=o.width,E=o.height;N.length>0&&l===null&&(l=new Vt(s,E,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),c=new Vt(s,E,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));const H=r===!0&&N.some(P=>P.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&h===null&&(h=new An(s,E),a===!0&&(h.format=Yt,h.type=hn)),o.dispose(),o.depthTexture=H?h:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let P=0;P<N.length;P++){const F=N[P];F.setSize&&F.setSize(s,E),H&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(M,s){if(p||M.toneMapping===zt&&N.length===0)return!1;if(R=s,s!==null){const E=s.width,H=s.height;(o.width!==E||o.height!==H)&&this.setSize(E,H)}return b===!1&&M.setRenderTarget(o),d=M.toneMapping,M.toneMapping=zt,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=d,p=!0;const s=performance.now(),E=(s-L)/1e3;L=s;let H=o,P=l;for(let F=0;F<N.length;F++){const K=N[F];K.enabled!==!1&&(K.render(M,P,H,E),K.needsSwap!==!1&&(H=P,P=P===l?c:l))}if(T!==M.outputColorSpace||w!==M.toneMapping){T=M.outputColorSpace,w=M.toneMapping,v.defines={},$e.getTransfer(T)===qe&&(v.defines.SRGB_TRANSFER="");const F=Hf[w];F&&(v.defines[F]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=H.texture,M.setRenderTarget(R),M.render(m,S),R=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),g.dispose(),v.dispose()}}const ya=new pi,Oa=new An(1,1),Fa=new na(1),Ba=new ma,Ga=new rs,Ha=new da,Cr=[],Lr=[],Pr=new Float32Array(16),wr=new Float32Array(9),Nr=new Float32Array(4);function _n(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Cr[r];if(a===void 0&&(a=new Float32Array(r),Cr[r]=a),n!==0){i.toArray(a,0);for(let o=1,l=0;o!==n;++o)l+=t,e[o].toArray(a,l)}return a}function lt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Kn(e,n){let t=Lr[n];t===void 0&&(t=new Int32Array(n),Lr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function kf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(lt(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function Xf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function Kf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Nr.set(i),e.uniformMatrix2fv(this.addr,!1,Nr),ct(t,i)}}function qf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;wr.set(i),e.uniformMatrix3fv(this.addr,!1,wr),ct(t,i)}}function Yf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Pr.set(i),e.uniformMatrix4fv(this.addr,!1,Pr),ct(t,i)}}function Zf(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function $f(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function Qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function Jf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function eu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function tu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function nu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function qn(e){return e.version===0&&(e.compareFunction=ta,e.needsUpdate=!0),e}function iu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=qn(Oa):a=ya,t.setTexture2D(n||a,r)}function ru(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Ga,r)}function au(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=qn(Fa):a=Ha,t.setTextureCube(n||a,r)}function ou(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Ba,r)}function su(e){switch(e){case 5126:return kf;case 35664:return Wf;case 35665:return zf;case 35666:return Xf;case 35674:return Kf;case 35675:return qf;case 35676:return Yf;case 5124:case 35670:return Zf;case 35667:case 35671:return $f;case 35668:case 35672:return jf;case 35669:case 35673:return Qf;case 5125:return Jf;case 36294:return eu;case 36295:return tu;case 36296:return nu;case 35678:case 36198:case 36298:case 36306:case 35682:return iu;case 35679:case 36299:case 36307:return ru;case 35680:case 36300:case 36308:case 36293:return au;case 36289:case 36303:case 36311:case 36292:return ou}}function lu(e,n){e.uniform1fv(this.addr,n)}function cu(e,n){const t=_n(n,this.size,2);e.uniform2fv(this.addr,t)}function fu(e,n){const t=_n(n,this.size,3);e.uniform3fv(this.addr,t)}function uu(e,n){const t=_n(n,this.size,4);e.uniform4fv(this.addr,t)}function du(e,n){const t=_n(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function pu(e,n){const t=_n(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function hu(e,n){const t=_n(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function mu(e,n){e.uniform1iv(this.addr,n)}function _u(e,n){e.uniform2iv(this.addr,n)}function gu(e,n){e.uniform3iv(this.addr,n)}function vu(e,n){e.uniform4iv(this.addr,n)}function Su(e,n){e.uniform1uiv(this.addr,n)}function Eu(e,n){e.uniform2uiv(this.addr,n)}function Mu(e,n){e.uniform3uiv(this.addr,n)}function xu(e,n){e.uniform4uiv(this.addr,n)}function Tu(e,n,t){const i=this.cache,r=n.length,a=Kn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=qn(Oa):o=ya;for(let l=0;l!==r;++l)t.setTexture2D(n[l]||o,a[l])}function Ru(e,n,t){const i=this.cache,r=n.length,a=Kn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Ga,a[o])}function Au(e,n,t){const i=this.cache,r=n.length,a=Kn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=qn(Fa):o=Ha;for(let l=0;l!==r;++l)t.setTextureCube(n[l]||o,a[l])}function bu(e,n,t){const i=this.cache,r=n.length,a=Kn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||Ba,a[o])}function Cu(e){switch(e){case 5126:return lu;case 35664:return cu;case 35665:return fu;case 35666:return uu;case 35674:return du;case 35675:return pu;case 35676:return hu;case 5124:case 35670:return mu;case 35667:case 35671:return _u;case 35668:case 35672:return gu;case 35669:case 35673:return vu;case 5125:return Su;case 36294:return Eu;case 36295:return Mu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Tu;case 35679:case 36299:case 36307:return Ru;case 35680:case 36300:case 36308:case 36293:return Au;case 36289:case 36303:case 36311:case 36292:return bu}}class Lu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=su(t.type)}}class Pu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cu(t.type)}}class wu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const l=r[a];l.setValue(n,t[l.id],i)}}}const ii=/(\w+)(\])?(\[|\.)?/g;function Dr(e,n){e.seq.push(n),e.map[n.id]=n}function Nu(e,n,t){const i=e.name,r=i.length;for(ii.lastIndex=0;;){const a=ii.exec(i),o=ii.lastIndex;let l=a[1];const c=a[2]==="]",h=a[3];if(c&&(l=l|0),h===void 0||h==="["&&o+2===r){Dr(t,h===void 0?new Lu(l,e,n):new Pu(l,e,n));break}else{let v=t.map[l];v===void 0&&(v=new wu(l),Dr(t,v)),t=v}}}class Fn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=n.getActiveUniform(t,o),c=n.getUniformLocation(t,l.name);Nu(l,c,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const l=t[a],c=i[l.id];c.needsUpdate!==!1&&l.setValue(n,c.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function Ir(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Du=37297;let Iu=0;function Uu(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const l=o+1;i.push(`${l===n?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}const Ur=new Be;function yu(e){$e._getMatrix(Ur,$e.workingColorSpace,e);const n=`mat3( ${Ur.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(e)){case _a:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function yr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Uu(e.getShaderSource(n),l)}else return a}function Ou(e,n){const t=yu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fu={[Ta]:"Linear",[xa]:"Reinhard",[Ma]:"Cineon",[Ea]:"ACESFilmic",[Sa]:"AgX",[va]:"Neutral",[ga]:"Custom"};function Bu(e,n){const t=Fu[n];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pn=new Ge;function Gu(){$e.getLuminanceCoefficients(Pn);const e=Pn.x.toFixed(4),n=Pn.y.toFixed(4),t=Pn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tn).join(`
`)}function Vu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function ku(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let l=1;a.type===e.FLOAT_MAT2&&(l=2),a.type===e.FLOAT_MAT3&&(l=3),a.type===e.FLOAT_MAT4&&(l=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:l}}return t}function Tn(e){return e!==""}function Or(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Fr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Wu=/^[ \t]*#include +<([\w\d./]+)>/gm;function mi(e){return e.replace(Wu,zu)}function zu(e,n){const t=De[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return mi(t)}const Xu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Br(e){return e.replace(Xu,Ku)}function Ku(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Gr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const qu={[Dn]:"SHADOWMAP_TYPE_PCF",[Mn]:"SHADOWMAP_TYPE_VSM"};function Yu(e){return qu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zu={[tn]:"ENVMAP_MODE_REFRACTION"};function $u(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Zu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ju={[is]:"ENVMAP_BLENDING_MULTIPLY",[ns]:"ENVMAP_BLENDING_MIX",[ts]:"ENVMAP_BLENDING_ADD"};function Qu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ju[e.combine]||"ENVMAP_BLENDING_NONE"}function Ju(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=Yu(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=$u(t),v=Qu(t),m=Hu(t),S=Vu(a),T=r.createProgram();let w,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Tn).join(`
`),w.length>0&&(w+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Tn).join(`
`),p.length>0&&(p+=`
`)):(w=[Gr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tn).join(`
`),p=[Gr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zt?"#define TONE_MAPPING":"",t.toneMapping!==zt?De.tonemapping_pars_fragment:"",t.toneMapping!==zt?Bu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Ou("linearToOutputTexel",t.outputColorSpace),Gu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tn).join(`
`)),o=mi(o),o=Or(o,t),o=Fr(o,t),l=mi(l),l=Or(l,t),l=Fr(l,t),o=Br(o),l=Br(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,p=["#define varying in",t.glslVersion===vr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const R=d+w+o,N=d+p+l,b=Ir(r,r.VERTEX_SHADER,R),L=Ir(r,r.FRAGMENT_SHADER,N);r.attachShader(T,b),r.attachShader(T,L),t.index0AttributeName!==void 0?r.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function M(P){if(e.debug.checkShaderErrors){const F=r.getProgramInfoLog(T)||"",K=r.getShaderInfoLog(b)||"",U=r.getShaderInfoLog(L)||"",W=F.trim(),Q=K.trim(),j=U.trim();let G=!0,J=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,T,b,L);else{const q=yr(r,b,"vertex"),te=yr(r,L,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+q+`
`+te)}else W!==""?ze("WebGLProgram: Program Info Log:",W):(Q===""||j==="")&&(J=!1);J&&(P.diagnostics={runnable:G,programLog:W,vertexShader:{log:Q,prefix:w},fragmentShader:{log:j,prefix:p}})}r.deleteShader(b),r.deleteShader(L),s=new Fn(r,T),E=ku(r,T)}let s;this.getUniforms=function(){return s===void 0&&M(this),s};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(T,Du)),H},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iu++,this.cacheKey=n,this.usedTimes=1,this.program=T,this.vertexShader=b,this.fragmentShader=L,this}let ed=0;class td{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new nd(n),t.set(n,i)),i}}class nd{constructor(n){this.id=ed++,this.code=n,this.usedTimes=0}}function id(e){return e===dn||e===ui||e===di}function rd(e,n,t,i,r,a){const o=new Jo,l=new td,c=new Set,h=[],g=new Map,v=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(s){return c.add(s),s===0?"uv":`uv${s}`}function T(s,E,H,P,F,K){const U=P.fog,W=F.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?P.environment:null,j=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,G=n.get(s.envMap||Q,j),J=m[s.type];let q=i.precision;s.precision!==null&&(q=i.getMaxPrecision(s.precision),q!==s.precision&&ze("WebGLProgram.getParameters:",s.precision,"not supported, using",q,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=te!==void 0?te.length:0;let xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let We,X,pe,ve;if(J){const fe=Bt[J];We=fe.vertexShader,X=fe.fragmentShader}else{We=s.vertexShader,X=s.fragmentShader;const fe=l.getVertexShaderStage(s),Ne=l.getFragmentShaderStage(s);l.update(s,fe,Ne),pe=fe.id,ve=Ne.id}const be=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),ye=F.isInstancedMesh===!0,vt=F.isBatchedMesh===!0,Le=!!s.map,Ye=!!s.matcap,je=!!G,Oe=je&&G.isPMREMTexture===!0,ut=!!s.aoMap,it=!!s.lightMap,At=!!s.bumpMap&&s.wireframe===!1,Qe=!!s.normalMap,wt=!!s.displacementMap,dt=!!s.emissiveMap,Rt=!!s.metalnessMap,bt=!!s.roughnessMap,Ct=s.anisotropy>0,C=s.clearcoat>0,Lt=s.diffuseRoughness>0,Je=s.dispersion>0,et=s.retroreflectivity>0,re=s.iridescence>0,ot=s.sheen>0,Re=s.transmission>0,Pe=Ct&&!!s.anisotropyMap,_=C&&!!s.clearcoatMap,f=C&&!!s.clearcoatNormalMap,D=C&&!!s.clearcoatRoughnessMap,Y=Lt&&!!s.diffuseRoughnessMap,z=re&&!!s.iridescenceMap,ne=re&&!!s.iridescenceThicknessMap,ae=ot&&!!s.sheenColorMap,V=ot&&!!s.sheenRoughnessMap,k=!!s.specularMap,ie=!!s.specularColorMap,me=!!s.specularIntensityMap,x=Re&&!!s.transmissionMap,B=Re&&!!s.thicknessMap,Z=!!s.gradientMap,ee=!!s.alphaMap,le=s.alphaTest>0,ce=!!s.alphaHash,Ae=!!s.extensions;let $=zt;s.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&($=e.toneMapping);const we=Oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ee={shaderID:J,shaderType:s.type,shaderName:s.name,vertexShader:We,fragmentShader:X,defines:s.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:q,batching:vt,batchingColor:vt&&F._colorsTexture!==null,instancing:ye,instancingColor:ye&&F.instanceColor!==null,instancingMorph:ye&&F.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Le,matcap:Ye,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?we.length-1:null,envMapSize:Oe?we[0].width:null,aoMap:ut,lightMap:it,bumpMap:At,normalMap:Qe,displacementMap:wt,emissiveMap:dt,normalMapObjectSpace:Qe&&s.normalMapType===Wo,normalMapTangentSpace:Qe&&s.normalMapType===Hi,packedNormalMap:Qe&&s.normalMapType===Hi&&id(s.normalMap.format),metalnessMap:Rt,roughnessMap:bt,anisotropy:Ct,anisotropyMap:Pe,clearcoat:C,clearcoatMap:_,clearcoatNormalMap:f,clearcoatRoughnessMap:D,diffuseRoughness:Lt,diffuseRoughnessMap:Y,dispersion:Je,retroreflection:et,iridescence:re,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:ot,sheenColorMap:ae,sheenRoughnessMap:V,specularMap:k,specularColorMap:ie,specularIntensityMap:me,transmission:Re,transmissionMap:x,thicknessMap:B,gradientMap:Z,opaque:s.transparent===!1&&s.blending===Un&&s.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:ce,combine:s.combine,mapUv:Le&&S(s.map.channel),aoMapUv:ut&&S(s.aoMap.channel),lightMapUv:it&&S(s.lightMap.channel),bumpMapUv:At&&S(s.bumpMap.channel),normalMapUv:Qe&&S(s.normalMap.channel),displacementMapUv:wt&&S(s.displacementMap.channel),emissiveMapUv:dt&&S(s.emissiveMap.channel),metalnessMapUv:Rt&&S(s.metalnessMap.channel),roughnessMapUv:bt&&S(s.roughnessMap.channel),anisotropyMapUv:Pe&&S(s.anisotropyMap.channel),clearcoatMapUv:_&&S(s.clearcoatMap.channel),clearcoatNormalMapUv:f&&S(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&S(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&S(s.diffuseRoughnessMap.channel),iridescenceMapUv:z&&S(s.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&S(s.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&S(s.sheenColorMap.channel),sheenRoughnessMapUv:V&&S(s.sheenRoughnessMap.channel),specularMapUv:k&&S(s.specularMap.channel),specularColorMapUv:ie&&S(s.specularColorMap.channel),specularIntensityMapUv:me&&S(s.specularIntensityMap.channel),transmissionMapUv:x&&S(s.transmissionMap.channel),thicknessMapUv:B&&S(s.thicknessMap.channel),alphaMapUv:ee&&S(s.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Qe||Ct),vertexNormals:!!W.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Le||ee),fog:!!U,useFog:s.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||W.attributes.normal===void 0&&Qe===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:xe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(fe=>fe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&H.length>0,shadowMapType:e.shadowMap.type,toneMapping:$,decodeVideoTexture:Le&&s.map.isVideoTexture===!0&&$e.getTransfer(s.map.colorSpace)===qe,decodeVideoTextureEmissive:dt&&s.emissiveMap.isVideoTexture===!0&&$e.getTransfer(s.emissiveMap.colorSpace)===qe,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Ht,flipSided:s.side===Tt,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Ae&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&s.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function w(s){const E=[];if(s.shaderID?E.push(s.shaderID):(E.push(s.customVertexShaderID),E.push(s.customFragmentShaderID)),s.defines!==void 0)for(const H in s.defines)E.push(H),E.push(s.defines[H]);return s.isRawShaderMaterial===!1&&(p(E,s),d(E,s)),E.push(s.customProgramCacheKey),E.join()}function p(s,E){s.push(E.precision),s.push(E.outputColorSpace),s.push(E.envMapMode),s.push(E.envMapPMREM),s.push(E.envMapMaxLod),s.push(E.envMapSize),s.push(E.mapUv),s.push(E.alphaMapUv),s.push(E.lightMapUv),s.push(E.aoMapUv),s.push(E.bumpMapUv),s.push(E.normalMapUv),s.push(E.displacementMapUv),s.push(E.emissiveMapUv),s.push(E.metalnessMapUv),s.push(E.roughnessMapUv),s.push(E.anisotropyMapUv),s.push(E.clearcoatMapUv),s.push(E.clearcoatNormalMapUv),s.push(E.clearcoatRoughnessMapUv),s.push(E.diffuseRoughnessMapUv),s.push(E.iridescenceMapUv),s.push(E.iridescenceThicknessMapUv),s.push(E.sheenColorMapUv),s.push(E.sheenRoughnessMapUv),s.push(E.specularMapUv),s.push(E.specularColorMapUv),s.push(E.specularIntensityMapUv),s.push(E.transmissionMapUv),s.push(E.thicknessMapUv),s.push(E.combine),s.push(E.fogExp2),s.push(E.sizeAttenuation),s.push(E.morphTargetsCount),s.push(E.numSunLights),s.push(E.numDirLights),s.push(E.numPointLights),s.push(E.numSpotLights),s.push(E.numSpotLightMaps),s.push(E.numHemiLights),s.push(E.numRectAreaLights),s.push(E.numSunLightShadows),s.push(E.numDirLightShadows),s.push(E.numPointLightShadows),s.push(E.numSpotLightShadows),s.push(E.numSpotLightShadowsWithMaps),s.push(E.numLightProbeGrids),s.push(E.shadowMapType),s.push(E.toneMapping),s.push(E.numClippingPlanes),s.push(E.numClipIntersection),s.push(E.depthPacking)}function d(s,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function R(s){const E=m[s.type];let H;if(E){const P=Bt[E];H=ko.clone(P.uniforms)}else H=s.uniforms;return H}function N(s,E){let H=g.get(E);return H!==void 0?++H.usedTimes:(H=new Ju(e,E,s,r),h.push(H),g.set(E,H)),H}function b(s){if(--s.usedTimes===0){const E=h.indexOf(s);h[E]=h[h.length-1],h.pop(),g.delete(s.cacheKey),s.destroy()}}function L(s){l.remove(s)}function M(){l.dispose()}return{getParameters:T,getProgramCacheKey:w,getUniforms:R,acquireProgram:N,releaseProgram:b,releaseShaderCache:L,programs:h,dispose:M}}function ad(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let l=e.get(o);return l===void 0&&(l={},e.set(o,l)),l}function i(o){e.delete(o)}function r(o,l,c){e.get(o)[l]=c}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function od(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Hr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Vr(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(m){let S=0;return m.isInstancedMesh&&(S+=2),m.isSkinnedMesh&&(S+=1),S}function l(m,S,T,w,p,d){let R=e[n];return R===void 0?(R={id:m.id,object:m,geometry:S,material:T,materialVariant:o(m),groupOrder:w,renderOrder:m.renderOrder,z:p,group:d},e[n]=R):(R.id=m.id,R.object=m,R.geometry=S,R.material=T,R.materialVariant=o(m),R.groupOrder=w,R.renderOrder=m.renderOrder,R.z=p,R.group=d),n++,R}function c(m,S,T,w,p,d,R){R.reversedDepth===!0&&(p=-p);const N=l(m,S,T,w,p,d);T.transmission>0?i.push(N):T.transparent===!0?r.push(N):t.push(N)}function h(m,S,T,w,p,d){const R=l(m,S,T,w,p,d);T.transmission>0?i.unshift(R):T.transparent===!0?r.unshift(R):t.unshift(R)}function g(m,S){t.length>1&&t.sort(m||od),i.length>1&&i.sort(S||Hr),r.length>1&&r.sort(S||Hr)}function v(){for(let m=n,S=e.length;m<S;m++){const T=e[m];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:c,unshift:h,finish:v,sort:g}}function sd(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new Vr,e.set(i,[o])):r>=a.length?(o=new Vr,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function ld(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ge,color:new ke};break;case"SpotLight":t={position:new Ge,direction:new Ge,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ge,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ge,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new Ge,halfWidth:new Ge,halfHeight:new Ge};break}return e[n.id]=t,t}}}function cd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let fd=0;function ud(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function dd(e){const n=new ld,t=cd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Ge,a=new kt,o=new kt;function l(h){let g=0,v=0,m=0,S=0,T=0,w=0,p=0,d=0,R=0,N=0,b=0,L=0,M=0,s=0,E=0,H=0;h.sort(ud);for(let F=0,K=h.length;F<K;F++){const U=h[F],W=U.color,Q=U.intensity,j=U.distance;let G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===dn?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)g+=W.r*Q,v+=W.g*Q,m+=W.b*Q;else if(U.isSunLight){const J=n.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[T]=te,i.sunShadowMap[T]=G;const Me=q.getViewportCount();for(let xe=0;xe<Me;xe++)i.sunShadowMatrix[w+xe]=q.getMatrix(xe),i.sunShadowCascade[w+xe]=q._cascadeData[xe];w+=Me,T++}i.sun[S]=J,S++}else if(U.isDirectionalLight){const J=n.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=U.shadow.matrix,L++}i.directional[p]=J,p++}else if(U.isSpotLight){const J=n.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(W).multiplyScalar(Q),J.distance=j,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[R]=J;const q=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,q.updateMatrices(U),U.castShadow&&H++),i.spotLightMatrix[R]=q.matrix,U.castShadow){const te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.spotShadow[R]=te,i.spotShadowMap[R]=G,s++}R++}else if(U.isRectAreaLight){const J=n.get(U);J.color.copy(W).multiplyScalar(Q),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[N]=J,N++}else if(U.isPointLight){const J=n.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){const q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,i.pointShadow[d]=te,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=U.shadow.matrix,M++}i.point[d]=J,d++}else if(U.isHemisphereLight){const J=n.get(U);J.skyColor.copy(U.color).multiplyScalar(Q),J.groundColor.copy(U.groundColor).multiplyScalar(Q),i.hemi[b]=J,b++}}N>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=v,i.ambient[2]=m;const P=i.hash;(P.sunLength!==S||P.directionalLength!==p||P.pointLength!==d||P.spotLength!==R||P.rectAreaLength!==N||P.hemiLength!==b||P.numSunShadows!==T||P.numDirectionalShadows!==L||P.numPointShadows!==M||P.numSpotShadows!==s||P.numSpotMaps!==E)&&(i.sun.length=S,i.directional.length=p,i.spot.length=R,i.rectArea.length=N,i.point.length=d,i.hemi.length=b,i.sunShadow.length=T,i.sunShadowMap.length=T,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+E-H,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=H,P.sunLength=S,P.directionalLength=p,P.pointLength=d,P.spotLength=R,P.rectAreaLength=N,P.hemiLength=b,P.numSunShadows=T,P.numDirectionalShadows=L,P.numPointShadows=M,P.numSpotShadows=s,P.numSpotMaps=E,i.version=fd++)}function c(h,g){let v=0,m=0,S=0,T=0,w=0,p=0;const d=g.matrixWorldInverse;for(let R=0,N=h.length;R<N;R++){const b=h[R];if(b.isSunLight){const L=i.sun[v];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(d),v++}else if(b.isDirectionalLight){const L=i.directional[m];L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),m++}else if(b.isSpotLight){const L=i.spot[T];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),T++}else if(b.isRectAreaLight){const L=i.rectArea[w];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),w++}else if(b.isPointLight){const L=i.point[S];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),S++}else if(b.isHemisphereLight){const L=i.hemi[p];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(d),p++}}}return{setup:l,setupView:c,state:i}}function kr(e){const n=new dd(e),t=[],i=[],r=[];function a(v){g.camera=v,t.length=0,i.length=0,r.length=0}function o(v){v.isLightProbeGrid?r.push(v):t.push(v)}function l(v){i.push(v)}function c(){n.setup(t),r.sort((v,m)=>v.priority-m.priority||v.id-m.id)}function h(v){n.setupView(t,v)}const g={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:g,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l}}function pd(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let l;return o===void 0?(l=new kr(e),n.set(r,[l])):a>=o.length?(l=new kr(e),o.push(l)):l=o[a],l}function i(){n=new WeakMap}return{get:t,dispose:i}}const hd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,md=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_d=[new Ge(1,0,0),new Ge(-1,0,0),new Ge(0,1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1)],gd=[new Ge(0,-1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1),new Ge(0,-1,0),new Ge(0,-1,0)],Wr=new kt,Sn=new Ge,ri=new Ge;function vd(e,n,t){let i=new $r;const r=new mt,a=new mt,o=new Mt,l=new Ro,c=new Ao,h={},g=t.maxTextureSize,v={[cn]:Tt,[Tt]:cn,[Ht]:Ht},m=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:hd,fragmentShader:md}),S=m.clone();S.defines.HORIZONTAL_PASS=1;const T=new zn;T.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new gt(T,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dn;let d=this.type;this.render=function(M,s,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===bo&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dn);const H=e.getRenderTarget(),P=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),K=e.state;K.setBlending(on),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const U=d!==this.type;U&&s.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Q=>Q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Q=M.length;W<Q;W++){const j=M[W],G=j.shadow;if(G===void 0){ze("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const J=G.getFrameExtents();r.multiply(J),a.copy(G.mapSize),(r.x>g||r.y>g)&&(r.x>g&&(a.x=Math.floor(g/J.x),r.x=a.x*J.x,G.mapSize.x=a.x),r.y>g&&(a.y=Math.floor(g/J.y),r.y=a.y*J.y,G.mapSize.y=a.y));const q=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Mn){if(j.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Vt(r.x,r.y,{format:dn,type:Xt,minFilter:xt,magFilter:xt,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new An(r.x,r.y,Wt),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=pn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Et,G.map.depthTexture.magFilter=Et}else j.isPointLight?(G.map=new Ei(r.x),G.map.depthTexture=new na(r.x,nn)):(G.map=new Vt(r.x,r.y),G.map.depthTexture=new An(r.x,r.y,nn)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=pn,this.type===Dn?(G.map.depthTexture.compareFunction=q?Jr:ea,G.map.depthTexture.minFilter=xt,G.map.depthTexture.magFilter=xt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Et,G.map.depthTexture.magFilter=Et);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,E);const Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let xe=0;xe<te;xe++){const We=G.getCamera(xe);if(j.isPointLight){const X=G.camera,pe=G.matrix,ve=j.distance||X.far;ve!==X.far&&(X.far=ve,X.updateProjectionMatrix()),Sn.setFromMatrixPosition(j.matrixWorld),X.position.copy(Sn),ri.copy(X.position),ri.add(_d[xe]),X.up.copy(gd[xe]),X.lookAt(ri),X.updateMatrixWorld(),pe.makeTranslation(-Sn.x,-Sn.y,-Sn.z),Wr.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Wr,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(G.map),e.clear());const X=G.getViewport(xe);o.set(a.x*X.x,a.y*X.y,a.x*X.z,a.y*X.w),K.viewport(o)}i=G.getFrustum(xe),b(s,E,We,j,Me,this.type)}G.isPointLightShadow!==!0&&this.type===Mn&&R(G,E),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(H,P,F)};function R(M,s){const E=n.update(w);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,S.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,S.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vt(r.x,r.y,{format:dn,type:Xt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),m.uniforms.shadow_pass.value=M.map.depthTexture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(s,null,E,m,w,null),S.uniforms.shadow_pass.value=M.mapPass.texture,S.uniforms.resolution.value.set(M.map.width,M.map.height),S.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(s,null,E,S,w,null)}function N(M,s,E,H){let P=null;const F=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)P=F;else if(P=E.isPointLight===!0?c:l,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const K=P.uuid,U=s.uuid;let W=h[K];W===void 0&&(W={},h[K]=W);let Q=W[U];Q===void 0&&(Q=P.clone(),W[U]=Q,s.addEventListener("dispose",L)),P=Q}if(P.visible=s.visible,P.wireframe=s.wireframe,H===Mn?P.side=s.shadowSide!==null?s.shadowSide:s.side:P.side=s.shadowSide!==null?s.shadowSide:v[s.side],P.alphaMap=s.alphaMap,P.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,P.map=s.map,P.clipShadows=s.clipShadows,P.clippingPlanes=s.clippingPlanes,P.clipIntersection=s.clipIntersection,P.displacementMap=s.displacementMap,P.displacementScale=s.displacementScale,P.displacementBias=s.displacementBias,P.wireframeLinewidth=s.wireframeLinewidth,P.linewidth=s.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const K=e.properties.get(P);K.light=E}return P}function b(M,s,E,H,P,F){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Mn)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);const W=n.update(M),Q=M.material;if(Array.isArray(Q)){const j=W.groups;for(let G=0,J=j.length;G<J;G++){const q=j[G],te=Q[q.materialIndex];if(te&&te.visible){const Me=N(M,te,H,F);M.onBeforeShadow(e,M,s,E,W,Me,q),e.renderBufferDirect(E,null,W,Me,M,q),M.onAfterShadow(e,M,s,E,W,Me,q)}}}else if(Q.visible){const j=N(M,Q,H,F);M.onBeforeShadow(e,M,s,E,W,j,null),e.renderBufferDirect(E,null,W,j,M,null),M.onAfterShadow(e,M,s,E,W,j,null)}}const U=M.children;for(let W=0,Q=U.length;W<Q;W++)b(U[W],s,E,H,P,F)}function L(M){M.target.removeEventListener("dispose",L);for(const E in h){const H=h[E],P=M.target.uuid;P in H&&(H[P].dispose(),delete H[P])}}}function Sd(e,n){function t(){let x=!1;const B=new Mt;let Z=null;const ee=new Mt(0,0,0,0);return{setMask:function(le){Z!==le&&!x&&(e.colorMask(le,le,le,le),Z=le)},setLocked:function(le){x=le},setClear:function(le,ce,Ae,$,we){we===!0&&(le*=$,ce*=$,Ae*=$),B.set(le,ce,Ae,$),ee.equals(B)===!1&&(e.clearColor(le,ce,Ae,$),ee.copy(B))},reset:function(){x=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let x=!1,B=!1,Z=null,ee=null,le=null;return{setReversed:function(ce){if(B!==ce){const Ae=n.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),B=ce;const $=le;le=null,this.setClear($)}},getReversed:function(){return B},setTest:function(ce){ce?he(e.DEPTH_TEST):ye(e.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!x&&(e.depthMask(ce),Z=ce)},setFunc:function(ce){if(B&&(ce=as[ce]),ee!==ce){switch(ce){case Bo:e.depthFunc(e.NEVER);break;case Fo:e.depthFunc(e.ALWAYS);break;case Oo:e.depthFunc(e.LESS);break;case Ui:e.depthFunc(e.LEQUAL);break;case yo:e.depthFunc(e.EQUAL);break;case Uo:e.depthFunc(e.GEQUAL);break;case Io:e.depthFunc(e.GREATER);break;case Do:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=ce}},setLocked:function(ce){x=ce},setClear:function(ce){le!==ce&&(le=ce,B&&(ce=1-ce),e.clearDepth(ce))},reset:function(){x=!1,Z=null,ee=null,le=null,B=!1}}}function r(){let x=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null;return{setTest:function(Ee){x||(Ee?he(e.STENCIL_TEST):ye(e.STENCIL_TEST))},setMask:function(Ee){B!==Ee&&!x&&(e.stencilMask(Ee),B=Ee)},setFunc:function(Ee,fe,Ne){(Z!==Ee||ee!==fe||le!==Ne)&&(e.stencilFunc(Ee,fe,Ne),Z=Ee,ee=fe,le=Ne)},setOp:function(Ee,fe,Ne){(ce!==Ee||Ae!==fe||$!==Ne)&&(e.stencilOp(Ee,fe,Ne),ce=Ee,Ae=fe,$=Ne)},setLocked:function(Ee){x=Ee},setClear:function(Ee){we!==Ee&&(e.clearStencil(Ee),we=Ee)},reset:function(){x=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null}}}const a=new t,o=new i,l=new r;let c={};const h=new WeakMap;let g={},v={},m={},S=new WeakMap,T=[],w=null,p=!1,d=null,R=null,N=null,b=null,L=null,M=null,s=null,E=new ke(0,0,0),H=0,P=!1,F=null,K=null,U=null,W=null,Q=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let te=null,Me={};const xe=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),X=new Mt().fromArray(xe),pe=new Mt().fromArray(We);function ve(x,B,Z,ee){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(x,ce),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<Z;Ae++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(B,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(B+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const be={};be[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),l.setClear(0),he(e.DEPTH_TEST),o.setFunc(Ui),Qe(!1),wt(Oi),he(e.CULL_FACE),it(on);function he(x){g[x]!==!0&&(e.enable(x),g[x]=!0)}function ye(x){g[x]!==!1&&(e.disable(x),g[x]=!1)}function vt(x,B){return x===e.FRAMEBUFFER?m[e.DRAW_FRAMEBUFFER]===B&&m[e.READ_FRAMEBUFFER]===B?!1:(e.bindFramebuffer(e.FRAMEBUFFER,B),m[e.DRAW_FRAMEBUFFER]=B,m[e.READ_FRAMEBUFFER]=B,!0):m[x]===B?!1:(e.bindFramebuffer(x,B),m[x]=B,!0)}function Le(x){return x===e.FRAMEBUFFER&&(x=e.DRAW_FRAMEBUFFER),m[x]||null}function Ye(x,B){let Z=T,ee=!1;if(x){Z=S.get(B),Z===void 0&&(Z=[],S.set(B,Z));const le=x.textures;if(Z.length!==le.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Ae=le.length;ce<Ae;ce++)Z[ce]=e.COLOR_ATTACHMENT0+ce;Z.length=le.length,ee=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Z)}function je(x){return w!==x?(e.useProgram(x),w=x,!0):!1}const Oe={[vn]:e.FUNC_ADD,[to]:e.FUNC_SUBTRACT,[eo]:e.FUNC_REVERSE_SUBTRACT};Oe[os]=e.MIN,Oe[ss]=e.MAX;const ut={[go]:e.ZERO,[_o]:e.ONE,[mo]:e.SRC_COLOR,[ho]:e.SRC_ALPHA,[po]:e.SRC_ALPHA_SATURATE,[uo]:e.DST_COLOR,[fo]:e.DST_ALPHA,[co]:e.ONE_MINUS_SRC_COLOR,[lo]:e.ONE_MINUS_SRC_ALPHA,[so]:e.ONE_MINUS_DST_COLOR,[oo]:e.ONE_MINUS_DST_ALPHA,[ao]:e.CONSTANT_COLOR,[ro]:e.ONE_MINUS_CONSTANT_COLOR,[io]:e.CONSTANT_ALPHA,[no]:e.ONE_MINUS_CONSTANT_ALPHA};function it(x,B,Z,ee,le,ce,Ae,$,we,Ee){if(x===on){p===!0&&(ye(e.BLEND),p=!1);return}if(p===!1&&(he(e.BLEND),p=!0),x!==Vo){if(x!==d||Ee!==P){if((R!==vn||L!==vn)&&(e.blendEquation(e.FUNC_ADD),R=vn,L=vn),Ee)switch(x){case Un:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFunc(e.ONE,e.ONE);break;case Bi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tt("WebGLState: Invalid blending: ",x);break}else switch(x){case Un:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Bi:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fi:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",x);break}N=null,b=null,M=null,s=null,E.set(0,0,0),H=0,d=x,P=Ee}return}le=le||B,ce=ce||Z,Ae=Ae||ee,(B!==R||le!==L)&&(e.blendEquationSeparate(Oe[B],Oe[le]),R=B,L=le),(Z!==N||ee!==b||ce!==M||Ae!==s)&&(e.blendFuncSeparate(ut[Z],ut[ee],ut[ce],ut[Ae]),N=Z,b=ee,M=ce,s=Ae),($.equals(E)===!1||we!==H)&&(e.blendColor($.r,$.g,$.b,we),E.copy($),H=we),d=x,P=!1}function At(x,B){x.side===Ht?ye(e.CULL_FACE):he(e.CULL_FACE);let Z=x.side===Tt;B&&(Z=!Z),Qe(Z),x.blending===Un&&x.transparent===!1?it(on):it(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),o.setFunc(x.depthFunc),o.setTest(x.depthTest),o.setMask(x.depthWrite),a.setMask(x.colorWrite);const ee=x.stencilWrite;l.setTest(ee),ee&&(l.setMask(x.stencilWriteMask),l.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),l.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),Rt(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(x){F!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),F=x)}function wt(x){x!==Go?(he(e.CULL_FACE),x!==K&&(x===Oi?e.cullFace(e.BACK):x===Ho?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ye(e.CULL_FACE),K=x}function dt(x){x!==U&&(G&&e.lineWidth(x),U=x)}function Rt(x,B,Z){x?(he(e.POLYGON_OFFSET_FILL),(W!==B||Q!==Z)&&(W=B,Q=Z,o.getReversed()&&(B=-B,Z=-Z),e.polygonOffset(B,Z))):ye(e.POLYGON_OFFSET_FILL)}function bt(x){x?he(e.SCISSOR_TEST):ye(e.SCISSOR_TEST)}function Ct(x){x===void 0&&(x=e.TEXTURE0+j-1),te!==x&&(e.activeTexture(x),te=x)}function C(x,B,Z){Z===void 0&&(te===null?Z=e.TEXTURE0+j-1:Z=te);let ee=Me[Z];ee===void 0&&(ee={type:void 0,texture:void 0},Me[Z]=ee),(ee.type!==x||ee.texture!==B)&&(te!==Z&&(e.activeTexture(Z),te=Z),e.bindTexture(x,B||be[x]),ee.type=x,ee.texture=B)}function Lt(){const x=Me[te];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function Je(){try{e.compressedTexImage2D(...arguments)}catch(x){tt("WebGLState:",x)}}function et(){try{e.compressedTexImage3D(...arguments)}catch(x){tt("WebGLState:",x)}}function re(){try{e.texSubImage2D(...arguments)}catch(x){tt("WebGLState:",x)}}function ot(){try{e.texSubImage3D(...arguments)}catch(x){tt("WebGLState:",x)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(x){tt("WebGLState:",x)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(x){tt("WebGLState:",x)}}function _(){try{e.texStorage2D(...arguments)}catch(x){tt("WebGLState:",x)}}function f(){try{e.texStorage3D(...arguments)}catch(x){tt("WebGLState:",x)}}function D(){try{e.texImage2D(...arguments)}catch(x){tt("WebGLState:",x)}}function Y(){try{e.texImage3D(...arguments)}catch(x){tt("WebGLState:",x)}}function z(x){return v[x]!==void 0?v[x]:e.getParameter(x)}function ne(x,B){v[x]!==B&&(e.pixelStorei(x,B),v[x]=B)}function ae(x){X.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),X.copy(x))}function V(x){pe.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),pe.copy(x))}function k(x,B){let Z=h.get(B);Z===void 0&&(Z=new WeakMap,h.set(B,Z));let ee=Z.get(x);ee===void 0&&(ee=e.getUniformBlockIndex(B,x.name),e.uniformBlockBinding(B,ee,ee),Z.set(x,ee))}function ie(x,B,Z){const le=h.get(B).get(x);c[le]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,Z),c[le]=Z)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),g={},v={},te=null,Me={},m={},c={},S=new WeakMap,T=[],w=null,p=!1,d=null,R=null,N=null,b=null,L=null,M=null,s=null,E=new ke(0,0,0),H=0,P=!1,F=null,K=null,U=null,W=null,Q=null,X.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),l.reset()}return{buffers:{color:a,depth:o,stencil:l},enable:he,disable:ye,bindFramebuffer:vt,getBoundFramebuffer:Le,drawBuffers:Ye,useProgram:je,setBlending:it,setMaterial:At,setFlipSided:Qe,setCullFace:wt,setLineWidth:dt,setPolygonOffset:Rt,setScissorTest:bt,activeTexture:Ct,bindTexture:C,unbindTexture:Lt,compressedTexImage2D:Je,compressedTexImage3D:et,texImage2D:D,texImage3D:Y,pixelStorei:ne,getParameter:z,updateUBOMapping:k,uniformBlockBinding:ie,texStorage2D:_,texStorage3D:f,texSubImage2D:re,texSubImage3D:ot,compressedTexSubImage2D:Re,compressedTexSubImage3D:Pe,scissor:ae,viewport:V,reset:me}}function Ed(e,n,t,i,r,a,o){const l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,g=new WeakMap,v=new Set;let m;const S=new WeakMap,T=new Set,w=new FinalizationRegistry(_=>T.delete(_));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(_,f){return p?new OffscreenCanvas(_,f):es("canvas")}function R(_,f,D){let Y=1;const z=Pe(_);if((z.width>D||z.height>D)&&(Y=D/Math.max(z.width,z.height)),Y<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const ne=Math.floor(Y*z.width),ae=Math.floor(Y*z.height);m===void 0&&(m=d(ne,ae));const V=f?d(ne,ae):m;return V.width=ne,V.height=ae,V.getContext("2d").drawImage(_,0,0,ne,ae),ze("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ne+"x"+ae+")."),V}else return"data"in _&&ze("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),_;return _}function N(_){return _.type===Wt&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function b(_){e.generateMipmap(_)}function L(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(_,f,D,Y,z,ne=!1){if(_!==null){if(e[_]!==void 0)return e[_];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let ae;Y&&(ae=n.get("EXT_texture_norm16"),ae||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=f;if(f===e.RED&&(D===e.FLOAT&&(V=e.R32F),D===e.HALF_FLOAT&&(V=e.R16F),D===e.UNSIGNED_BYTE&&(V=e.R8),D===e.UNSIGNED_SHORT&&ae&&(V=ae.R16_EXT),D===e.SHORT&&ae&&(V=ae.R16_SNORM_EXT)),f===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.R8UI),D===e.UNSIGNED_SHORT&&(V=e.R16UI),D===e.UNSIGNED_INT&&(V=e.R32UI),D===e.BYTE&&(V=e.R8I),D===e.SHORT&&(V=e.R16I),D===e.INT&&(V=e.R32I)),f===e.RG&&(D===e.FLOAT&&(V=e.RG32F),D===e.HALF_FLOAT&&(V=e.RG16F),D===e.UNSIGNED_BYTE&&(V=e.RG8),D===e.UNSIGNED_SHORT&&ae&&(V=ae.RG16_EXT),D===e.SHORT&&ae&&(V=ae.RG16_SNORM_EXT)),f===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RG8UI),D===e.UNSIGNED_SHORT&&(V=e.RG16UI),D===e.UNSIGNED_INT&&(V=e.RG32UI),D===e.BYTE&&(V=e.RG8I),D===e.SHORT&&(V=e.RG16I),D===e.INT&&(V=e.RG32I)),f===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RGB8UI),D===e.UNSIGNED_SHORT&&(V=e.RGB16UI),D===e.UNSIGNED_INT&&(V=e.RGB32UI),D===e.BYTE&&(V=e.RGB8I),D===e.SHORT&&(V=e.RGB16I),D===e.INT&&(V=e.RGB32I)),f===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),D===e.UNSIGNED_INT&&(V=e.RGBA32UI),D===e.BYTE&&(V=e.RGBA8I),D===e.SHORT&&(V=e.RGBA16I),D===e.INT&&(V=e.RGBA32I)),f===e.RGB&&(D===e.UNSIGNED_SHORT&&ae&&(V=ae.RGB16_EXT),D===e.SHORT&&ae&&(V=ae.RGB16_SNORM_EXT),D===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),f===e.RGBA){const k=ne?_a:$e.getTransfer(z);D===e.FLOAT&&(V=e.RGBA32F),D===e.HALF_FLOAT&&(V=e.RGBA16F),D===e.UNSIGNED_BYTE&&(V=k===qe?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT&&ae&&(V=ae.RGBA16_EXT),D===e.SHORT&&ae&&(V=ae.RGBA16_SNORM_EXT),D===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function s(_,f){let D;return _?f===null||f===nn||f===hn?D=e.DEPTH24_STENCIL8:f===Wt?D=e.DEPTH32F_STENCIL8:f===Hn&&(D=e.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===nn||f===hn?D=e.DEPTH_COMPONENT24:f===Wt?D=e.DEPTH_COMPONENT32F:f===Hn&&(D=e.DEPTH_COMPONENT16),D}function E(_,f){return N(_)===!0||_.isFramebufferTexture&&_.minFilter!==Et&&_.minFilter!==xt?Math.log2(Math.max(f.width,f.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?f.mipmaps.length:1}function H(_){const f=new WeakRef(_);i.get(_).__ref=f,T.add(f),w.register(_,f,f)}function P(_){const f=i.get(_).__ref;f!==void 0&&(T.delete(f),w.unregister(f))}function F(_){U(_.target)}function K(_){W(_.target)}function U(_){_.removeEventListener("dispose",F),P(_),j(_),_.isVideoTexture&&g.delete(_),_.isHTMLTexture&&v.delete(_)}function W(_){_.removeEventListener("dispose",K),P(_),J(_)}function Q(){for(const _ of T){const f=_.deref();f!==void 0&&(f.isRenderTarget===!0?W(f):U(f))}T.clear(),v.clear()}function j(_){const f=i.get(_);if(f.__webglInit===void 0)return;const D=_.source,Y=S.get(D);if(Y){const z=Y[f.__cacheKey];z.usedTimes--,z.usedTimes===0&&G(_),Object.keys(Y).length===0&&S.delete(D)}i.remove(_)}function G(_){const f=i.get(_);e.deleteTexture(f.__webglTexture);const D=_.source,Y=S.get(D);delete Y[f.__cacheKey],o.memory.textures--}function J(_){const f=i.get(_);f.__depthDisposeCallback&&f.__depthDisposeCallback();const D=_.depthTexture;if(D&&D.renderTarget===_&&U(D),_.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(f.__webglFramebuffer[z]))for(let ne=0;ne<f.__webglFramebuffer[z].length;ne++)e.deleteFramebuffer(f.__webglFramebuffer[z][ne]);else e.deleteFramebuffer(f.__webglFramebuffer[z]);f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer[z])}else{if(Array.isArray(f.__webglFramebuffer))for(let z=0;z<f.__webglFramebuffer.length;z++)e.deleteFramebuffer(f.__webglFramebuffer[z]);else e.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&e.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let z=0;z<f.__webglColorRenderbuffer.length;z++)f.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(f.__webglColorRenderbuffer[z]);f.__webglDepthRenderbuffer&&e.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const Y=_.textures;for(let z=0,ne=Y.length;z<ne;z++){const ae=i.get(Y[z]);ae.__webglTexture&&(e.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(Y[z])}i.remove(_)}let q=0;function te(){q=0}function Me(){return q}function xe(_){q=_}function We(){const _=q;return _>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,_}function X(_){const f=[];return f.push(_.wrapS),f.push(_.wrapT),f.push(_.wrapR||0),f.push(_.magFilter),f.push(_.minFilter),f.push(_.anisotropy),f.push(_.internalFormat),f.push(_.format),f.push(_.type),f.push(_.generateMipmaps),f.push(_.mipmapsAutoUpdate),f.push(_.premultiplyAlpha),f.push(_.flipY),f.push(_.unpackAlignment),f.push(_.colorSpace),f.join()}function pe(_,f){const D=i.get(_);if(_.isVideoTexture&&ot(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&D.__version!==_.version){const Y=_.image;if(Y===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{it(D,_,f);return}}else _.isExternalTexture&&(D.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+f)}function ve(_,f){const D=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&D.__version!==_.version){it(D,_,f);return}else _.isExternalTexture&&(D.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+f)}function be(_,f){const D=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&D.__version!==_.version){it(D,_,f);return}t.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+f)}function he(_,f){const D=i.get(_);if(_.version>0&&D.__version!==_.version){At(D,_,f);return}t.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+f)}const ye={[Gn]:e.REPEAT,[Bn]:e.CLAMP_TO_EDGE,[jr]:e.MIRRORED_REPEAT},vt={[Et]:e.NEAREST,[wn]:e.NEAREST_MIPMAP_NEAREST,[ci]:e.NEAREST_MIPMAP_LINEAR,[xt]:e.LINEAR,[Qr]:e.LINEAR_MIPMAP_NEAREST,[en]:e.LINEAR_MIPMAP_LINEAR},Le={[xo]:e.NEVER,[ta]:e.ALWAYS,[Mo]:e.LESS,[ea]:e.LEQUAL,[Eo]:e.EQUAL,[Jr]:e.GEQUAL,[So]:e.GREATER,[vo]:e.NOTEQUAL};function Ye(_,f){let D=f.magFilter,Y=f.minFilter;if(f.type===Wt&&f.format!==pn&&f.format!==Yt&&n.has("OES_texture_float_linear")===!1&&((D!==Et||Y!==Et&&Y!==wn)&&ra("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=Et,Y=Y!==Et&&Y!==xt&&f.mipmaps.length>0?wn:Et),e.texParameteri(_,e.TEXTURE_WRAP_S,ye[f.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,ye[f.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,ye[f.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,vt[D]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,vt[Y]),f.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,Le[f.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===Et||f.minFilter!==ci&&f.minFilter!==en||f.type===Wt&&n.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const z=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,r.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function je(_,f){let D=!1;_.__webglInit===void 0&&(_.__webglInit=!0,f.addEventListener("dispose",F),H(f));const Y=f.source;let z=S.get(Y);z===void 0&&(z={},S.set(Y,z));const ne=X(f);if(ne!==_.__cacheKey){z[ne]===void 0&&(z[ne]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,D=!0),z[ne].usedTimes++;const ae=z[_.__cacheKey];ae!==void 0&&(z[_.__cacheKey].usedTimes--,ae.usedTimes===0&&G(f)),_.__cacheKey=ne,_.__webglTexture=z[ne].texture}return D}function Oe(_,f,D){return Math.floor(Math.floor(_/D)/f)}function ut(_,f,D,Y){const ne=_.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,f.width,f.height,D,Y,f.data);else{ne.sort((me,x)=>me.start-x.start);let ae=0;for(let me=1;me<ne.length;me++){const x=ne[ae],B=ne[me],Z=x.start+x.count,ee=Oe(B.start,f.width,4),le=Oe(x.start,f.width,4);B.start<=Z+1&&ee===le&&Oe(B.start+B.count-1,f.width,4)===ee?x.count=Math.max(x.count,B.start+B.count-x.start):(++ae,ne[ae]=B)}ne.length=ae+1;const V=t.getParameter(e.UNPACK_ROW_LENGTH),k=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,f.width);for(let me=0,x=ne.length;me<x;me++){const B=ne[me],Z=Math.floor(B.start/4),ee=Math.ceil(B.count/4),le=Z%f.width,ce=Math.floor(Z/f.width),Ae=ee,$=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(e.TEXTURE_2D,0,le,ce,Ae,$,D,Y,f.data)}_.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,V),t.pixelStorei(e.UNPACK_SKIP_PIXELS,k),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function it(_,f,D){let Y=e.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),f.isData3DTexture&&(Y=e.TEXTURE_3D);const z=je(_,f),ne=f.source;t.bindTexture(Y,_.__webglTexture,e.TEXTURE0+D);const ae=i.get(ne);if(ne.version!==ae.__version||z===!0){if(t.activeTexture(e.TEXTURE0+D),(typeof ImageBitmap<"u"&&f.image instanceof ImageBitmap)===!1){const $=$e.getPrimaries($e.workingColorSpace),we=f.colorSpace===an?null:$e.getPrimaries(f.colorSpace),Ee=f.colorSpace===an||$===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment);let k=R(f.image,!1,r.maxTextureSize);k=Re(f,k);const ie=a.convert(f.format,f.colorSpace),me=a.convert(f.type);let x=M(f.internalFormat,ie,me,f.normalized,f.colorSpace,f.isVideoTexture);Ye(Y,f);let B;const Z=f.mipmaps,ee=f.isVideoTexture!==!0,le=ae.__version===void 0||z===!0,ce=ne.dataReady,Ae=E(f,k);if(f.isDepthTexture)x=s(f.format===Yt,f.type),le&&(ee?t.texStorage2D(e.TEXTURE_2D,1,x,k.width,k.height):t.texImage2D(e.TEXTURE_2D,0,x,k.width,k.height,0,ie,me,null));else if(f.isDataTexture)if(Z.length>0){ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,x,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,x,B.width,B.height,0,ie,me,B.data);f.generateMipmaps=!1}else ee?(le&&t.texStorage2D(e.TEXTURE_2D,Ae,x,k.width,k.height),ce&&ut(f,k,ie,me)):t.texImage2D(e.TEXTURE_2D,0,x,k.width,k.height,0,ie,me,k.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){ee&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,x,Z[0].width,Z[0].height,k.depth);for(let $=0,we=Z.length;$<we;$++)if(B=Z[$],f.format!==Zt)if(ie!==null)if(ee){if(ce)if(f.layerUpdates.size>0){const Ee=gr(B.width,B.height,f.format,f.type);for(const fe of f.layerUpdates){const Ne=B.data.subarray(fe*Ee/B.data.BYTES_PER_ELEMENT,(fe+1)*Ee/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,fe,B.width,B.height,1,ie,Ne)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,k.depth,ie,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,x,B.width,B.height,k.depth,0,B.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,k.depth,ie,me,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,$,x,B.width,B.height,k.depth,0,ie,me,B.data);f.layerUpdates.size>0&&f.clearLayerUpdates()}else{ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,x,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],f.format!==Zt?ie!==null?ee?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,B.data):t.compressedTexImage2D(e.TEXTURE_2D,$,x,B.width,B.height,0,B.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,x,B.width,B.height,0,ie,me,B.data)}else if(f.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,x,k.width,k.height,k.depth),ce)if(f.layerUpdates.size>0){const $=gr(k.width,k.height,f.format,f.type);for(const we of f.layerUpdates){const Ee=k.data.subarray(we*$/k.data.BYTES_PER_ELEMENT,(we+1)*$/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,we,k.width,k.height,1,ie,me,Ee)}f.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ie,me,k.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,x,k.width,k.height,k.depth,0,ie,me,k.data);else if(f.isData3DTexture)ee?(le&&t.texStorage3D(e.TEXTURE_3D,Ae,x,k.width,k.height,k.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ie,me,k.data)):t.texImage3D(e.TEXTURE_3D,0,x,k.width,k.height,k.depth,0,ie,me,k.data);else if(f.isFramebufferTexture){if(le)if(ee)t.texStorage2D(e.TEXTURE_2D,Ae,x,k.width,k.height);else{let $=k.width,we=k.height;for(let Ee=0;Ee<Ae;Ee++)t.texImage2D(e.TEXTURE_2D,Ee,x,$,we,0,ie,me,null),$>>=1,we>>=1}}else if(f.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const $=e.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==$){$.appendChild(k),v.add(f),$.onpaint=Ne=>{const at=Ne.changedElements;for(const Nt of v)at.includes(Nt.image)&&(Nt.needsUpdate=!0)},$.requestPaint();return}let we;try{we=$.getElementImageDefaultSize(k)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;$.requestPaint();return}const Ee=Math.ceil(we.width),fe=Math.ceil(we.height);if(Ee===0||fe===0)return;(le||_.__width!==Ee||_.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ee,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),_.__width=Ee,_.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:Ee,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ee&&le){const $=Pe(Z[0]);t.texStorage2D(e.TEXTURE_2D,Ae,x,$.width,$.height)}for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ie,me,B):t.texImage2D(e.TEXTURE_2D,$,x,ie,me,B);f.generateMipmaps=!1}else if(ee){if(le){const $=Pe(k);t.texStorage2D(e.TEXTURE_2D,Ae,x,$.width,$.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,me,k)}else t.texImage2D(e.TEXTURE_2D,0,x,ie,me,k);N(f)&&f.mipmapsAutoUpdate===!0&&b(Y),ae.__version=ne.version,f.onUpdate&&f.onUpdate(f)}_.__version=f.version}function At(_,f,D){if(f.image.length!==6)return;const Y=je(_,f),z=f.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+D);const ne=i.get(z);if(z.version!==ne.__version||Y===!0){t.activeTexture(e.TEXTURE0+D);const ae=$e.getPrimaries($e.workingColorSpace),V=f.colorSpace===an?null:$e.getPrimaries(f.colorSpace),k=f.colorSpace===an||ae===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const ie=f.isCompressedTexture||f.image[0].isCompressedTexture,me=f.image[0]&&f.image[0].isDataTexture,x=[];for(let fe=0;fe<6;fe++)!ie&&!me?x[fe]=R(f.image[fe],!0,r.maxCubemapSize):x[fe]=me?f.image[fe].image:f.image[fe],x[fe]=Re(f,x[fe]);const B=x[0],Z=a.convert(f.format,f.colorSpace),ee=a.convert(f.type);let le=M(f.internalFormat,Z,ee,f.normalized,f.colorSpace);const ce=f.isVideoTexture!==!0,Ae=ne.__version===void 0||Y===!0,$=z.dataReady;let we=E(f,B);Ye(e.TEXTURE_CUBE_MAP,f);let Ee;if(f.isDepthTexture){if(le=s(f.format===Yt,f.type),Ae)if(ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,B.width,B.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,B.width,B.height,0,Z,ee,null)}else if(ie){ce&&Ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,B.width,B.height);for(let fe=0;fe<6;fe++){Ee=x[fe].mipmaps;for(let Ne=0;Ne<Ee.length;Ne++){const at=Ee[Ne];f.format!==Zt?Z!==null?ce?$&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,at.width,at.height,Z,at.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,le,at.width,at.height,0,at.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,at.width,at.height,Z,ee,at.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,le,at.width,at.height,0,Z,ee,at.data)}}}else{if(Ee=f.mipmaps,ce&&Ae){Ee.length>0&&we++;const fe=Pe(x[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,x[fe].width,x[fe].height,Z,ee,x[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,x[fe].width,x[fe].height,0,Z,ee,x[fe].data);for(let Ne=0;Ne<Ee.length;Ne++){const Nt=Ee[Ne].image[fe].image;ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,Nt.width,Nt.height,Z,ee,Nt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,le,Nt.width,Nt.height,0,Z,ee,Nt.data)}}else{ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Z,ee,x[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,Z,ee,x[fe]);for(let Ne=0;Ne<Ee.length;Ne++){const at=Ee[Ne];ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,Z,ee,at.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,le,Z,ee,at.image[fe])}}}N(f)&&f.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),ne.__version=z.version,f.onUpdate&&f.onUpdate(f)}_.__version=f.version}function Qe(_,f,D,Y,z,ne){const ae=a.convert(D.format,D.colorSpace),V=a.convert(D.type),k=M(D.internalFormat,ae,V,D.normalized,D.colorSpace),ie=i.get(f),me=i.get(D);if(me.__renderTarget=f,!ie.__hasExternalTextures){const x=Math.max(1,f.width>>ne),B=Math.max(1,f.height>>ne);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,ne,k,x,B,f.depth,0,ae,V,null):t.texImage2D(z,ne,k,x,B,0,ae,V,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),re(f)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,z,me.__webglTexture,0,et(f)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,z,me.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function wt(_,f,D){if(e.bindRenderbuffer(e.RENDERBUFFER,_),f.depthBuffer){const Y=f.depthTexture,z=Y&&Y.isDepthTexture?Y.type:null,ne=s(f.stencilBuffer,z),ae=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;re(f)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(f),ne,f.width,f.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(f),ne,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,ne,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,_)}else{const Y=f.textures;for(let z=0;z<Y.length;z++){const ne=Y[z],ae=a.convert(ne.format,ne.colorSpace),V=a.convert(ne.type),k=M(ne.internalFormat,ae,V,ne.normalized,ne.colorSpace);re(f)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(f),k,f.width,f.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(f),k,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,k,f.width,f.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function dt(_,f,D){const Y=f.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(f.depthTexture);z.__renderTarget=f;const ne=Y?f.depthTexture.image[0]:f.depthTexture.image;(!z.__webglTexture||ne.width!==f.width||ne.height!==f.height)&&(ne.width=f.width,ne.height=f.height,f.depthTexture.needsUpdate=!0),Y?he(f.depthTexture,0):pe(f.depthTexture,0);const ae=z.__webglTexture,V=et(f),k=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,ie=f.depthTexture.format===Yt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(f.depthTexture.format===pn)re(f)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,k,ae,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,k,ae,0);else if(f.depthTexture.format===Yt)re(f)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,k,ae,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,k,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(_){const f=i.get(_),D=_.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==_.depthTexture){const Y=_.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),Y){const z=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,Y.removeEventListener("dispose",z)};Y.addEventListener("dispose",z),f.__depthDisposeCallback=z}f.__boundDepthTexture=Y}if(_.depthTexture&&!f.__autoAllocateDepthBuffer)if(D)for(let Y=0;Y<6;Y++)dt(f.__webglFramebuffer[Y],_,Y);else _.texture.mipmaps.length>0?dt(f.__webglFramebuffer[0],_,0):dt(f.__webglFramebuffer,_,0);else if(D){f.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[Y]),f.__webglDepthbuffer[Y]===void 0)f.__webglDepthbuffer[Y]=e.createRenderbuffer(),wt(f.__webglDepthbuffer[Y],_,!1);else{const z=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=f.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=e.createRenderbuffer(),wt(f.__webglDepthbuffer,_,!1);else{const z=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=f.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function bt(_,f,D){const Y=i.get(_);f!==void 0&&Qe(Y.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&Rt(_)}function Ct(_){const f=_.texture,D=i.get(_),Y=i.get(f);_.addEventListener("dispose",K),H(_);const z=_.textures,ne=_.isWebGLCubeRenderTarget===!0,ae=z.length>1;if(ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=f.version,o.memory.textures++),ne){D.__webglFramebuffer=[];for(let V=0;V<6;V++)if(f.mipmaps.length>0){D.__webglFramebuffer[V]=[];for(let k=0;k<f.mipmaps.length;k++)D.__webglFramebuffer[V][k]=e.createFramebuffer()}else D.__webglFramebuffer[V]=e.createFramebuffer()}else{if(f.mipmaps.length>0){D.__webglFramebuffer=[];for(let V=0;V<f.mipmaps.length;V++)D.__webglFramebuffer[V]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(ae)for(let V=0,k=z.length;V<k;V++){const ie=i.get(z[V]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),o.memory.textures++)}if(_.samples>0&&re(_)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let V=0;V<z.length;V++){const k=z[V];D.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[V]);const ie=a.convert(k.format,k.colorSpace),me=a.convert(k.type),x=M(k.internalFormat,ie,me,k.normalized,k.colorSpace,_.isXRRenderTarget===!0),B=et(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,x,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,D.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),wt(D.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,f);for(let V=0;V<6;V++)if(f.mipmaps.length>0)for(let k=0;k<f.mipmaps.length;k++)Qe(D.__webglFramebuffer[V][k],_,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,k);else Qe(D.__webglFramebuffer[V],_,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);N(f)?b(e.TEXTURE_CUBE_MAP):f.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let V=0,k=z.length;V<k;V++){const ie=z[V],me=i.get(ie);let x=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(x=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(x,me.__webglTexture),Ye(x,ie),Qe(D.__webglFramebuffer,_,ie,e.COLOR_ATTACHMENT0+V,x,0),N(ie)&&b(x)}t.unbindTexture()}else{let V=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(V=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,Y.__webglTexture),Ye(V,f),f.mipmaps.length>0)for(let k=0;k<f.mipmaps.length;k++)Qe(D.__webglFramebuffer[k],_,f,e.COLOR_ATTACHMENT0,V,k);else Qe(D.__webglFramebuffer,_,f,e.COLOR_ATTACHMENT0,V,0);N(f)?b(V):f.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&Rt(_)}function C(_){const f=_.textures;for(let D=0,Y=f.length;D<Y;D++){const z=f[D];if(N(z)&&z.mipmapsAutoUpdate===!0){const ne=L(_),ae=i.get(z).__webglTexture;t.bindTexture(ne,ae),b(ne),t.unbindTexture()}}}const Lt=[];function Je(_){if(_.samples>0){if(re(_)===!1){const f=_.textures,D=_.width,Y=_.height;let z=e.COLOR_BUFFER_BIT;const ne=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=i.get(_),V=f.length>1;if(V)for(let ie=0;ie<f.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ie=0;ie<f.length;ie++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(f[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,D,Y,0,0,D,Y,z,e.NEAREST),c===!0&&(Lt.length=0,Lt.push(e.COLOR_ATTACHMENT0+ie),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Lt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let ie=0;ie<f.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(f[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&c){const f=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[f])}}}function et(_){return Math.min(r.maxSamples,_.samples)}function re(_){const f=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function ot(_){const f=o.render.frame;g.get(_)!==f&&(g.set(_,f),_.update())}function Re(_,f){const D=_.colorSpace,Y=_.format,z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||D!==It&&D!==an&&($e.getTransfer(D)===qe?(Y!==Zt||z!==Gt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",D)),f}function Pe(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(h.width=_.naturalWidth||_.width,h.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(h.width=_.displayWidth,h.height=_.displayHeight):(h.width=_.width,h.height=_.height),h}this.allocateTextureUnit=We,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=he,this.rebindTextures=bt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=re,this.dispose=Q}function Md(e,n){function t(i,r=an){let a;const o=$e.getTransfer(r);if(i===Gt)return e.UNSIGNED_BYTE;if(i===la)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ca)return e.UNSIGNED_SHORT_5_5_5_1;if(i===zo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Xo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ko)return e.BYTE;if(i===qo)return e.SHORT;if(i===Hn)return e.UNSIGNED_SHORT;if(i===ha)return e.INT;if(i===nn)return e.UNSIGNED_INT;if(i===Wt)return e.FLOAT;if(i===Xt)return e.HALF_FLOAT;if(i===Yo)return e.ALPHA;if(i===Zo)return e.RGB;if(i===Zt)return e.RGBA;if(i===pn)return e.DEPTH_COMPONENT;if(i===Yt)return e.DEPTH_STENCIL;if(i===$o)return e.RED;if(i===sa)return e.RED_INTEGER;if(i===dn)return e.RG;if(i===oa)return e.RG_INTEGER;if(i===aa)return e.RGBA_INTEGER;if(i===jn||i===Qn||i===Jn||i===ei)if(o===qe)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===jn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ei)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===jn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ei)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vi||i===ki||i===Wi||i===zi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Vi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ki)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xi||i===Ki||i===qi||i===Yi||i===Zi||i===ui||i===$i)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Xi||i===Ki)return o===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===qi)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yi)return a.COMPRESSED_R11_EAC;if(i===Zi)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ui)return a.COMPRESSED_RG11_EAC;if(i===$i)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ji||i===Qi||i===Ji||i===er||i===tr||i===nr||i===ir||i===rr||i===ar||i===or||i===sr||i===lr||i===cr||i===fr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ji)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qi)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ji)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===er)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ir)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ar)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===or)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ur||i===dr||i===pr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ur)return o===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hr||i===mr||i===di||i===_r)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===hr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===mr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===di)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_r)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const xd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Td=`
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

}`;class Rd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new pa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new un({vertexShader:xd,fragmentShader:Td,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ad extends Lo{constructor(n,t){super();const i=this;let r=null,a=1,o=null,l="local-floor",c=1,h=null,g=null,v=null,m=null,S=null,T=null;const w=typeof XRWebGLBinding<"u",p=new Rd,d={},R=t.getContextAttributes();let N=null,b=null;const L=[],M=[],s=new mt;let E=null,H=null;const P=new In;P.viewport=new Mt;const F=new In;F.viewport=new Mt;const K=[P,F],U=new Po;let W=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pe=L[X];return pe===void 0&&(pe=new $n,L[X]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(X){let pe=L[X];return pe===void 0&&(pe=new $n,L[X]=pe),pe.getGripSpace()},this.getHand=function(X){let pe=L[X];return pe===void 0&&(pe=new $n,L[X]=pe),pe.getHandSpace()};function j(X){const pe=M.indexOf(X.inputSource);if(pe===-1)return;const ve=L[pe];ve!==void 0&&(ve.update(X.inputSource,X.frame,h||o),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",J);for(let X=0;X<L.length;X++){const pe=M[X];pe!==null&&(M[X]=null,L[X].disconnect(pe))}W=null,Q=null,p.reset();for(const X in d)delete d[X];if(n.setRenderTarget(N),S=null,m=null,v=null,r=null,b=null,We.stop(),i.isPresenting=!1,n.setPixelRatio(E),n.setSize(s.width,s.height,!1),H!==null){const X=H.camera;X.fov=H.fov,X.zoom=H.zoom,X.updateProjectionMatrix(),H=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return m!==null?m:S},this.getBinding=function(){return v===null&&w&&(v=new XRWebGLBinding(r,t)),v},this.getFrame=function(){return T},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(N=n.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",G),r.addEventListener("inputsourceschange",J),R.xrCompatible!==!0&&await t.makeXRCompatible(),E=n.getPixelRatio(),n.getSize(s),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,he=null;R.depth&&(he=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=R.stencil?Yt:pn,be=R.stencil?hn:nn);const ye={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};v=this.getBinding(),m=v.createProjectionLayer(ye),r.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),b=new Vt(m.textureWidth,m.textureHeight,{format:Zt,type:Gt,depthTexture:new An(m.textureWidth,m.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const ve={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};S=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),b=new Vt(S.framebufferWidth,S.framebufferHeight,{format:Zt,type:Gt,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(l),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(X){for(let pe=0;pe<X.removed.length;pe++){const ve=X.removed[pe],be=M.indexOf(ve);be>=0&&(M[be]=null,L[be].disconnect(ve))}for(let pe=0;pe<X.added.length;pe++){const ve=X.added[pe];let be=M.indexOf(ve);if(be===-1){for(let ye=0;ye<L.length;ye++)if(ye>=M.length){M.push(ve),be=ye;break}else if(M[ye]===null){M[ye]=ve,be=ye;break}if(be===-1)break}const he=L[be];he&&he.connect(ve)}}function q(X,pe){pe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let pe=X.near,ve=X.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),U.near=F.near=P.near=pe,U.far=F.far=P.far=ve,(W!==U.near||Q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,Q=U.far),U.layers.mask=X.layers.mask|6,P.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;const be=X.parent,he=U.cameras;q(U,be);for(let ye=0;ye<he.length;ye++)q(he[ye],be);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),H===null&&X.isPerspectiveCamera&&(H={camera:X,fov:X.fov,zoom:X.zoom}),te(X,U,be)};function te(X,pe,ve){ve===null?X.matrix.copy(pe.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(pe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=wo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&S===null))return c},this.setFoveation=function(X){c=X,m!==null&&(m.fixedFoveation=X),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(X){return d[X]};let Me=null;function xe(X,pe){if(g=pe.getViewerPose(h||o),T=pe,g!==null){const ve=g.views;S!==null&&(n.setRenderTargetFramebuffer(b,S.framebuffer),n.setRenderTarget(b));let be=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,be=!0);for(let Le=0;Le<ve.length;Le++){const Ye=ve[Le];let je=null;if(S!==null)je=S.getViewport(Ye);else{const ut=v.getViewSubImage(m,Ye);je=ut.viewport,Le===0&&(n.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(b))}let Oe=K[Le];Oe===void 0&&(Oe=new In,Oe.layers.enable(Le),Oe.viewport=new Mt,K[Le]=Oe),Oe.matrix.fromArray(Ye.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ye.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(je.x,je.y,je.width,je.height),Le===0&&(U.matrix.copy(Oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),be===!0&&U.cameras.push(Oe)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){v=i.getBinding();const Le=v.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,r.renderState)}if(he&&he.includes("camera-access")&&w){n.state.unbindTexture(),v=i.getBinding();for(let Le=0;Le<ve.length;Le++){const Ye=ve[Le].camera;if(Ye){let je=d[Ye];je||(je=new pa,d[Ye]=je);const Oe=v.getCameraImage(Ye);je.sourceTexture=Oe}}}}for(let ve=0;ve<L.length;ve++){const be=M[ve],he=L[ve];be!==null&&he!==void 0&&he.update(be,pe,h||o)}Me&&Me(X,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),T=null}const We=new wa;We.setAnimationLoop(xe),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}}const bd=new kt,Va=new Be;Va.set(-1,0,0,0,1,0,0,0,1);function Cd(e,n){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,ua(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,R,N,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(p,d):d.isMeshLambertMaterial?(a(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(p,d),v(p,d)):d.isMeshPhongMaterial?(a(p,d),g(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(p,d),m(p,d),d.isMeshPhysicalMaterial&&S(p,d,b)):d.isMeshMatcapMaterial?(a(p,d),T(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),w(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&l(p,d)):d.isPointsMaterial?c(p,d,R,N):d.isSpriteMaterial?h(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Tt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Tt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const R=n.get(d),N=R.envMap,b=R.envMapRotation;N&&(p.envMap.value=N,p.envMapRotation.value.setFromMatrix4(bd.makeRotationFromEuler(b)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Va),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function l(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,R,N){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*R,p.scale.value=N*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function g(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function v(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function m(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function S(p,d,R){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function T(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){const R=n.get(d).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ld(e,n,t,i){let r={},a={};function o(R,N){const b=N.program;i.uniformBlockBinding(R,b,r[R.id])}function l(R,N){let b=r[R.id];b===void 0&&(T(R),b=c(R),r[R.id]=b,R.addEventListener("dispose",p));const L=N.program;i.updateUBOMapping(R,L);const M=n.render.frame;a[R.id]!==M&&(h(R),a[R.id]=M)}function c(R){const N=e.createBuffer(),b=R.__size,L=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,N),e.bufferData(e.UNIFORM_BUFFER,b,L),e.bindBuffer(e.UNIFORM_BUFFER,null),N}function h(R){const N=r[R.id],b=R.uniforms,L=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,N);for(let M=0,s=b.length;M<s;M++){const E=b[M];if(Array.isArray(E))for(let H=0,P=E.length;H<P;H++)g(E[H],M,H,L);else g(E,M,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(R,N,b,L){if(m(R,N,b,L)===!0){const M=R.__offset,s=R.value;if(Array.isArray(s)){let E=0;for(let H=0;H<s.length;H++){const P=s[H],F=w(P,!0);v(P,R.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else v(s,R.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,R.__data)}}function v(R,N,b){typeof R=="number"||typeof R=="boolean"?N[b]=R:R.isMatrix3?(N[b]=R.elements[0],N[b+1]=R.elements[1],N[b+2]=R.elements[2],N[b+3]=0,N[b+4]=R.elements[3],N[b+5]=R.elements[4],N[b+6]=R.elements[5],N[b+7]=0,N[b+8]=R.elements[6],N[b+9]=R.elements[7],N[b+10]=R.elements[8],N[b+11]=0):ArrayBuffer.isView(R)?N.set(R.subarray(0,N.length-b),b):R.toArray(N,b)}function m(R,N,b,L){const M=R.value,s=N+"_"+b;if(Array.isArray(M)){L[s]===void 0&&(L[s]=[]);const E=L[s];let H=!1;for(let P=0;P<M.length;P++)S(M[P],E,P)===!0&&(H=!0);return H}return S(M,L,s)}function S(R,N,b){if(N[b]===void 0)return typeof R=="number"||typeof R=="boolean"?N[b]=R:ArrayBuffer.isView(R)?N[b]=R.slice():N[b]=R.clone(),!0;{const L=N[b];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return N[b]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(L.equals(R)===!1)return L.copy(R),!0}}return!1}function T(R){const N=R.uniforms;let b=0;const L=16;for(let s=0,E=N.length;s<E;s++){const H=Array.isArray(N[s])?N[s]:[N[s]];for(let P=0,F=H.length;P<F;P++){const K=H[P],U=Array.isArray(K.value)?K.value:[K.value],W=Array.isArray(N[s])||Array.isArray(K.value);let Q=b;for(let G=0,J=U.length;G<J;G++){const q=U[G],te=w(q,W),Me=b%L,xe=Me%te.boundary,We=Me+xe;b+=xe,We!==0&&L-We<te.storage&&(b+=L-We),G===0&&(Q=b),b+=te.storage}const j=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new j((b-Q)/Float32Array.BYTES_PER_ELEMENT),K.__offset=Q}}const M=b%L;return M>0&&(b+=L-M),R.__size=b,R.__cache={},this}function w(R,N){const b={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(b.boundary=4,b.storage=4):R.isVector2?(b.boundary=8,b.storage=8):R.isVector3||R.isColor?(b.boundary=16,b.storage=12):R.isVector4?(b.boundary=16,b.storage=16):R.isMatrix3?(b.boundary=16,b.storage=48):R.isMatrix4?(b.boundary=16,b.storage=64):R.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(b.boundary=16,b.storage=R.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",R),N===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(R){const N=R.target;N.removeEventListener("dispose",p),e.deleteBuffer(r[N.id]),delete r[N.id],delete a[N.id]}function d(){for(const R in r)e.deleteBuffer(r[R]);r={},a={}}return{bind:o,update:l,dispose:d}}const Pd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ot=null;function wd(){return Ot===null&&(Ot=new No(Pd,16,16,dn,Xt),Ot.name="DFG_LUT",Ot.minFilter=xt,Ot.magFilter=xt,Ot.wrapS=Bn,Ot.wrapT=Bn,Ot.generateMipmaps=!1,Ot.needsUpdate=!0),Ot}class hp{constructor(n={}){const{canvas:t=$a(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:m=!1,outputBufferType:S=Gt}=n;this.isWebGLRenderer=!0;let T;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=i.getContextAttributes().alpha}else T=o;const w=S,p=new Set([aa,oa,sa]),d=new Set([Gt,nn,Hn,hn,la,ca]),R=new Uint32Array(4),N=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let L=null,M=null;const s=[],E=[];let H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let F=!1,K=null,U=null,W=null,Q=null;this._outputColorSpace=ln;let j=0,G=0,J=null,q=-1,te=null;const Me=new Mt,xe=new Mt;let We=null;const X=new ke(0);let pe=0,ve=t.width,be=t.height,he=1,ye=null,vt=null;const Le=new Mt(0,0,ve,be),Ye=new Mt(0,0,ve,be);let je=!1;const Oe=new $r,ut=new Qa;let it=!1,At=!1;const Qe=new kt,wt=new Ge,dt=new Mt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Ct(){return J===null?he:1}let C=i;function Lt(u,A){return t.getContext(u,A)}let Je,et,re,ot,Re,Pe,_,f,D,Y,z,ne,ae,V,k,ie,me,x,B,Z,ee,le,ce;try{const u={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ja}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){const A="webgl2";if(C=Lt(A,u),C===null)throw Lt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(u){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),tt("WebGLRenderer: "+u.message),u}function Ae(){Je=new Uf(C),Je.init(),ee=new Md(C,Je),et=new Tf(C,Je,n,ee),re=new Sd(C,Je),et.reversedDepthBuffer&&m&&re.buffers.depth.setReversed(!0),U=C.createFramebuffer(),W=C.createFramebuffer(),Q=C.createFramebuffer(),ot=new Ff(C),Re=new ad,Pe=new Ed(C,Je,re,Re,et,ee,ot),_=new If(P),f=new Us(C),le=new Mf(C,f),D=new yf(C,f,ot,le),Y=new Gf(C,D,f,le,ot),x=new Bf(C,et,Pe),k=new Rf(Re),z=new rd(P,_,Je,et,le,k),ne=new Cd(P,Re),ae=new sd,V=new pd(Je),me=new Ef(P,_,re,Y,T,c),ie=new vd(P,Y,et),ce=new Ld(C,ot,et,re),B=new xf(C,Je,ot),Z=new Of(C,Je,ot),ot.programs=z.programs,P.capabilities=et,P.extensions=Je,P.properties=Re,P.renderLists=ae,P.shadowMap=ie,P.state=re,P.info=ot}w!==Gt&&(H=new Vf(w,t.width,t.height,l,r,a));const $=new Ad(P,C);this.xr=$,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const u=Je.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=Je.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(u){u===void 0||u===he||(he=u,this.setSize(ve,be,!1))},this.getSize=function(u){return u.set(ve,be)},this.setSize=function(u,A,O=!0){if($.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=u,be=A,t.width=Math.floor(u*he),t.height=Math.floor(A*he),O===!0&&(t.style.width=u+"px",t.style.height=A+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,u,A)},this.getDrawingBufferSize=function(u){return u.set(ve*he,be*he).floor()},this.setDrawingBufferSize=function(u,A,O){ve=u,be=A,he=O,t.width=Math.floor(u*O),t.height=Math.floor(A*O),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,u,A)},this.setEffects=function(u){if(w===Gt){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let A=0;A<u.length;A++)if(u[A].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(Me)},this.getViewport=function(u){return u.copy(Le)},this.setViewport=function(u,A,O,I){u.isVector4?Le.set(u.x,u.y,u.z,u.w):Le.set(u,A,O,I),re.viewport(Me.copy(Le).multiplyScalar(Ct()).round())},this.getScissor=function(u){return u.copy(Ye)},this.setScissor=function(u,A,O,I){u.isVector4?Ye.set(u.x,u.y,u.z,u.w):Ye.set(u,A,O,I),re.scissor(xe.copy(Ye).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(u){re.setScissorTest(je=u)},this.setOpaqueSort=function(u){ye=u},this.setTransparentSort=function(u){vt=u},this.getClearColor=function(u){return u.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(u=!0,A=!0,O=!0){let I=0;if(u){let y=!1;if(J!==null){const oe=J.texture.format;y=p.has(oe)}if(y){const oe=J.texture.type,_e=d.has(oe),se=me.getClearColor(),de=me.getClearAlpha(),Te=se.r,Ce=se.g,Fe=se.b;_e?(R[0]=Te,R[1]=Ce,R[2]=Fe,R[3]=de,C.clearBufferuiv(C.COLOR,0,R)):(N[0]=Te,N[1]=Ce,N[2]=Fe,N[3]=de,C.clearBufferiv(C.COLOR,0,N))}else I|=C.COLOR_BUFFER_BIT}A&&(I|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(I|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&C.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(u){u.setRenderer(this),K=u},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),H!==null&&H.dispose(),me.dispose(),ae.dispose(),V.dispose(),Pe.dispose(),Re.dispose(),_.dispose(),Y.dispose(),D.dispose(),le.dispose(),ce.dispose(),z.dispose(),$.dispose(),$.removeEventListener("sessionstart",xi),$.removeEventListener("sessionend",Ti),$t.stop()};function we(u){u.preventDefault(),Di("WebGLRenderer: Context Lost."),F=!0}function Ee(){Di("WebGLRenderer: Context Restored."),F=!1;const u=ot.autoReset,A=ie.enabled,O=ie.autoUpdate,I=ie.needsUpdate,y=ie.type;Ae(),ot.autoReset=u,ie.enabled=A,ie.autoUpdate=O,ie.needsUpdate=I,ie.type=y}function fe(u){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function Ne(u){const A=u.target;A.removeEventListener("dispose",Ne),at(A)}function at(u){Nt(u),Re.remove(u)}function Nt(u){const A=Re.get(u).programs;A!==void 0&&(A.forEach(function(O){z.releaseProgram(O)}),(u.isShaderMaterial||u.isNodeMaterial)&&z.releaseShaderCache(u))}this.renderBufferDirect=function(u,A,O,I,y,oe){A===null&&(A=Rt);const _e=y.isMesh&&y.matrixWorld.determinantAffine()<0,se=qa(u,A,O,I,y);re.setMaterial(I,_e);let de=O.index,Te=1;if(I.wireframe===!0){if(de=D.getWireframeAttribute(O),de===void 0)return;Te=2}const Ce=O.drawRange,Fe=O.attributes.position;let Se=Ce.start*Te,Ue=(Ce.start+Ce.count)*Te;oe!==null&&(Se=Math.max(Se,oe.start*Te),Ue=Math.min(Ue,(oe.start+oe.count)*Te)),de!==null?(Se=Math.max(Se,0),Ue=Math.min(Ue,de.count)):Fe!=null&&(Se=Math.max(Se,0),Ue=Math.min(Ue,Fe.count));const rt=Ue-Se;if(rt<0||rt===1/0)return;le.setup(y,I,se,O,de);let Ke,Xe=B;if(de!==null&&(Ke=f.get(de),Xe=Z,Xe.setIndex(Ke)),y.isMesh)I.wireframe===!0?(re.setLineWidth(I.wireframeLinewidth*Ct()),Xe.setMode(C.LINES)):Xe.setMode(C.TRIANGLES);else if(y.isLine){let pt=I.linewidth;pt===void 0&&(pt=1),re.setLineWidth(pt*Ct()),y.isLineSegments?Xe.setMode(C.LINES):y.isLineLoop?Xe.setMode(C.LINE_LOOP):Xe.setMode(C.LINE_STRIP)}else y.isPoints?Xe.setMode(C.POINTS):y.isSprite&&Xe.setMode(C.TRIANGLES);if(y.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Xe.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else{const pt=y._multiDrawStarts,ge=y._multiDrawCounts,_t=y._multiDrawCount,Ve=de?f.get(de).bytesPerElement:1,jt=Re.get(I).currentProgram.getUniforms();for(let ht=0;ht<_t;ht++)jt.setValue(C,"_gl_DrawID",ht),Xe.render(pt[ht]/Ve,ge[ht])}else if(y.isInstancedMesh)Xe.renderInstances(Se,rt,y.count);else if(O.isInstancedBufferGeometry){const pt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ge=Math.min(O.instanceCount,pt);Xe.renderInstances(Se,rt,ge)}else Xe.render(Se,rt)};function Mi(u,A,O,I){K!==null&&u.isNodeMaterial&&K.setObject(I,u),it===!0&&k.setState(u,O,!1),u.transparent===!0&&u.side===Ht&&u.forceSinglePass===!1?(u.side=Tt,u.needsUpdate=!0,gn(u,A,I),u.side=cn,u.needsUpdate=!0,gn(u,A,I),u.side=Ht):gn(u,A,I)}this.compile=function(u,A,O=null){O===null&&(O=u),K!==null&&K.renderStart(u,A,O),M=V.get(O),M.init(A),E.push(M),O.traverseVisible(function(y){y.isLight&&y.layers.test(A.layers)&&(M.pushLight(y),y.castShadow&&M.pushShadow(y))}),u!==O&&u.traverseVisible(function(y){y.isLight&&y.layers.test(A.layers)&&(M.pushLight(y),y.castShadow&&M.pushShadow(y))}),M.setupLights(),K!==null&&K.updateLights(M.state.lightsArray),At=this.localClippingEnabled,it=k.init(this.clippingPlanes,At),it===!0&&k.setGlobalState(this.clippingPlanes,A),K!==null&&ie.render(M.state.shadowsArray,O,A);const I=new Set;return u.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;const oe=y.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const se=oe[_e];Mi(se,O,A,y),I.add(se)}else Mi(oe,O,A,y),I.add(oe)}),M=E.pop(),K!==null&&K.renderEnd(),I},this.compileAsync=function(u,A,O=null){const I=this.compile(u,A,O);return new Promise(y=>{function oe(){if(I.forEach(function(_e){const de=Re.get(_e).currentProgram;(de===void 0||de.isReady())&&I.delete(_e)}),I.size===0){y(u);return}setTimeout(oe,10)}Je.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Yn=null;function Xa(u){Yn&&Yn(u)}function xi(){$t.stop()}function Ti(){$t.start()}const $t=new wa;$t.setAnimationLoop(Xa),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(u){Yn=u,$.setAnimationLoop(u),u===null?$t.stop():$t.start()},$.addEventListener("sessionstart",xi),$.addEventListener("sessionend",Ti),this.render=function(u,A){if(A!==void 0&&A.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;K!==null&&K.renderStart(u,A);const O=$.enabled===!0&&$.isPresenting===!0,I=H!==null&&(J===null||O)&&H.begin(P,J);if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(A),A=$.getCamera()),u.isScene===!0&&u.onBeforeRender(P,u,A,J),M=V.get(u,E.length),M.init(A),M.state.textureUnits=Pe.getTextureUnits(),E.push(M),Qe.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?ut.setFromArrayCamera(A):Oe.setFromProjectionMatrix(Qe,Ii,A.reversedDepth),At=this.localClippingEnabled,it=k.init(this.clippingPlanes,At),L=ae.get(u,s.length),L.init(),s.push(L),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const _e=P.xr.getDepthSensingMesh();_e!==null&&Zn(_e,A,-1/0,P.sortObjects)}Zn(u,A,0,P.sortObjects),L.finish(),K!==null&&K.updateLights(M.state.lightsArray),P.sortObjects===!0&&L.sort(ye,vt),bt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,bt&&me.addToRenderList(L,u),this.info.autoReset===!0&&this.info.reset(),it===!0&&k.beginShadows();const y=M.state.shadowsArray;if(ie.render(y,u,A),it===!0&&k.endShadows(),(I&&H.hasRenderPass())===!1){const _e=L.opaque,se=L.transmissive;if(M.setupLights(),A.isArrayCamera){const de=A.cameras;if(se.length>0)for(let Te=0,Ce=de.length;Te<Ce;Te++){const Fe=de[Te];Ai(_e,se,u,Fe)}bt&&me.render(u);for(let Te=0,Ce=de.length;Te<Ce;Te++){const Fe=de[Te];Ri(L,u,Fe,Fe.viewport)}}else se.length>0&&Ai(_e,se,u,A),bt&&me.render(u),Ri(L,u,A)}J!==null&&G===0&&(Pe.updateMultisampleRenderTarget(J),Pe.updateRenderTargetMipmap(J)),I&&H.end(P),u.isScene===!0&&u.onAfterRender(P,u,A),le.resetDefaultState(),q=-1,te=null,E.pop(),E.length>0?(M=E[E.length-1],Pe.setTextureUnits(M.state.textureUnits),it===!0&&k.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,s.pop(),s.length>0?L=s[s.length-1]:L=null,K!==null&&K.renderEnd()};function Zn(u,A,O,I){if(u.visible===!1)return;if(u.layers.test(A.layers)){if(u.isGroup)O=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(A);else if(u.isLight)M.pushLight(u),u.castShadow&&M.pushShadow(u);else if(u.isSprite){const _e=A.isArrayCamera?ut:Oe;if(!u.frustumCulled||u.intersectsFrustum(_e)){I&&dt.setFromMatrixPosition(u.matrixWorld).applyMatrix4(Qe);const se=Y.update(u),de=u.material;de.visible&&L.push(u,se,de,O,dt.z,null,A)}}else if(u.isMesh||u.isLine||u.isPoints){const _e=A.isArrayCamera?ut:Oe;if(!u.frustumCulled||u.intersectsFrustum(_e)){const se=Y.update(u),de=u.material;if(I&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),dt.copy(u.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),dt.copy(se.boundingSphere.center)),dt.applyMatrix4(u.matrixWorld).applyMatrix4(Qe)),Array.isArray(de)){const Te=se.groups;for(let Ce=0,Fe=Te.length;Ce<Fe;Ce++){const Se=Te[Ce],Ue=de[Se.materialIndex];Ue&&Ue.visible&&L.push(u,se,Ue,O,dt.z,Se,A)}}else de.visible&&L.push(u,se,de,O,dt.z,null,A)}}}const oe=u.children;for(let _e=0,se=oe.length;_e<se;_e++)Zn(oe[_e],A,O,I)}function Ri(u,A,O,I){const{opaque:y,transmissive:oe,transparent:_e}=u;M.setupLightsView(O),it===!0&&k.setGlobalState(P.clippingPlanes,O),I&&re.viewport(Me.copy(I)),y.length>0&&bn(y,A,O),oe.length>0&&bn(oe,A,O),_e.length>0&&bn(_e,A,O),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Ai(u,A,O,I){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[I.id]===void 0){const Se=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[I.id]=new Vt(1,1,{generateMipmaps:!0,type:Se?Xt:Gt,minFilter:en,samples:Math.max(4,et.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const oe=M.state.transmissionRenderTarget[I.id],_e=I.viewport||Me;oe.setSize(_e.z*P.transmissionResolutionScale,_e.w*P.transmissionResolutionScale);const se=P.getRenderTarget(),de=P.getActiveCubeFace(),Te=P.getActiveMipmapLevel();P.setRenderTarget(oe),P.getClearColor(X),pe=P.getClearAlpha(),pe<1&&P.setClearColor(16777215,.5),P.clear(),bt&&me.render(O);const Ce=P.toneMapping;P.toneMapping=zt;const Fe=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),M.setupLightsView(I),it===!0&&k.setGlobalState(P.clippingPlanes,I),bn(u,O,I),Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ue=0,rt=A.length;Ue<rt;Ue++){const Ke=A[Ue],{object:Xe,geometry:pt,material:ge,group:_t}=Ke;if(ge.side===Ht&&Xe.layers.test(I.layers)){const Ve=ge.side;ge.side=Tt,ge.needsUpdate=!0,bi(Xe,O,I,pt,ge,_t),ge.side=Ve,ge.needsUpdate=!0,Se=!0}}Se===!0&&(Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe))}P.setRenderTarget(se,de,Te),P.setClearColor(X,pe),Fe!==void 0&&(I.viewport=Fe),P.toneMapping=Ce}function bn(u,A,O){const I=A.isScene===!0?A.overrideMaterial:null;for(let y=0,oe=u.length;y<oe;y++){const _e=u[y],{object:se,geometry:de,group:Te}=_e;let Ce=_e.material;Ce.allowOverride===!0&&I!==null&&(Ce=I),se.layers.test(O.layers)&&bi(se,A,O,de,Ce,Te)}}function bi(u,A,O,I,y,oe){K!==null&&y.isNodeMaterial&&K.setObject(u,y),u.onBeforeRender(P,A,O,I,y,oe),u.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),y.onBeforeRender(P,A,O,I,u,oe),y.transparent===!0&&y.side===Ht&&y.forceSinglePass===!1?(y.side=Tt,y.needsUpdate=!0,P.renderBufferDirect(O,A,I,y,u,oe),y.side=cn,y.needsUpdate=!0,P.renderBufferDirect(O,A,I,y,u,oe),y.side=Ht):P.renderBufferDirect(O,A,I,y,u,oe),u.onAfterRender(P,A,O,I,y,oe)}function Ci(u){let A=0;for(const O of u)O.texture!==null&&A++;return A}function gn(u,A,O){A.isScene!==!0&&(A=Rt);const I=Re.get(u),y=M.state.lights,oe=M.state.shadowsArray,_e=y.state.version,se=z.getParameters(u,y.state,oe,A,O,M.state.lightProbeGridArray),de=z.getProgramCacheKey(se);let Te=I.programs;I.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?A.environment:null,I.fog=A.fog;const Ce=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;I.envMap=_.get(u.envMap||I.environment,Ce),I.envMapRotation=I.environment!==null&&u.envMap===null?A.environmentRotation:u.envMapRotation,Te===void 0&&(u.addEventListener("dispose",Ne),Te=new Map,I.programs=Te,I.programVariants=new Map);let Fe=Te.get(de);if(Fe!==void 0){if(I.currentProgram===Fe&&I.lightsStateVersion===_e)return Pi(u,se),Fe}else se.uniforms=z.getUniforms(u),K!==null&&u.isNodeMaterial&&K.build(u,O,se),u.onBeforeCompile(se,P),Fe=z.acquireProgram(se,de),Te.set(de,Fe),I.uniforms=se.uniforms;const Se=I.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Se.clippingPlanes=k.uniform),Pi(u,se),I.needsLights=Za(u),I.lightsStateVersion=_e,I.needsLights&&(Se.ambientLightColor.value=y.state.ambient,Se.sunLights.value=y.state.sun,Se.sunLightShadows.value=y.state.sunShadow,Se.directionalLights.value=y.state.directional,Se.directionalLightShadows.value=y.state.directionalShadow,Se.spotLights.value=y.state.spot,Se.spotLightShadows.value=y.state.spotShadow,Se.rectAreaLights.value=y.state.rectArea,Se.ltc_1.value=y.state.rectAreaLTC1,Se.ltc_2.value=y.state.rectAreaLTC2,Se.pointLights.value=y.state.point,Se.pointLightShadows.value=y.state.pointShadow,Se.hemisphereLights.value=y.state.hemi,Se.sunShadowMatrix.value=y.state.sunShadowMatrix,Se.sunShadowCascade.value=y.state.sunShadowCascade,Se.directionalShadowMatrix.value=y.state.directionalShadowMatrix,Se.spotLightMatrix.value=y.state.spotLightMatrix,Se.spotLightMap.value=y.state.spotLightMap,Se.pointShadowMatrix.value=y.state.pointShadowMatrix),I.numLightProbeGrids=Ci(M.state.lightProbeGridArray),I.currentProgram=Fe,I.uniformsList=null,Fe}function Ka(u,A,O,I,y){const oe=Re.get(u),_e=oe.currentProgram.id+","+I+","+y;let se=oe.programVariants.get(_e);return se===void 0?(se=gn(u,A,O),oe.programVariants.set(_e,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=I,oe.toneMapping=y),se}function Li(u){if(u.uniformsList===null){const A=u.currentProgram.getUniforms();u.uniformsList=Fn.seqWithValue(A.seq,u.uniforms)}return u.uniformsList}function Pi(u,A){const O=Re.get(u);O.outputColorSpace=A.outputColorSpace,O.batching=A.batching,O.batchingColor=A.batchingColor,O.instancing=A.instancing,O.instancingColor=A.instancingColor,O.instancingMorph=A.instancingMorph,O.skinning=A.skinning,O.morphTargets=A.morphTargets,O.morphNormals=A.morphNormals,O.morphColors=A.morphColors,O.morphTargetsCount=A.morphTargetsCount,O.numClippingPlanes=A.numClippingPlanes,O.numIntersection=A.numClipIntersection,O.vertexAlphas=A.vertexAlphas,O.vertexTangents=A.vertexTangents,O.toneMapping=A.toneMapping}function qa(u,A,O,I,y){A.isScene!==!0&&(A=Rt),Pe.resetTextureUnits();const oe=A.fog,_e=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?A.environment:null,se=J===null?P.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:$e.workingColorSpace,de=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Te=_.get(I.envMap||_e,de),Ce=I.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Fe=!!O.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Se=!!O.morphAttributes.position,Ue=!!O.morphAttributes.normal,rt=!!O.morphAttributes.color;let Ke=zt;I.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ke=P.toneMapping);const Xe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pt=Xe!==void 0?Xe.length:0,ge=Re.get(I),_t=M.state.lights;if(it===!0&&(At===!0||u!==te)){const Ze=u===te&&I.id===q;k.setState(I,u,Ze)}let Ve=!1,jt=!1;I.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==_t.state.version||y.isBatchedMesh&&ge.batching===!1||!y.isBatchedMesh&&ge.batching===!0||y.isBatchedMesh&&ge.batchingColor===!0&&y._colorsTexture===null||y.isBatchedMesh&&ge.batchingColor===!1&&y._colorsTexture!==null||y.isInstancedMesh&&ge.instancing===!1||!y.isInstancedMesh&&ge.instancing===!0||y.isSkinnedMesh&&ge.skinning===!1||!y.isSkinnedMesh&&ge.skinning===!0||y.isInstancedMesh&&ge.instancingColor===!0&&y.instanceColor===null||y.isInstancedMesh&&ge.instancingColor===!1&&y.instanceColor!==null||y.isInstancedMesh&&ge.instancingMorph===!0&&y.morphTexture===null||y.isInstancedMesh&&ge.instancingMorph===!1&&y.morphTexture!==null||ge.envMap!==Te||I.fog===!0&&ge.fog!==oe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==k.numPlanes||ge.numIntersection!==k.numIntersection)||ge.vertexAlphas!==Ce||ge.vertexTangents!==Fe||ge.morphTargets!==Se||ge.morphNormals!==Ue||ge.morphColors!==rt||ge.morphTargetsCount!==pt||ge.numLightProbeGrids!==Ci(M.state.lightProbeGridArray)?Ve=!0:(ge.outputColorSpace!==se||ge.toneMapping!==Ke)&&(jt=!0):(Ve=!0,ge.__version=I.version);let ht=ge.currentProgram;(Ve===!0||jt===!0)&&(ht=jt===!0?Ka(I,A,y,se,Ke):gn(I,A,y),K&&I.isNodeMaterial&&K.onUpdateProgram(I,ht,ge));let Cn=!1,Kt=!1,Qt=!1;const He=ht.getUniforms(),ft=ge.uniforms;if(re.useProgram(ht.program)&&(Cn=!0,Kt=!0,Qt=!0),I.id!==q&&(q=I.id,Kt=!0),Cn||te!==u){re.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),He.setValue(C,"projectionMatrix",u.projectionMatrix),He.setValue(C,"viewMatrix",u.matrixWorldInverse);const st=He.map.cameraPosition;st!==void 0&&st.setValue(C,wt.setFromMatrixPosition(u.matrixWorld)),et.logarithmicDepthBuffer&&He.setValue(C,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&He.setValue(C,"isOrthographic",u.isOrthographicCamera===!0),te!==u&&(te=u,Kt=!0,Qt=!0)}if(ge.needsLights&&(_t.state.sunShadowMap.length>0&&He.setValue(C,"sunShadowMap",_t.state.sunShadowMap,Pe),_t.state.directionalShadowMap.length>0&&He.setValue(C,"directionalShadowMap",_t.state.directionalShadowMap,Pe),_t.state.spotShadowMap.length>0&&He.setValue(C,"spotShadowMap",_t.state.spotShadowMap,Pe),_t.state.pointShadowMap.length>0&&He.setValue(C,"pointShadowMap",_t.state.pointShadowMap,Pe)),y.isSkinnedMesh){He.setOptional(C,y,"bindMatrix"),He.setOptional(C,y,"bindMatrixInverse");const Ze=y.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),He.setValue(C,"boneTexture",Ze.boneTexture,Pe))}y.isBatchedMesh&&(He.setOptional(C,y,"batchingTexture"),He.setValue(C,"batchingTexture",y._matricesTexture,Pe),He.setOptional(C,y,"batchingIdTexture"),He.setValue(C,"batchingIdTexture",y._indirectTexture,Pe),He.setOptional(C,y,"batchingColorTexture"),y._colorsTexture!==null&&He.setValue(C,"batchingColorTexture",y._colorsTexture,Pe));const Dt=O.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&x.update(y,O,ht),(Kt||ge.receiveShadow!==y.receiveShadow)&&(ge.receiveShadow=y.receiveShadow,He.setValue(C,"receiveShadow",y.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&A.environment!==null&&(ft.envMapIntensity.value=A.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=wd()),Kt){if(He.setValue(C,"toneMappingExposure",P.toneMappingExposure),ge.needsLights&&Ya(ft,Qt),oe&&I.fog===!0&&ne.refreshFogUniforms(ft,oe),ne.refreshMaterialUniforms(ft,I,he,be,M.state.transmissionRenderTarget[u.id]),ge.needsLights&&ge.numLightProbeGrids>0){const Ze=b;let st=0;for(const yt of M.state.lightProbeGridArray)yt.texture!==null&&(Ze.textures[st]=yt.texture,Ze.min[st]=yt.boundingBox.min,Ze.max[st]=yt.boundingBox.max,Ze.resolution[st]=yt.resolution,Ze.intensity[st]=yt.intensity,st++);for(const yt in Ze)Ze[yt].length=st;ft.probesSH.value=Ze.textures,ft.probesMin.value=Ze.min,ft.probesMax.value=Ze.max,ft.probesResolution.value=Ze.resolution,ft.probesIntensity.value=Ze.intensity}Fn.upload(C,Li(ge),ft,Pe)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Fn.upload(C,Li(ge),ft,Pe),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&He.setValue(C,"center",y.center),He.setValue(C,"modelViewMatrix",y.modelViewMatrix),He.setValue(C,"normalMatrix",y.normalMatrix),He.setValue(C,"modelMatrix",y.matrixWorld),I.uniformsGroups!==void 0){const Ze=I.uniformsGroups;for(let st=0,yt=Ze.length;st<yt;st++){const Ni=Ze[st];ce.update(Ni,ht),ce.bind(Ni,ht)}}return ht}function Ya(u,A){u.ambientLightColor.needsUpdate=A,u.sunLights.needsUpdate=A,u.sunLightShadows.needsUpdate=A,u.directionalLights.needsUpdate=A,u.directionalLightShadows.needsUpdate=A,u.pointLights.needsUpdate=A,u.pointLightShadows.needsUpdate=A,u.spotLights.needsUpdate=A,u.spotLightShadows.needsUpdate=A,u.rectAreaLights.needsUpdate=A,u.hemisphereLights.needsUpdate=A}function Za(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(u,A,O){const I=Re.get(u);I.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),Re.get(u.texture).__webglTexture=A,Re.get(u.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:O,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,A){const O=Re.get(u);O.__webglFramebuffer=A,O.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(u,A=0,O=0){J=u,j=A,G=O;let I=null,y=!1,oe=!1;if(u){const se=Re.get(u);if(se.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(C.FRAMEBUFFER,se.__webglFramebuffer),Me.copy(u.viewport),xe.copy(u.scissor),We=u.scissorTest,re.viewport(Me),re.scissor(xe),re.setScissorTest(We),q=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(u);else if(se.__hasExternalTextures)Pe.rebindTextures(u,Re.get(u.texture).__webglTexture,Re.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const Ce=u.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(u.width!==Ce.image.width||u.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(u)}}const de=u.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(oe=!0);const Te=Re.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(Te[A])?I=Te[A][O]:I=Te[A],y=!0):u.samples>0&&Pe.useMultisampledRTT(u)===!1?I=Re.get(u).__webglMultisampledFramebuffer:Array.isArray(Te)?I=Te[O]:I=Te,Me.copy(u.viewport),xe.copy(u.scissor),We=u.scissorTest}else Me.copy(Le).multiplyScalar(he).round(),xe.copy(Ye).multiplyScalar(he).round(),We=je;if(O!==0&&(I=U),re.bindFramebuffer(C.FRAMEBUFFER,I)&&re.drawBuffers(u,I),re.viewport(Me),re.scissor(xe),re.setScissorTest(We),y){const se=Re.get(u.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+A,se.__webglTexture,O)}else if(oe){const se=A;for(let de=0;de<u.textures.length;de++){const Te=Re.get(u.textures[de]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+de,Te.__webglTexture,O,se)}}else if(u!==null&&O!==0){const se=Re.get(u.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,se.__webglTexture,O)}q=-1};function wi(u){const A=Re.get(u);return(A.__readFormat!==u.format||A.__readType!==u.type)&&(A.__readFormat=u.format,A.__readType=u.type,A.__formatReadable=et.textureFormatReadable(u.format),A.__typeReadable=et.textureTypeReadable(u.type)),A}this.readRenderTargetPixels=function(u,A,O,I,y,oe,_e,se=0){if(!(u&&u.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Re.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&_e!==void 0&&(de=de[_e]),Array.isArray(de)&&(de=de[0]),de){const Te=re.getBoundFramebuffer(C.READ_FRAMEBUFFER);re.bindFramebuffer(C.READ_FRAMEBUFFER,de);try{const Ce=u.textures[se],Fe=Ce.format,Se=Ce.type;u.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+se);const Ue=wi(Ce);if(Ue.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=u.width-I&&O>=0&&O<=u.height-y&&C.readPixels(A,O,I,y,ee.convert(Fe),ee.convert(Se),oe)}finally{re.bindFramebuffer(C.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(u,A,O,I,y,oe,_e,se=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Re.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&_e!==void 0&&(de=de[_e]),Array.isArray(de)&&(de=de[0]),de)if(A>=0&&A<=u.width-I&&O>=0&&O<=u.height-y){const Te=re.getBoundFramebuffer(C.READ_FRAMEBUFFER);re.bindFramebuffer(C.READ_FRAMEBUFFER,de);const Ce=u.textures[se],Fe=Ce.format,Se=Ce.type;u.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+se);const Ue=wi(Ce);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(A,O,I,y,ee.convert(Fe),ee.convert(Se),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(C.READ_FRAMEBUFFER,Te);const Ke=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ja(C,Ke,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(rt),C.deleteSync(Ke),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,A=null,O=0){const I=Math.pow(2,-O),y=Math.floor(u.image.width*I),oe=Math.floor(u.image.height*I),_e=A!==null?A.x:0,se=A!==null?A.y:0;Pe.setTexture2D(u,0),re.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,_e,se,y,oe),re.unbindTexture()},this.copyTextureToTexture=function(u,A,O=null,I=null,y=0,oe=0){let _e,se,de,Te,Ce,Fe,Se,Ue,rt;const Ke=u.isCompressedTexture?u.mipmaps[oe]:u.image;if(O!==null)_e=O.max.x-O.min.x,se=O.max.y-O.min.y,de=O.isBox3?O.max.z-O.min.z:1,Te=O.min.x,Ce=O.min.y,Fe=O.isBox3?O.min.z:0;else{const He=Math.pow(2,-y);_e=Math.floor(u.width*He),se=Math.floor(u.height*He),u.isDataArrayTexture?de=Ke.depth:u.isData3DTexture?de=Math.floor(Ke.depth*He):de=1,Te=0,Ce=0,Fe=0}I!==null?(Se=I.x,Ue=I.y,rt=I.z):(Se=0,Ue=0,rt=0);const Xe=ee.convert(A.format),pt=ee.convert(A.type);let ge;A.isData3DTexture?(Pe.setTexture3D(A,0),ge=C.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Pe.setTexture2DArray(A,0),ge=C.TEXTURE_2D_ARRAY):(Pe.setTexture2D(A,0),ge=C.TEXTURE_2D),re.activeTexture(C.TEXTURE0),re.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,A.flipY),re.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),re.pixelStorei(C.UNPACK_ALIGNMENT,A.unpackAlignment);const _t=re.getParameter(C.UNPACK_ROW_LENGTH),Ve=re.getParameter(C.UNPACK_IMAGE_HEIGHT),jt=re.getParameter(C.UNPACK_SKIP_PIXELS),ht=re.getParameter(C.UNPACK_SKIP_ROWS),Cn=re.getParameter(C.UNPACK_SKIP_IMAGES);re.pixelStorei(C.UNPACK_ROW_LENGTH,Ke.width),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ke.height),re.pixelStorei(C.UNPACK_SKIP_PIXELS,Te),re.pixelStorei(C.UNPACK_SKIP_ROWS,Ce),re.pixelStorei(C.UNPACK_SKIP_IMAGES,Fe);const Kt=u.isDataArrayTexture||u.isData3DTexture,Qt=A.isDataArrayTexture||A.isData3DTexture;if(u.isDepthTexture){const He=Re.get(u),ft=Re.get(A),Dt=Re.get(He.__renderTarget),Ze=Re.get(ft.__renderTarget);re.bindFramebuffer(C.READ_FRAMEBUFFER,Dt.__webglFramebuffer),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let st=0;st<de;st++)Kt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(u).__webglTexture,y,Fe+st),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(A).__webglTexture,oe,rt+st)),C.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ue,Se+_e,Ue+se,C.DEPTH_BUFFER_BIT,C.NEAREST);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(y!==0||u.isRenderTargetTexture||Re.has(u)){const He=Re.get(u),ft=Re.get(A);re.bindFramebuffer(C.READ_FRAMEBUFFER,W),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,Q);for(let Dt=0;Dt<de;Dt++)Kt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,He.__webglTexture,y,Fe+Dt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,He.__webglTexture,y),Qt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ft.__webglTexture,oe,rt+Dt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ft.__webglTexture,oe),y!==0?C.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ue,Se+_e,Ue+se,C.COLOR_BUFFER_BIT,C.NEAREST):Qt?C.copyTexSubImage3D(ge,oe,Se,Ue,rt+Dt,Te,Ce,_e,se):C.copyTexSubImage2D(ge,oe,Se,Ue,Te,Ce,_e,se);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Qt?u.isDataTexture||u.isData3DTexture?C.texSubImage3D(ge,oe,Se,Ue,rt,_e,se,de,Xe,pt,Ke.data):A.isCompressedArrayTexture?C.compressedTexSubImage3D(ge,oe,Se,Ue,rt,Ke.width,Ke.height,de,Xe,Ke.data):C.texSubImage3D(ge,oe,Se,Ue,rt,_e,se,de,Xe,pt,Ke):u.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,Se,Ue,_e,se,Xe,pt,Ke.data):u.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,Se,Ue,Ke.width,Ke.height,Xe,Ke.data):C.texSubImage2D(C.TEXTURE_2D,oe,Se,Ue,_e,se,Xe,pt,Ke);re.pixelStorei(C.UNPACK_ROW_LENGTH,_t),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ve),re.pixelStorei(C.UNPACK_SKIP_PIXELS,jt),re.pixelStorei(C.UNPACK_SKIP_ROWS,ht),re.pixelStorei(C.UNPACK_SKIP_IMAGES,Cn),oe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&C.generateMipmap(ge),re.unbindTexture()},this.initRenderTarget=function(u){Re.get(u).__webglFramebuffer===void 0&&Pe.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?Pe.setTextureCube(u,0):u.isData3DTexture?Pe.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?Pe.setTexture2DArray(u,0):Pe.setTexture2D(u,0),re.unbindTexture()},this.resetState=function(){j=0,G=0,J=null,re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(n),t.unpackColorSpace=$e._getUnpackColorSpace()}}const Nd=new Float64Array(1);new Int32Array(Nd.buffer);function zr(e,n){if(n===ls)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===hi||n===Ra){let t=e.getIndex();if(t===null){const a=[],o=e.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===hi)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function Dd(e){const n=new Map,t=new Map,i=e.clone();return ka(e,i,function(r,a){n.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,o=n.get(r),l=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=l.map(function(c){return t.get(c)}),a.bind(a.skeleton,a.bindMatrix)}),i}function ka(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)ka(e.children[i],n.children[i],t)}class mp extends cs{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Xr(t,Ie.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xr(t,Ie.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jd(t)})}load(n,t,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=Rn.extractUrlBase(n);o=Rn.resolveURL(h,this.path)}else o=Rn.extractUrlBase(n);this.manager.itemStart(n);const l=function(h){r?r(h):console.error(h),a.manager.itemError(n),a.manager.itemEnd(n)},c=new Aa(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(h){try{a.parse(h,o,function(g){t(g),a.manager.itemEnd(n)},l)}catch(g){l(g)}},i,l)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let a;const o={},l={},c=new TextDecoder;if(typeof n=="string")a=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===Wa){try{o[Ie.KHR_BINARY_GLTF]=new Qd(n)}catch(v){r&&r(v);return}a=JSON.parse(o[Ie.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(n));else a=n;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new up(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let g=0;g<this.pluginCallbacks.length;g++){const v=this.pluginCallbacks[g](h);v.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[v.name]=v,o[v.name]=!0}if(a.extensionsUsed)for(let g=0;g<a.extensionsUsed.length;++g){const v=a.extensionsUsed[g],m=a.extensionsRequired||[];switch(v){case Ie.KHR_MATERIALS_UNLIT:o[v]=new yd;break;case Ie.KHR_DRACO_MESH_COMPRESSION:o[v]=new Jd(a,this.dracoLoader);break;case Ie.KHR_TEXTURE_TRANSFORM:o[v]=new ep;break;case Ie.KHR_MESH_QUANTIZATION:o[v]=new tp;break;default:m.indexOf(v)>=0&&l[v]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+v+'".')}}h.setExtensions(o),h.setPlugins(l),h.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,a){i.parse(n,t,r,a)})}}function Id(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function nt(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ie={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ud{constructor(n){this.parser=n,this.name=Ie.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[n];let h;const g=new ke(16777215);c.color!==void 0&&g.setRGB(c.color[0],c.color[1],c.color[2],It);const v=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new us(g),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new ba(g),h.distance=v;break;case"spot":h=new fs(g),h.distance=v,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),Ft(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=t.createUniqueName(c.name||"light_"+n),r=Promise.resolve(h),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,a=i.json.nodes[n],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return i._getNodeRef(t.cache,l,c)})}}class yd{constructor(){this.name=Ie.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(n,t,i){const r=[];n.color=new ke(1,1,1),n.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],It),n.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",a.baseColorTexture,ln))}return Promise.all(r)}}class Od{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Fd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new mt(a,a)}return Promise.all(r)}}class Bd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}}class Gd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_DISPERSION}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Hd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class Vd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_SHEEN}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],It)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,ln)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class kd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class Wd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_VOLUME}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],It),Promise.all(r)}}class zd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_IOR}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Xd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_SPECULAR}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],It),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,ln)),Promise.all(r)}}class Kd{constructor(n){this.parser=n,this.name=Ie.EXT_MATERIALS_BUMP}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class qd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class Yd{constructor(n){this.parser=n,this.name=Ie.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,a.source,o)}}class Zd{constructor(n){this.parser=n,this.name=Ie.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],l=r.images[o.source];let c=i.textureLoader;if(l.uri){const h=i.options.manager.getHandler(l.uri);h!==null&&(c=h)}return i.loadTextureImage(n,o.source,c)}}class $d{constructor(n){this.parser=n,this.name=Ie.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],l=r.images[o.source];let c=i.textureLoader;if(l.uri){const h=i.options.manager.getHandler(l.uri);h!==null&&(c=h)}return i.loadTextureImage(n,o.source,c)}}class Xr{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){const c=r.byteOffset||0,h=r.byteLength||0,g=r.count,v=r.byteStride,m=new Uint8Array(l,c,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(g,v,m,r.mode,r.filter).then(function(S){return S.buffer}):o.ready.then(function(){const S=new ArrayBuffer(g*v);return o.decodeGltfBuffer(new Uint8Array(S),g,v,m,r.mode,r.filter),S})})}else return null}}class jd{constructor(n){this.name=Ie.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const h of r.primitives)if(h.mode!==Pt.TRIANGLES&&h.mode!==Pt.TRIANGLE_STRIP&&h.mode!==Pt.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=i.extensions[this.name].attributes,l=[],c={};for(const h in o)l.push(this.parser.getDependency("accessor",o[h]).then(g=>(c[h]=g,c[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(n)),Promise.all(l).then(h=>{const g=h.pop(),v=g.isGroup?g.children:[g],m=h[0].count,S=[];for(const T of v){const w=new kt,p=new Ge,d=new La,R=new Ge(1,1,1),N=new Ca(T.geometry,T.material,m);for(let L=0;L<m;L++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,L),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,L),c.SCALE&&R.fromBufferAttribute(c.SCALE,L),N.setMatrixAt(L,w.compose(p,d,R));let b=null;for(const L in c)if(L==="_COLOR_0"){const M=c[L];N.instanceColor=new Sr(M.array,M.itemSize,M.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(b===null){const s=N.geometry;b=new zn,b.name=s.name;for(const E in s.attributes)b.setAttribute(E,s.attributes[E]);for(const E in s.morphAttributes)b.morphAttributes[E]=s.morphAttributes[E];s.index!==null&&b.setIndex(s.index),b.morphTargetsRelative=s.morphTargetsRelative;for(const E of s.groups)b.addGroup(E.start,E.count,E.materialIndex);s.boundingBox!==null&&(b.boundingBox=s.boundingBox.clone()),s.boundingSphere!==null&&(b.boundingSphere=s.boundingSphere.clone()),b.drawRange.start=s.drawRange.start,b.drawRange.count=s.drawRange.count,b.userData=Object.assign({},s.userData),N.geometry=b}const M=c[L];b.setAttribute(L,new Sr(M.array,M.itemSize,M.normalized))}Si.prototype.copy.call(N,T),this.parser.assignFinalMaterial(N),S.push(N)}return g.isGroup?(g.clear(),g.add(...S),g):S[0]}))}}const Wa="glTF",En=12,Kr={JSON:1313821514,BIN:5130562};class Qd{constructor(n){this.name=Ie.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,En),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wa)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-En,a=new DataView(n,En);let o=0;for(;o<r;){const l=a.getUint32(o,!0);o+=4;const c=a.getUint32(o,!0);if(o+=4,c===Kr.JSON){const h=new Uint8Array(n,En+o,l);this.content=i.decode(h)}else if(c===Kr.BIN){const h=En+o;this.body=n.slice(h,h+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Jd{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ie.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,a=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,l={},c={},h={};for(const g in o){const v=_i[g]||g.toLowerCase();l[v]=o[g]}for(const g in n.attributes){const v=_i[g]||g.toLowerCase();if(o[g]!==void 0){const m=i.accessors[n.attributes[g]],S=sn[m.componentType];h[v]=S.name,c[v]=m.normalized===!0}}return t.getDependency("bufferView",a).then(function(g){return new Promise(function(v,m){r.decodeDracoFile(g,function(S){for(const T in S.attributes){const w=S.attributes[T],p=c[T];p!==void 0&&(w.normalized=p)}v(S)},l,h,It,m)})})}}class ep{constructor(){this.name=Ie.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){if((t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return n;if(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(n.rotation),r=Math.sin(n.rotation);n.matrix.set(n.repeat.x*i,n.repeat.y*r,n.offset.x,-n.repeat.x*r,n.repeat.y*i,n.offset.y,0,0,1),n.matrixAutoUpdate=!1}return n.needsUpdate=!0,n}}class tp{constructor(){this.name=Ie.KHR_MESH_QUANTIZATION}}class za extends Ps{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=n*r*3+r;for(let o=0;o!==r;o++)t[o]=i[a+o];return t}interpolate_(n,t,i,r){const a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=l*2,h=l*3,g=r-t,v=(i-t)/g,m=v*v,S=m*v,T=n*h,w=T-h,p=-2*S+3*m,d=S-m,R=1-p,N=d-m+v;for(let b=0;b!==l;b++){const L=o[w+b+l],M=o[w+b+c]*g,s=o[T+b+l],E=o[T+b]*g;a[b]=R*L+N*M+p*s+d*E}return a}}const np=new La;class ip extends za{interpolate_(n,t,i,r){const a=super.interpolate_(n,t,i,r);return np.fromArray(a).normalize().toArray(a),a}}const Pt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},sn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qr={9728:Et,9729:xt,9984:wn,9985:Qr,9986:ci,9987:en},Yr={33071:Bn,33648:jr,10497:Gn},ai={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_i={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rp={CUBICSPLINE:void 0,LINEAR:Pa,STEP:Ls},oi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ap(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),e.DefaultMaterial}function Jt(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ft(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function op(e,n,t){let i=!1,r=!1,a=!1;for(let h=0,g=n.length;h<g;h++){const v=n[h];if(v.POSITION!==void 0&&(i=!0),v.NORMAL!==void 0&&(r=!0),v.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],l=[],c=[];for(let h=0,g=n.length;h<g;h++){const v=n[h];if(i){const m=v.POSITION!==void 0?t.getDependency("accessor",v.POSITION):e.attributes.position;o.push(m)}if(r){const m=v.NORMAL!==void 0?t.getDependency("accessor",v.NORMAL):e.attributes.normal;l.push(m)}if(a){const m=v.COLOR_0!==void 0?t.getDependency("accessor",v.COLOR_0):e.attributes.color;c.push(m)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){const g=h[0],v=h[1],m=h[2];return i&&(e.morphAttributes.position=g),r&&(e.morphAttributes.normal=v),a&&(e.morphAttributes.color=m),e.morphTargetsRelative=!0,e})}function sp(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lp(e){let n;const t=e.extensions&&e.extensions[Ie.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+si(t.attributes):n=e.indices+":"+si(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+si(e.targets[i]);return n}function si(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function gi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const fp=new kt;class up{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Id,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const l=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(l)===!0;const c=l.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,a=l.indexOf("Firefox")>-1,o=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?(this.textureLoader=new ds(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ps(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Aa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const l={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Jt(a,l,r),Ft(l,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){for(const c of l.scenes)c.updateMatrixWorld();n(l)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){const o=t[r].joints;for(let l=0,c=o.length;l<c;l++)n[o[l]].isBone=!0}for(let r=0,a=n.length;r<a;r++){const o=n[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),a=(o,l)=>{const c=this.associations.get(o);c!=null&&this.associations.set(l,c);for(const[h,g]of o.children.entries())a(g,l.children[h])};return a(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const a=n(t[r]);a&&i.push(a)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ie.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(Rn.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const o=ai[r.type],l=sn[r.componentType],c=r.normalized===!0,h=new l(r.count*o);return Promise.resolve(new Nn(h,o,c))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const l=o[0],c=ai[r.type],h=sn[r.componentType],g=h.BYTES_PER_ELEMENT,v=g*c,m=r.byteOffset||0,S=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,T=r.normalized===!0;let w,p;if(S&&S!==v){const d=Math.floor(m/S),R="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count;let N=t.cache.get(R);N||(w=new h(l,d*S,r.count*S/g),N=new hs(w,S/g),t.cache.add(R,N)),p=new ms(N,c,m%S/g,T)}else l===null?w=new h(r.count*c):w=new h(l,m,r.count*c),p=new Nn(w,c,T);if(r.sparse!==void 0){const d=ai.SCALAR,R=sn[r.sparse.indices.componentType],N=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,L=new R(o[1],N,r.sparse.count*d),M=new h(o[2],b,r.sparse.count*c);l!==null&&(p=new Nn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let s=0,E=L.length;s<E;s++){const H=L[s];if(p.setX(H,M[s*c]),c>=2&&p.setY(H,M[s*c+1]),c>=3&&p.setZ(H,M[s*c+2]),c>=4&&p.setW(H,M[s*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=T}return p})}loadTexture(n){const t=this.json,i=this.options,a=t.textures[n].source,o=t.images[a];let l=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(l=c)}return this.loadTextureImage(n,a,l)}loadTextureImage(n,t,i){const r=this,a=this.json,o=a.textures[n],l=a.images[t],c=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const h=this.loadImageSource(t,i).then(function(g){g.flipY=!1,g.name=o.name||l.name||"",g.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(g.name=l.uri);const m=(a.samplers||{})[o.sampler]||{};return g.magFilter=qr[m.magFilter]||xt,g.minFilter=qr[m.minFilter]||en,g.wrapS=Yr[m.wrapS]||Gn,g.wrapT=Yr[m.wrapT]||Gn,g.generateMipmaps=!g.isCompressedTexture&&g.minFilter!==Et&&g.minFilter!==xt,r.associations.set(g,{textures:n}),g}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(n,t){const i=this,r=this.json,a=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(m=>m.clone());const o=r.images[n],l=self.URL||self.webkitURL;let c=o.uri||"",h=!1,g;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)g=i.getDependency("bufferView",o.bufferView).then(function(m){return new Promise(function(S,T){t.parse(m,S,T)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(m){h=!0;const S=new Blob([m],{type:o.mimeType});return c=l.createObjectURL(S),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");g=Promise.resolve(c).then(function(m){return new Promise(function(S,T){let w=S;t.isImageBitmapLoader===!0&&(w=function(p){const d=new pi(p);d.needsUpdate=!0,S(d)}),t.load(Rn.resolveURL(m,a.path),w,void 0,T)})})}const v=g.then(function(m){return h===!0&&l.revokeObjectURL(c),Ft(m,o),m.userData.mimeType=o.mimeType||cp(o.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),m});return this.sourceCache[n]=v,v}assignTexture(n,t,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[Ie.KHR_TEXTURE_TRANSFORM]){const l=i.extensions!==void 0?i.extensions[Ie.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const c=a.associations.get(o);o=a.extensions[Ie.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),a.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const l="PointsMaterial:"+i.uuid;let c=this.cache.get(l);c||(c=new _s,ti.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(l,c)),i=c}else if(n.isLine){const l="LineBasicMaterial:"+i.uuid;let c=this.cache.get(l);c||(c=new gs,ti.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(l,c)),i=c}if(r||a||o){let l="ClonedMaterial:"+i.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=i.clone(),a&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return Vn}loadMaterial(n){const t=this,i=this.json,r=this.extensions,a=i.materials[n];let o;const l={},c=a.extensions||{},h=[];if(c[Ie.KHR_MATERIALS_UNLIT]){const v=r[Ie.KHR_MATERIALS_UNLIT];o=v.getMaterialType(),h.push(v.extendParams(l,a,t))}else{const v=a.pbrMetallicRoughness||{};if(l.color=new ke(1,1,1),l.opacity=1,Array.isArray(v.baseColorFactor)){const m=v.baseColorFactor;l.color.setRGB(m[0],m[1],m[2],It),l.opacity=m[3]}v.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",v.baseColorTexture,ln)),l.metalness=v.metallicFactor!==void 0?v.metallicFactor:1,l.roughness=v.roughnessFactor!==void 0?v.roughnessFactor:1,v.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",v.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",v.metallicRoughnessTexture))),o=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(n)}),h.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(n,l)})))}a.doubleSided===!0&&(l.side=Ht);const g=a.alphaMode||oi.OPAQUE;if(g===oi.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,g===oi.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==xn&&(h.push(t.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new mt(1,1),a.normalTexture.scale!==void 0)){const v=a.normalTexture.scale;l.normalScale.set(v,v)}if(a.occlusionTexture!==void 0&&o!==xn&&(h.push(t.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==xn){const v=a.emissiveFactor;l.emissive=new ke().setRGB(v[0],v[1],v[2],It)}return a.emissiveTexture!==void 0&&o!==xn&&h.push(t.assignTexture(l,"emissiveMap",a.emissiveTexture,ln)),Promise.all(h).then(function(){const v=new o(l);return a.name&&(v.name=a.name),Ft(v,a),t.associations.set(v,{materials:n}),a.extensions&&Jt(r,v,a),v})}createUniqueName(n){const t=vs.sanitizeNodeName(n||"");if(this.nodeNamesUsed.has(t)){const i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function a(l){return i[Ie.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(c){return Zr(c,l,t)})}const o=[];for(let l=0,c=n.length;l<c;l++){const h=n[l],g=lp(h),v=r[g];if(v)o.push(v.promise);else{let m;h.extensions&&h.extensions[Ie.KHR_DRACO_MESH_COMPRESSION]?m=a(h):m=Zr(new zn,h,t),h.mode===Pt.TRIANGLE_STRIP?m=m.then(S=>zr(S,Ra)):h.mode===Pt.TRIANGLE_FAN&&(m=m.then(S=>zr(S,hi))),r[g]={primitive:h,promise:m},o.push(m)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,r=this.extensions,a=i.meshes[n],o=a.primitives,l=[];for(let c=0,h=o.length;c<h;c++){const g=o[c].material===void 0?ap(this.cache):this.getDependency("material",o[c].material);l.push(g)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(c){const h=c.slice(0,c.length-1),g=c[c.length-1],v=[];for(let S=0,T=g.length;S<T;S++){const w=g[S],p=o[S];let d;const R=h[S];if(p.mode===Pt.TRIANGLES||p.mode===Pt.TRIANGLE_STRIP||p.mode===Pt.TRIANGLE_FAN||p.mode===void 0){const N=a.isSkinnedMesh===!0,b=w.hasAttribute("skinIndex")&&w.hasAttribute("skinWeight");N&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=N&&b?new Ss(w,R):new gt(w,R),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(p.mode===Pt.LINES)d=new Es(w,R);else if(p.mode===Pt.LINE_STRIP)d=new Ms(w,R);else if(p.mode===Pt.LINE_LOOP)d=new xs(w,R);else if(p.mode===Pt.POINTS)d=new Ts(w,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&sp(d,a),d.name=t.createUniqueName(a.name||"mesh_"+n),Ft(d,a),p.extensions&&Jt(r,d,p),t.assignFinalMaterial(d),v.push(d)}for(let S=0,T=v.length;S<T;S++)t.associations.set(v[S],{meshes:n,primitives:S});if(v.length===1)return a.extensions&&Jt(r,v[0],a),v[0];const m=new ni;a.extensions&&Jt(r,m,a),t.associations.set(m,{meshes:n});for(let S=0,T=v.length;S<T;S++)m.add(v[S]);return m})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new In(Rs.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ia(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ft(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,l=[],c=[];for(let h=0,g=o.length;h<g;h++){const v=o[h];if(v){l.push(v);const m=new kt;a!==null&&m.fromArray(a.array,h*16),c.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new As(l,c)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],a=r.name?r.name:"animation_"+n,o=[],l=[],c=[],h=[],g=[];for(let v=0,m=r.channels.length;v<m;v++){const S=r.channels[v],T=r.samplers[S.sampler],w=S.target,p=w.node,d=r.parameters!==void 0?r.parameters[T.input]:T.input,R=r.parameters!==void 0?r.parameters[T.output]:T.output;w.node!==void 0&&(o.push(this.getDependency("node",p)),l.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",R)),h.push(T),g.push(w))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(g)]).then(function(v){const m=v[0],S=v[1],T=v[2],w=v[3],p=v[4],d=[];for(let N=0,b=m.length;N<b;N++){const L=m[N],M=S[N],s=T[N],E=w[N],H=p[N];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();const P=i._createAnimationTracks(L,M,s,E,H);if(P)for(let F=0;F<P.length;F++)d.push(P[F])}const R=new bs(a,void 0,d);return Ft(R,r),R})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let c=0,h=r.weights.length;c<h;c++)l.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],a=i._loadNodeShallow(n),o=[],l=r.children||[];for(let h=0,g=l.length;h<g;h++)o.push(i.getDependency("node",l[h]));const c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),c]).then(function(h){const g=h[0],v=h[1],m=h[2];m!==null&&g.traverse(function(S){S.isSkinnedMesh&&S.bind(m,fp)});for(let S=0,T=v.length;S<T;S++)g.add(v[S]);if(g.userData.pivot!==void 0&&v.length>0){const S=g.userData.pivot,T=v[0];g.pivot=new Ge().fromArray(S),g.position.x-=S[0],g.position.y-=S[1],g.position.z-=S[2],T.position.set(0,0,0),delete g.userData.pivot}return g})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const a=t.nodes[n],o=a.name?r.createUniqueName(a.name):"",l=[],c=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(n)});return c&&l.push(c),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(h){return r._getNodeRef(r.cameraCache,a.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(n)}).forEach(function(h){l.push(h)}),this.nodeCache[n]=Promise.all(l).then(function(h){let g;if(a.isBone===!0?g=new Cs:h.length>1?g=new ni:h.length===1?g=h[0]:g=new Si,g!==h[0])for(let v=0,m=h.length;v<m;v++)g.add(h[v]);if(a.name&&(g.userData.name=a.name,g.name=o),Ft(g,a),a.extensions&&Jt(i,g,a),a.matrix!==void 0){const v=new kt;v.fromArray(a.matrix),g.applyMatrix4(v)}else a.translation!==void 0&&g.position.fromArray(a.translation),a.rotation!==void 0&&g.quaternion.fromArray(a.rotation),a.scale!==void 0&&g.scale.fromArray(a.scale);if(!r.associations.has(g))r.associations.set(g,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const v=r.associations.get(g);r.associations.set(g,{...v})}return r.associations.get(g).nodes=n,g}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,a=new ni;i.name&&(a.name=r.createUniqueName(i.name)),Ft(a,i),i.extensions&&Jt(t,a,i);const o=i.nodes||[],l=[];for(let c=0,h=o.length;c<h;c++)l.push(r.getDependency("node",o[c]));return Promise.all(l).then(function(c){for(let g=0,v=c.length;g<v;g++){const m=c[g];m.parent!==null?a.add(Dd(m)):a.add(m)}const h=g=>{const v=new Map;for(const[m,S]of r.associations)(m instanceof ti||m instanceof pi)&&v.set(m,S);return g.traverse(m=>{const S=r.associations.get(m);S!=null&&v.set(m,S)}),v};return r.associations=h(a),a})}_createAnimationTracks(n,t,i,r,a){const o=[],l=n.name?n.name:n.uuid,c=[];function h(S){S.morphTargetInfluences&&c.push(S.name?S.name:S.uuid)}qt[a.path]===qt.weights?(h(n),n.isGroup&&n.children.forEach(h)):c.push(l);let g;switch(qt[a.path]){case qt.weights:g=Mr;break;case qt.rotation:g=xr;break;case qt.translation:case qt.scale:g=Er;break;default:i.itemSize===1?g=Mr:g=Er;break}const v=r.interpolation!==void 0?rp[r.interpolation]:Pa,m=this._getArrayFromAccessor(i);for(let S=0,T=c.length;S<T;S++){const w=new g(c[S]+"."+qt[a.path],t.array,m,v);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),o.push(w)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=gi(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof xr?ip:za;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function dp(e,n,t){const i=n.attributes,r=new ws;if(i.POSITION!==void 0){const l=t.json.accessors[i.POSITION],c=l.min,h=l.max;if(c!==void 0&&h!==void 0){if(r.set(new Ge(c[0],c[1],c[2]),new Ge(h[0],h[1],h[2])),l.normalized){const g=gi(sn[l.componentType]);r.min.multiplyScalar(g),r.max.multiplyScalar(g)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=n.targets;if(a!==void 0){const l=new Ge,c=new Ge;for(let h=0,g=a.length;h<g;h++){const v=a[h];if(v.POSITION!==void 0){const m=t.json.accessors[v.POSITION],S=m.min,T=m.max;if(S!==void 0&&T!==void 0){if(c.setX(Math.max(Math.abs(S[0]),Math.abs(T[0]))),c.setY(Math.max(Math.abs(S[1]),Math.abs(T[1]))),c.setZ(Math.max(Math.abs(S[2]),Math.abs(T[2]))),m.normalized){const w=gi(sn[m.componentType]);c.multiplyScalar(w)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}e.boundingBox=r;const o=new Ns;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function Zr(e,n,t){const i=n.attributes,r=[];function a(o,l){return t.getDependency("accessor",o).then(function(c){e.setAttribute(l,c)})}for(const o in i){const l=_i[o]||o.toLowerCase();l in e.attributes||r.push(a(i[o],l))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(l){e.setIndex(l)});r.push(o)}return $e.workingColorSpace!==It&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Ft(e,n),dp(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?op(e,n.targets,t):e})}class _p extends Ds{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const n=new Xn;n.deleteAttribute("uv");const t=new Vn({side:Tt}),i=new Vn,r=new ba(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const a=new gt(n,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const o=new Ca(n,i,6),l=new Si;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);const c=new gt(n,rn(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const h=new gt(n,rn(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const g=new gt(n,rn(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new gt(n,rn(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new gt(n,rn(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const S=new gt(n,rn(100));S.position.set(0,20,0),S.scale.set(1,.1,1),this.add(S)}dispose(){super.dispose();const n=new Set;this.traverse(t=>{t.isMesh&&(n.add(t.geometry),n.add(t.material))});for(const t of n)t.dispose()}}function rn(e){return new Is({color:0,emissive:16777215,emissiveIntensity:e})}export{mp as G,Wn as P,_p as R,De as S,hp as W};
