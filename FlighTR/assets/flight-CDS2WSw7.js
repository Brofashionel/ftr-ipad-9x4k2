const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/environment-qRYj6tNz.js","assets/main-DvZOm0EV.js","assets/index-HqfUc7L9.js","assets/main-DXMRIuYP.css"])))=>i.map(i=>d[i]);
var xf=Object.defineProperty;var yf=(n,e,t)=>e in n?xf(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var f=(n,e,t)=>yf(n,typeof e!="symbol"?e+"":e,t);import{t as p,l as Qd,i as eh,p as th,s as ih,g as $a,_ as Sf,a as wf}from"./index-HqfUc7L9.js";import{U as Wi,c as _f,N as $i,S as _i,C as dt,R as Mf,e as kt,w as _t,V as ti,l as fc,M as zt,F as nh,W as pc,a as ii,b as It,L as rn,H as vi,D as bi,B as oi,d as ra,f as Z,p as Ef,g as mc,h as Tf,i as Af,A as Ma,O as Rf,j as Cf,k as Pf,m as Lf,n as Df,o as kf,q as If,r as ah,s as Ff,t as Nf,u as Uf,v as Of,x as Bf,y as oo,Z as sh,z as rh,E as Ls,G as Ds,I as _s,J as $t,K as Oa,P as oh,Q as Li,T as Gf,X as Hf,Y as Oo,_ as zf,$ as Bo,a0 as Vf,a1 as qf,a2 as Wf,a3 as gt,a4 as $f,a5 as Xf,a6 as jf,a7 as ci,a8 as Vt,a9 as ni,aa as Qt,ab as et,ac as zn,ad as Kf,ae as cn,af as Ba,ag as oa,ah as Xa,ai as xn,aj as Vn,ak as Yf,al as Mn,am as ca,an as Jf,ao as Qa,ap as Dt,aq as Zf,ar as ln,as as Qf,at as pr,au as on,av as Zn,aw as ja,ax as ep,ay as ch,az as Ka,aA as la,aB as wn,aC as Di,aD as tp,aE as Jn,aF as lh,aG as dh,aH as hh,aI as ks,aJ as uh,aK as fh,aL as ip,aM as np,aN as ap,aO as sp,aP as rp,aQ as op,aR as cp,aS as lp,aT as gc,aU as dp,aV as Ms,aW as ph,aX as bc,aY as vc,aZ as Is,a_ as hp,a$ as Js,b0 as xc,b1 as up,b2 as co,b3 as ga,b4 as mh,b5 as Go,b6 as fp,b7 as gh,b8 as Ii,b9 as pp,ba as mp,bb as gp,bc as bp,bd as bh,be as vp,bf as xp,bg as yp,bh as mr,bi as gr,bj as br,bk as vr,bl as yc,bm as Sc,bn as wc,bo as _c,bp as Mc,bq as Ec,br as Tc,bs as Ac,bt as Rc,bu as lo,bv as Cc,bw as Pc,bx as Lc,by as Dc,bz as kc,bA as Ic,bB as Fc,bC as Nc,bD as Uc,bE as Oc,bF as Bc,bG as Gc,bH as Hc,bI as zc,bJ as Vc,bK as qc,bL as Wc,bM as $c,bN as Xc,bO as jc,bP as ho,bQ as Kc,bR as vh,bS as Yc,bT as xh,bU as Jc,bV as li,bW as Sp,bX as yh,bY as Sh,bZ as wh,b_ as Zs,b$ as _h,c0 as Mh,c1 as Eh,c2 as xr,c3 as yr,c4 as wp,c5 as _p,c6 as Mp,c7 as Ep,c8 as Tp,c9 as Ap,ca as Rp,cb as da,cc as Cp,cd as Pp,ce as Lp,cf as Dp,cg as uo,ch as Th,ci as kp,cj as za,ck as Ah,cl as Mi,cm as Ip,cn as Rh,co as Va,cp as Ch,cq as At,cr as Fs,cs as Ho,ct as Ph,cu as Fp,cv as Np,cw as Up,cx as Sr,cy as Lh,cz as ki,cA as Op,cB as Bp,cC as Gp,cD as Dh,cE as Hp,cF as zp,cG as Zt,cH as Xi,cI as Vp,cJ as qp,cK as Wp,cL as $p,cM as kh,cN as Xp,cO as Zc,cP as Qc,cQ as el,cR as jp,cS as Qs,cT as Kp,cU as zo,cV as Ih,cW as es,cX as ha,cY as Fh,cZ as Yp,c_ as wr,c$ as dn,d0 as Jp,d1 as Nh,d2 as Uh,d3 as Zp,d4 as Qp,d5 as Ye,d6 as Ze,d7 as ge,d8 as em,d9 as Ct,da as z,db as mi,dc as ts,dd as St,de as Jt,df as si,dg as _r,dh as tm,di as Mr,dj as im,dk as nm,dl as tl,dm as Er,dn as nn,dp as fo,dq as am,dr as il,ds as Oh,dt as sm,du as Ya,dv as Bh,dw as nl,dx as al,dy as sl,dz as rl,dA as rm,dB as om,dC as os,dD as lt,dE as po,dF as cm,dG as lm,dH as er,dI as mo,dJ as go,dK as Gh,dL as dm,dM as di,dN as hm,dO as um,dP as fm,dQ as Nn,dR as qa,dS as pm,dT as mm,dU as gm,dV as bm,dW as vm}from"./main-DvZOm0EV.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hh(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function xm(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,d),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,d);else{h.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<h.length;m++){const v=h[u],_=h[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,h[u]=_)}h.length=u+1;for(let m=0,v=h.length;m<v;m++){const _=h[m];n.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:a,remove:s,update:r}}var ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ug=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
}`,xg=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,X0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:ym,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:_m,alphatest_fragment:Mm,alphatest_pars_fragment:Em,aomap_fragment:Tm,aomap_pars_fragment:Am,batching_pars_vertex:Rm,batching_vertex:Cm,begin_vertex:Pm,beginnormal_vertex:Lm,bsdfs:Dm,iridescence_fragment:km,bumpmap_pars_fragment:Im,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Om,color_fragment:Bm,color_pars_fragment:Gm,color_pars_vertex:Hm,color_vertex:zm,common:Vm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:$m,displacementmap_vertex:Xm,emissivemap_fragment:jm,emissivemap_pars_fragment:Km,colorspace_fragment:Ym,colorspace_pars_fragment:Jm,envmap_fragment:Zm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:eg,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:ig,fog_vertex:ng,fog_pars_vertex:ag,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:og,lightmap_pars_fragment:cg,lights_lambert_fragment:lg,lights_lambert_pars_fragment:dg,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:bg,lights_physical_pars_fragment:vg,lights_fragment_begin:xg,lights_fragment_maps:yg,lights_fragment_end:Sg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:kg,morphcolor_vertex:Ig,morphnormal_vertex:Fg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:Og,normal_fragment_maps:Bg,normal_pars_fragment:Gg,normal_pars_vertex:Hg,normal_vertex:zg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Xg,opaque_fragment:jg,packing:Kg,premultiplied_alpha_fragment:Yg,project_vertex:Jg,dithering_fragment:Zg,dithering_pars_fragment:Qg,roughnessmap_fragment:e0,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:n0,shadowmap_vertex:a0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:o0,skinning_vertex:c0,skinnormal_vertex:l0,specularmap_fragment:d0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:b0,uv_vertex:v0,worldpos_vertex:x0,background_vert:y0,background_frag:S0,backgroundCube_vert:w0,backgroundCube_frag:_0,cube_vert:M0,cube_frag:E0,depth_vert:T0,depth_frag:A0,distance_vert:R0,distance_frag:C0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:k0,meshbasic_vert:I0,meshbasic_frag:F0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:G0,meshnormal_frag:H0,meshphong_vert:z0,meshphong_frag:V0,meshphysical_vert:q0,meshphysical_frag:W0,meshtoon_vert:$0,meshtoon_frag:X0,points_vert:j0,points_frag:K0,shadow_vert:Y0,shadow_frag:J0,sprite_vert:Z0,sprite_frag:Q0},Pe={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Z},probesMax:{value:new Z},probesResolution:{value:new Z}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Vi={basic:{uniforms:li([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:li([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:li([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:li([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:li([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:li([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:li([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:li([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:li([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:li([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:li([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:li([Pe.common,Pe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:li([Pe.lights,Pe.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Vi.physical={uniforms:li([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const cs={r:0,b:0,g:0},eb=new zt,zh=new gt;zh.set(-1,0,0,0,1,0,0,0,1);function tb(n,e,t,i,a,s){const r=new dt(0);let o=a===!0?0:1,c,l,d=null,h=0,u=null;function m(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){const x=E.backgroundBlurriness>0;T=e.get(T,x)}return T}function v(E){let T=!1;const x=m(E);x===null?g(r,o):x&&x.isColor&&(g(x,1),T=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,T){const x=m(T);x&&(x.isCubeTexture||x.mapping===Js)?(l===void 0&&(l=new et(new wn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:co(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eb.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zh),l.material.toneMapped=It.getTransfer(x.colorSpace)!==Dt,(d!==x||h!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new et(new ga(2,2),new ci({name:"BackgroundMaterial",uniforms:co(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ra,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=It.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function g(E,T){E.getRGB(cs,mh(n)),t.buffers.color.setClear(cs.r,cs.g,cs.b,T,s)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,T=1){r.set(E),o=T,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(r,o)},render:v,addToRenderList:_,dispose:b}}function ib(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function o(I,N,O,L,B){let q=!1;const $=h(I,L,O,N);s!==$&&(s=$,l(s.object)),q=m(I,L,O,B),q&&v(I,L,O,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(I,N,O,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function d(I){return n.deleteVertexArray(I)}function h(I,N,O,L){const B=L.wireframe===!0;let q=i[N.id];q===void 0&&(q={},i[N.id]=q);const $=I.isInstancedMesh===!0?I.id:0;let ne=q[$];ne===void 0&&(ne={},q[$]=ne);let k=ne[O.id];k===void 0&&(k={},ne[O.id]=k);let re=k[B];return re===void 0&&(re=u(c()),k[B]=re),re}function u(I){const N=[],O=[],L=[];for(let B=0;B<t;B++)N[B]=0,O[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:L,object:I,attributes:{},index:null}}function m(I,N,O,L){const B=s.attributes,q=N.attributes;let $=0;const ne=O.getAttributes();for(const k in ne)if(ne[k].location>=0){const ae=B[k];let me=q[k];if(me===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(me=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(me=I.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;$++}return s.attributesNum!==$||s.index!==L}function v(I,N,O,L){const B={},q=N.attributes;let $=0;const ne=O.getAttributes();for(const k in ne)if(ne[k].location>=0){let ae=q[k];ae===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));const me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),B[k]=me,$++}s.attributes=B,s.attributesNum=$,s.index=L}function _(){const I=s.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function g(I){b(I,0)}function b(I,N){const O=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;O[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),B[I]!==N&&(n.vertexAttribDivisor(I,N),B[I]=N)}function E(){const I=s.newAttributes,N=s.enabledAttributes;for(let O=0,L=N.length;O<L;O++)N[O]!==I[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function T(I,N,O,L,B,q,$){$===!0?n.vertexAttribIPointer(I,N,O,B,q):n.vertexAttribPointer(I,N,O,L,B,q)}function x(I,N,O,L){_();const B=L.attributes,q=O.getAttributes(),$=N.defaultAttributeValues;for(const ne in q){const k=q[ne];if(k.location>=0){let re=B[ne];if(re===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),re!==void 0){const ae=re.normalized,me=re.itemSize,le=e.get(re);if(le===void 0)continue;const ze=le.buffer,Xe=le.type,Re=le.bytesPerElement,Q=Xe===n.INT||Xe===n.UNSIGNED_INT||re.gpuType===bh;if(re.isInterleavedBufferAttribute){const Y=re.data,we=Y.stride,Ie=re.offset;if(Y.isInstancedInterleavedBuffer){for(let be=0;be<k.locationSize;be++)b(k.location+be,Y.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let be=0;be<k.locationSize;be++)g(k.location+be);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let be=0;be<k.locationSize;be++)T(k.location+be,me/k.locationSize,Xe,ae,we*Re,(Ie+me/k.locationSize*be)*Re,Q)}else{if(re.isInstancedBufferAttribute){for(let Y=0;Y<k.locationSize;Y++)b(k.location+Y,re.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Y=0;Y<k.locationSize;Y++)g(k.location+Y);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let Y=0;Y<k.locationSize;Y++)T(k.location+Y,me/k.locationSize,Xe,ae,me*Re,me/k.locationSize*Y*Re,Q)}}else if($!==void 0){const ae=$[ne];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(k.location,ae);break;case 3:n.vertexAttrib3fv(k.location,ae);break;case 4:n.vertexAttrib4fv(k.location,ae);break;default:n.vertexAttrib1fv(k.location,ae)}}}}E()}function y(){R();for(const I in i){const N=i[I];for(const O in N){const L=N[O];for(const B in L){const q=L[B];for(const $ in q)d(q[$].object),delete q[$];delete L[B]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;const N=i[I.id];for(const O in N){const L=N[O];for(const B in L){const q=L[B];for(const $ in q)d(q[$].object),delete q[$];delete L[B]}}delete i[I.id]}function A(I){for(const N in i){const O=i[N];for(const L in O){const B=O[L];if(B[I.id]===void 0)continue;const q=B[I.id];for(const $ in q)d(q[$].object),delete q[$];delete B[I.id]}}}function w(I){for(const N in i){const O=i[N],L=I.isInstancedMesh===!0?I.id:0,B=O[L];if(B!==void 0){for(const q in B){const $=B[q];for(const ne in $)d($[ne].object),delete $[ne];delete B[q]}delete O[L],Object.keys(O).length===0&&delete i[N]}}}function R(){P(),r=!0,s!==a&&(s=a,l(s.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function nb(n,e,t){let i;function a(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let m=0;m<d;m++)u+=l[m];t.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function ab(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(A){return!(A!==on&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const w=A===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Wi&&A!==xn&&!w&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(_t("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),b=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:b,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:x,maxSamples:y,samples:S}}function sb(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new $f,o=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const m=h.length!==0||u||i!==0||a;return a=u,i=h.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,m){const v=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,b=n.get(h);if(!a||v===null||v.length===0||s&&!g)s?d(null):l();else{const E=s?0:i,T=E*4;let x=b.clippingState||null;c.value=x,x=d(v,u,T,m);for(let y=0;y!==T;++y)x[y]=t[y];b.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,m,v){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,v!==!0||g===null){const b=m+_*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<b)&&(g=new Float32Array(b));for(let T=0,x=m;T!==_;++T,x+=4)r.copy(h[T]).applyMatrix4(E,o),r.normal.toArray(g,x),g[x+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const Qn=4,rb=6,ob=20,cb=256,Ea=new Qa,ol=new dt;let Tr=null,Ar=0,Rr=0,Cr=!1;const lb=new Z,Ln=new Z;class Ns{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:o=lb}=s;Tr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Tr,Ar,Rr),this._renderer.xr.enabled=Cr,e.scissorTest=!1,$n(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ka||e.mapping===la?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:vi,format:on,colorSpace:Ii,depthBuffer:!1},a=cl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=db(s)),this._blurMaterial=ub(s,e,t),this._ggxMaterial=hb(s,e,t)}return a}_compileMaterial(e){const t=new et(new ni,e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,i,a,s){const c=new ln(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(ol),h.toneMapping=$i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(a),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new et(new wn,new Di({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let b=!1;const E=e.background;E?E.isColor&&(g.color.copy(E),e.background=null,b=!0):(g.color.copy(ol),b=!0);for(let T=0;T<6;T++){const x=T%3;x===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[T],s.y,s.z)):x===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[T]));const y=this._cubeSize;$n(a,x*y,T>2?y:0,y,y),h.setRenderTarget(a),b&&h.render(_,c),h.render(e,c)}h.toneMapping=m,h.autoClear=u,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===Ka||e.mapping===la;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;$n(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(r,Ea)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const c=r.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-d*d),u=l*1.25,m=h*u,{_lodMax:v}=this,_=this._sizeLods[i],g=3*_*(i>v-Qn?i-v+Qn:0),b=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=m,c.mipInt.value=v-t,$n(s,g,b,3*_,2*_),a.setRenderTarget(s),a.render(o,Ea),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=v-i,$n(e,g,b,3*_,2*_),a.setRenderTarget(e),a.render(o,Ea)}_blur(e,t,i,a){const s=this._pingPongRenderTarget,r=Math.min(a,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,r),this._blurPass(s,e,i,i,r)}_blurPass(e,t,i,a,s){const r=this._renderer,o=this._blurMaterial,c=this._lodMeshes[a];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-i;const d=this._sizeLods[a],h=3*d*(a>this._lodMax-Qn?a-this._lodMax+Qn:0),u=4*(this._cubeSize-d);$n(t,h,u,3*d,2*d),r.setRenderTarget(t),r.render(c,Ea)}}function db(n){const e=[],t=[];let i=n;const a=n-Qn+1+rb;for(let s=0;s<a;s++){const r=Math.pow(2,i);e.push(r);const o=1/(r-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,u=6,m=3,v=new Float32Array(m*u*h),_=new Float32Array(m*u*h);for(let b=0;b<h;b++){const E=b%3*2/3-1,T=b>2?0:-1,x=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];v.set(x,m*u*b);for(let y=0;y<u;y++){const S=d[y*2]*2-1,A=d[y*2+1]*2-1;b===0?Ln.set(1,A,S):b===1?Ln.set(-S,1,-A):b===2?Ln.set(-S,A,1):b===3?Ln.set(-1,A,-S):b===4?Ln.set(-S,-1,A):Ln.set(S,A,-1),Ln.toArray(_,(b*u+y)*m)}}const g=new ni;g.setAttribute("position",new Qt(v,m)),g.setAttribute("outputDirection",new Qt(_,m)),t.push(new et(g,null)),i>Qn&&i--}return{lodMeshes:t,sizeLods:e}}function cl(n,e,t){const i=new ii(n,e,t);return i.texture.mapping=Js,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $n(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function hb(n,e,t){return new ci({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tr(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function ub(n,e,t){return new ci({name:"SphericalGaussianBlur",defines:{SAMPLES:ob,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:tr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function ll(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tr(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function dl(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function tr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Vh extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Go(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new wn(5,5,5),s=new ci({name:"CubemapFromEquirect",uniforms:co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:cn});s.uniforms.tEquirect.value=t;const r=new et(a,s),o=t.minFilter;return t.minFilter===rn&&(t.minFilter=$t),new fp(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}function fb(n){let e=new WeakMap,t=new WeakMap,i=null;function a(u,m=!1){return u==null?null:m?r(u):s(u)}function s(u){if(u&&u.isTexture){const m=u.mapping;if(m===xr||m===yr)if(e.has(u)){const v=e.get(u).texture;return o(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const _=new Vh(v.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const m=u.mapping,v=m===xr||m===yr,_=m===Ka||m===la;if(v||_){let g=t.get(u);const b=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==b)return i===null&&(i=new Ns(n)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const E=u.image;return v&&E&&E.height>0||_&&E&&c(E)?(i===null&&(i=new Ns(n)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,m){return m===xr?u.mapping=Ka:m===yr&&(u.mapping=la),u}function c(u){let m=0;const v=6;for(let _=0;_<v;_++)u[_]!==void 0&&m++;return m===v}function l(u){const m=u.target;m.removeEventListener("dispose",l);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function d(u){const m=u.target;m.removeEventListener("dispose",d);const v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:h}}function pb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&tp("WebGLRenderer: "+i+" extension not supported."),a}}}function mb(n,e,t,i){const a={},s=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",r),delete a[u.id];const m=s.get(u);m&&(e.remove(m),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return a[u.id]===!0||(u.addEventListener("dispose",r),a[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const m in u)e.update(u[m],n.ARRAY_BUFFER)}function l(h){const u=[],m=h.index,v=h.attributes.position;let _=0;if(v===void 0)return;if(m!==null){const E=m.array;_=m.version;for(let T=0,x=E.length;T<x;T+=3){const y=E[T+0],S=E[T+1],A=E[T+2];u.push(y,S,S,A,A,y)}}else{const E=v.array;_=v.version;for(let T=0,x=E.length/3-1;T<x;T+=3){const y=T+0,S=T+1,A=T+2;u.push(y,S,S,A,A,y)}}const g=new(v.count>=65535?wp:_p)(u,1);g.version=_;const b=s.get(h);b&&e.remove(b),s.set(h,g)}function d(h){const u=s.get(h);if(u){const m=h.index;m!==null&&u.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function gb(n,e,t){let i;function a(h){i=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function c(h,u){n.drawElements(i,u,s,h*r),t.update(u,i,1)}function l(h,u,m){m!==0&&(n.drawElementsInstanced(i,u,s,h*r,m),t.update(u,i,m))}function d(h,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,m);let _=0;for(let g=0;g<m;g++)_+=u[g];t.update(_,i,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function bb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:kt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function vb(n,e,t){const i=new WeakMap,a=new ti;function s(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let R=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let T=0;m===!0&&(T=1),v===!0&&(T=2),_===!0&&(T=3);let x=o.attributes.position.count*T,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const S=new Float32Array(x*y*4*h),A=new vh(S,x,y,h);A.type=xn,A.needsUpdate=!0;const w=T*4;for(let P=0;P<h;P++){const I=g[P],N=b[P],O=E[P],L=x*y*4*P;for(let B=0;B<I.count;B++){const q=B*w;m===!0&&(a.fromBufferAttribute(I,B),S[L+q+0]=a.x,S[L+q+1]=a.y,S[L+q+2]=a.z,S[L+q+3]=0),v===!0&&(a.fromBufferAttribute(N,B),S[L+q+4]=a.x,S[L+q+5]=a.y,S[L+q+6]=a.z,S[L+q+7]=0),_===!0&&(a.fromBufferAttribute(O,B),S[L+q+8]=a.x,S[L+q+9]=a.y,S[L+q+10]=a.z,S[L+q+11]=O.itemSize===4?a.w:1)}}u={count:h,texture:A,size:new Vt(x,y)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function xb(n,e,t,i,a){let s=new WeakMap;function r(l){const d=a.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==d&&(m.update(),s.set(m,d))}return u}function o(){s=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const yb={[Eh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[Zs]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function Sb(n,e,t,i,a,s){const r=new ii(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new ni;l.setAttribute("position",new ca([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ca([0,2,0,0,2,0],2));const d=new Jf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(l,d),u=new Qa(-1,1,1,-1,0,1);let m=null,v=null,_=!1,g,b=null,E=[],T=!1;this.setSize=function(x,y){r.setSize(x,y),o!==null&&o.setSize(x,y),c!==null&&c.setSize(x,y);for(let S=0;S<E.length;S++){const A=E[S];A.setSize&&A.setSize(x,y)}},this.setEffects=function(x){E=x,T=E.length>0&&E[0].isRenderPass===!0;const y=r.width,S=r.height;E.length>0&&o===null&&(o=new ii(y,S,{type:vi,depthBuffer:!1,stencilBuffer:!1}),c=new ii(y,S,{type:vi,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<E.length;A++){const w=E[A];w.setSize&&w.setSize(y,S)}},this.begin=function(x,y){if(_||x.toneMapping===$i&&E.length===0)return!1;if(b=y,y!==null){const S=y.width,A=y.height;(r.width!==S||r.height!==A)&&this.setSize(S,A)}return T===!1&&x.setRenderTarget(r),g=x.toneMapping,x.toneMapping=$i,!0},this.hasRenderPass=function(){return T},this.end=function(x,y){x.toneMapping=g,_=!0;let S=r,A=o;for(let w=0;w<E.length;w++){const R=E[w];R.enabled!==!1&&(R.render(x,A,S,y),R.needsSwap!==!1&&(S=A,A=A===o?c:o))}if(m!==x.outputColorSpace||v!==x.toneMapping){m=x.outputColorSpace,v=x.toneMapping,d.defines={},It.getTransfer(m)===Dt&&(d.defines.SRGB_TRANSFER="");const w=yb[v];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(b),x.render(h,u),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}const qh=new da,bo=new Xa(1,1),Wh=new vh,$h=new Rp,Xh=new Go,hl=[],ul=[],fl=new Float32Array(16),pl=new Float32Array(9),ml=new Float32Array(4);function ba(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=hl[a];if(s===void 0&&(s=new Float32Array(a),hl[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ir(n,e){let t=ul[e];t===void 0&&(t=new Int32Array(e),ul[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Tb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,i))return;ml.set(i),n.uniformMatrix2fv(this.addr,!1,ml),jt(t,i)}}function Ab(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,i))return;pl.set(i),n.uniformMatrix3fv(this.addr,!1,pl),jt(t,i)}}function Rb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,i))return;fl.set(i),n.uniformMatrix4fv(this.addr,!1,fl),jt(t,i)}}function Cb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function kb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Ub(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(bo.compareFunction=t.isReversedDepthBuffer()?Oo:Bo,s=bo):s=qh,t.setTexture2D(e||s,a)}function Ob(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||$h,a)}function Bb(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Xh,a)}function Gb(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Wh,a)}function Hb(n){switch(n){case 5126:return wb;case 35664:return _b;case 35665:return Mb;case 35666:return Eb;case 35674:return Tb;case 35675:return Ab;case 35676:return Rb;case 5124:case 35670:return Cb;case 35667:case 35671:return Pb;case 35668:case 35672:return Lb;case 35669:case 35673:return Db;case 5125:return kb;case 36294:return Ib;case 36295:return Fb;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Ob;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return Gb}}function zb(n,e){n.uniform1fv(this.addr,e)}function Vb(n,e){const t=ba(e,this.size,2);n.uniform2fv(this.addr,t)}function qb(n,e){const t=ba(e,this.size,3);n.uniform3fv(this.addr,t)}function Wb(n,e){const t=ba(e,this.size,4);n.uniform4fv(this.addr,t)}function $b(n,e){const t=ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xb(n,e){const t=ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jb(n,e){const t=ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kb(n,e){n.uniform1iv(this.addr,e)}function Yb(n,e){n.uniform2iv(this.addr,e)}function Jb(n,e){n.uniform3iv(this.addr,e)}function Zb(n,e){n.uniform4iv(this.addr,e)}function Qb(n,e){n.uniform1uiv(this.addr,e)}function ev(n,e){n.uniform2uiv(this.addr,e)}function tv(n,e){n.uniform3uiv(this.addr,e)}function iv(n,e){n.uniform4uiv(this.addr,e)}function nv(n,e,t){const i=this.cache,a=e.length,s=ir(t,a);Xt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=bo:r=qh;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function av(n,e,t){const i=this.cache,a=e.length,s=ir(t,a);Xt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||$h,s[r])}function sv(n,e,t){const i=this.cache,a=e.length,s=ir(t,a);Xt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||Xh,s[r])}function rv(n,e,t){const i=this.cache,a=e.length,s=ir(t,a);Xt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Wh,s[r])}function ov(n){switch(n){case 5126:return zb;case 35664:return Vb;case 35665:return qb;case 35666:return Wb;case 35674:return $b;case 35675:return Xb;case 35676:return jb;case 5124:case 35670:return Kb;case 35667:case 35671:return Yb;case 35668:case 35672:return Jb;case 35669:case 35673:return Zb;case 5125:return Qb;case 36294:return ev;case 36295:return tv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}class cv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hb(t.type)}}class lv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ov(t.type)}}class dv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const Pr=/(\w+)(\])?(\[|\.)?/g;function gl(n,e){n.seq.push(e),n.map[e.id]=e}function hv(n,e,t){const i=n.name,a=i.length;for(Pr.lastIndex=0;;){const s=Pr.exec(i),r=Pr.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){gl(t,l===void 0?new cv(o,n,e):new lv(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new dv(o),gl(t,h)),t=h}}}class Es{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);hv(o,c,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function bl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const uv=37297;let fv=0;function pv(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const vl=new gt;function mv(n){It._getMatrix(vl,It.workingColorSpace,n);const e=`mat3( ${vl.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case xh:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+pv(n.getShaderSource(e),o)}else return s}function gv(n,e){const t=mv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const bv={[Eh]:"Linear",[Mh]:"Reinhard",[_h]:"Cineon",[Zs]:"ACESFilmic",[wh]:"AgX",[Sh]:"Neutral",[yh]:"Custom"};function vv(n,e){const t=bv[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ls=new Z;function xv(){It.getLuminanceCoefficients(ls);const n=ls.x.toFixed(4),e=ls.y.toFixed(4),t=ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Sv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Ga(n){return n!==""}function yl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(n){return n.replace(_v,Ev)}const Mv=new Map;function Ev(n,e){let t=ct[e];if(t===void 0){const i=Mv.get(e);if(i!==void 0)t=ct[i],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return vo(t)}const Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(n){return n.replace(Tv,Av)}function Av(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function _l(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Rv={[zn]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function Cv(n){return Rv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Pv={[Ka]:"ENVMAP_TYPE_CUBE",[la]:"ENVMAP_TYPE_CUBE",[Js]:"ENVMAP_TYPE_CUBE_UV"};function Lv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Pv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Dv={[la]:"ENVMAP_MODE_REFRACTION"};function kv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Iv={[Ap]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function Fv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iv[n.combine]||"ENVMAP_BLENDING_NONE"}function Nv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Uv(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=Cv(t),l=Lv(t),d=kv(t),h=Fv(t),u=Nv(t),m=yv(t),v=Sv(s),_=a.createProgram();let g,b,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ga).join(`
`),g.length>0&&(g+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ga).join(`
`),b.length>0&&(b+=`
`)):(g=[_l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),b=[_l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?ct.tonemapping_pars_fragment:"",t.toneMapping!==$i?vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),r=vo(r),r=yl(r,t),r=Sl(r,t),o=vo(o),o=yl(o,t),o=Sl(o,t),r=wl(r),o=wl(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,b=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const T=E+g+r,x=E+b+o,y=bl(a,a.VERTEX_SHADER,T),S=bl(a,a.FRAGMENT_SHADER,x);a.attachShader(_,y),a.attachShader(_,S),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function A(I){if(n.debug.checkShaderErrors){const N=a.getProgramInfoLog(_)||"",O=a.getShaderInfoLog(y)||"",L=a.getShaderInfoLog(S)||"",B=N.trim(),q=O.trim(),$=L.trim();let ne=!0,k=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,_,y,S);else{const re=xl(a,y,"vertex"),ae=xl(a,S,"fragment");kt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+re+`
`+ae)}else B!==""?_t("WebGLProgram: Program Info Log:",B):(q===""||$==="")&&(k=!1);k&&(I.diagnostics={runnable:ne,programLog:B,vertexShader:{log:q,prefix:g},fragmentShader:{log:$,prefix:b}})}a.deleteShader(y),a.deleteShader(S),w=new Es(a,_),R=wv(a,_)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let R;this.getAttributes=function(){return R===void 0&&A(this),R};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(_,uv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=S,this}let Ov=0;class Bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Gv(e),t.set(e,i)),i}}class Gv{constructor(e){this.id=Ov++,this.code=e,this.usedTimes=0}}function Hv(n){return n===oa||n===lo||n===ho}function zv(n,e,t,i,a,s){const r=new Sp,o=new Bv,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function _(w,R,P,I,N,O){const L=I.fog,B=N.geometry,q=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?I.environment:null,$=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,ne=e.get(w.envMap||q,$),k=ne&&ne.mapping===Js?ne.image.height:null,re=m[w.type];w.precision!==null&&(u=i.getMaxPrecision(w.precision),u!==w.precision&&_t("WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));const ae=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,me=ae!==void 0?ae.length:0;let le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let ze,Xe,Re,Q;if(re){const ht=Vi[re];ze=ht.vertexShader,Xe=ht.fragmentShader}else{ze=w.vertexShader,Xe=w.fragmentShader;const ht=o.getVertexShaderStage(w),We=o.getFragmentShaderStage(w);o.update(w,ht,We),Re=ht.id,Q=We.id}const Y=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,be=N.isBatchedMesh===!0,Ve=!!w.map,tt=!!w.matcap,qe=!!ne,Ke=!!w.aoMap,nt=!!w.lightMap,$e=!!w.bumpMap&&w.wireframe===!1,Je=!!w.normalMap,Qe=!!w.displacementMap,fe=!!w.emissiveMap,ce=!!w.metalnessMap,ee=!!w.roughnessMap,F=w.anisotropy>0,Ae=w.clearcoat>0,ve=w.dispersion>0,D=w.retroreflectivity>0,M=w.iridescence>0,H=w.sheen>0,V=w.transmission>0,J=F&&!!w.anisotropyMap,se=Ae&&!!w.clearcoatMap,he=Ae&&!!w.clearcoatNormalMap,X=Ae&&!!w.clearcoatRoughnessMap,te=M&&!!w.iridescenceMap,ue=M&&!!w.iridescenceThicknessMap,De=H&&!!w.sheenColorMap,_e=H&&!!w.sheenRoughnessMap,xe=!!w.specularMap,He=!!w.specularColorMap,Ce=!!w.specularIntensityMap,je=V&&!!w.transmissionMap,U=V&&!!w.thicknessMap,ye=!!w.gradientMap,oe=!!w.alphaMap,Se=w.alphaTest>0,Me=!!w.alphaHash,de=!!w.extensions;let Fe=$i;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Fe=n.toneMapping);const Ue={shaderID:re,shaderType:w.type,shaderName:w.name,vertexShader:ze,fragmentShader:Xe,defines:w.defines,customVertexShaderID:Re,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:be,batchingColor:be&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Ve,matcap:tt,envMap:qe,envMapMode:qe&&ne.mapping,envMapCubeUVHeight:k,aoMap:Ke,lightMap:nt,bumpMap:$e,normalMap:Je,displacementMap:Qe,emissiveMap:fe,normalMapObjectSpace:Je&&w.normalMapType===up,normalMapTangentSpace:Je&&w.normalMapType===xc,packedNormalMap:Je&&w.normalMapType===xc&&Hv(w.normalMap.format),metalnessMap:ce,roughnessMap:ee,anisotropy:F,anisotropyMap:J,clearcoat:Ae,clearcoatMap:se,clearcoatNormalMap:he,clearcoatRoughnessMap:X,dispersion:ve,retroreflection:D,iridescence:M,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:H,sheenColorMap:De,sheenRoughnessMap:_e,specularMap:xe,specularColorMap:He,specularIntensityMap:Ce,transmission:V,transmissionMap:je,thicknessMap:U,gradientMap:ye,opaque:w.transparent===!1&&w.blending===Ms&&w.alphaToCoverage===!1,alphaMap:oe,alphaTest:Se,alphaHash:Me,combine:w.combine,mapUv:Ve&&v(w.map.channel),aoMapUv:Ke&&v(w.aoMap.channel),lightMapUv:nt&&v(w.lightMap.channel),bumpMapUv:$e&&v(w.bumpMap.channel),normalMapUv:Je&&v(w.normalMap.channel),displacementMapUv:Qe&&v(w.displacementMap.channel),emissiveMapUv:fe&&v(w.emissiveMap.channel),metalnessMapUv:ce&&v(w.metalnessMap.channel),roughnessMapUv:ee&&v(w.roughnessMap.channel),anisotropyMapUv:J&&v(w.anisotropyMap.channel),clearcoatMapUv:se&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(w.sheenRoughnessMap.channel),specularMapUv:xe&&v(w.specularMap.channel),specularColorMapUv:He&&v(w.specularColorMap.channel),specularIntensityMapUv:Ce&&v(w.specularIntensityMap.channel),transmissionMapUv:je&&v(w.transmissionMap.channel),thicknessMapUv:U&&v(w.thicknessMap.channel),alphaMapUv:oe&&v(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Je||F),vertexNormals:!!B.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ve||oe),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||B.attributes.normal===void 0&&Je===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:le,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ve&&w.map.isVideoTexture===!0&&It.getTransfer(w.map.colorSpace)===Dt,decodeVideoTextureEmissive:fe&&w.emissiveMap.isVideoTexture===!0&&It.getTransfer(w.emissiveMap.colorSpace)===Dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===bi,flipSided:w.side===oi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:de&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&w.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function g(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)R.push(P),R.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(b(R,w),E(R,w),R.push(n.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function b(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numSunLights),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numSunLightShadows),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function E(w,R){r.disableAll(),R.instancing&&r.enable(0),R.instancingColor&&r.enable(1),R.instancingMorph&&r.enable(2),R.matcap&&r.enable(3),R.envMap&&r.enable(4),R.normalMapObjectSpace&&r.enable(5),R.normalMapTangentSpace&&r.enable(6),R.clearcoat&&r.enable(7),R.iridescence&&r.enable(8),R.alphaTest&&r.enable(9),R.vertexColors&&r.enable(10),R.vertexAlphas&&r.enable(11),R.vertexUv1s&&r.enable(12),R.vertexUv2s&&r.enable(13),R.vertexUv3s&&r.enable(14),R.vertexTangents&&r.enable(15),R.anisotropy&&r.enable(16),R.alphaHash&&r.enable(17),R.batching&&r.enable(18),R.dispersion&&r.enable(19),R.retroreflection&&r.enable(24),R.batchingColor&&r.enable(20),R.gradientMap&&r.enable(21),R.packedNormalMap&&r.enable(22),R.vertexNormals&&r.enable(23),w.push(r.mask),r.disableAll(),R.fog&&r.enable(0),R.useFog&&r.enable(1),R.flatShading&&r.enable(2),R.logarithmicDepthBuffer&&r.enable(3),R.reversedDepthBuffer&&r.enable(4),R.skinning&&r.enable(5),R.morphTargets&&r.enable(6),R.morphNormals&&r.enable(7),R.morphColors&&r.enable(8),R.premultipliedAlpha&&r.enable(9),R.shadowMapEnabled&&r.enable(10),R.doubleSided&&r.enable(11),R.flipSided&&r.enable(12),R.useDepthPacking&&r.enable(13),R.dithering&&r.enable(14),R.transmission&&r.enable(15),R.sheen&&r.enable(16),R.opaque&&r.enable(17),R.pointsUvs&&r.enable(18),R.decodeVideoTexture&&r.enable(19),R.decodeVideoTextureEmissive&&r.enable(20),R.alphaToCoverage&&r.enable(21),R.numLightProbeGrids>0&&r.enable(22),R.hasPositionAttribute&&r.enable(23),w.push(r.mask)}function T(w){const R=m[w.type];let P;if(R){const I=Vi[R];P=hp.clone(I.uniforms)}else P=w.uniforms;return P}function x(w,R){let P=d.get(R);return P!==void 0?++P.usedTimes:(P=new Uv(n,R,w,a),l.push(P),d.set(R,P)),P}function y(w){if(--w.usedTimes===0){const R=l.indexOf(w);l[R]=l[l.length-1],l.pop(),d.delete(w.cacheKey),w.destroy()}}function S(w){o.remove(w)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:T,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:A}}function Vv(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,c){n.get(r)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function qv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ml(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function El(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,_,g,b){let E=n[e];return E===void 0?(E={id:u.id,object:u,geometry:m,material:v,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:b},n[e]=E):(E.id=u.id,E.object=u,E.geometry=m,E.material=v,E.materialVariant=r(u),E.groupOrder=_,E.renderOrder=u.renderOrder,E.z=g,E.group=b),e++,E}function c(u,m,v,_,g,b,E){E.reversedDepth===!0&&(g=-g);const T=o(u,m,v,_,g,b);v.transmission>0?i.push(T):v.transparent===!0?a.push(T):t.push(T)}function l(u,m,v,_,g,b){const E=o(u,m,v,_,g,b);v.transmission>0?i.unshift(E):v.transparent===!0?a.unshift(E):t.unshift(E)}function d(u,m){t.length>1&&t.sort(u||qv),i.length>1&&i.sort(m||Ml),a.length>1&&a.sort(m||Ml)}function h(){for(let u=e,m=n.length;u<m;u++){const v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:c,unshift:l,finish:h,sort:d}}function Wv(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new El,n.set(i,[r])):a>=s.length?(r=new El,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function $v(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new dt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function Xv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let jv=0;function Kv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yv(n){const e=new $v,t=Xv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Z);const a=new Z,s=new zt,r=new zt;function o(l){let d=0,h=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let m=0,v=0,_=0,g=0,b=0,E=0,T=0,x=0,y=0,S=0,A=0,w=0,R=0,P=0;l.sort(Kv);for(let N=0,O=l.length;N<O;N++){const L=l[N],B=L.color,q=L.intensity,$=L.distance;let ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===oa?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=B.r*q,h+=B.g*q,u+=B.b*q;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],q);P++}else if(L.isSunLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const re=L.shadow,ae=t.get(L);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[v]=ae,i.sunShadowMap[v]=ne;const me=re.getViewportCount();for(let le=0;le<me;le++)i.sunShadowMatrix[_+le]=re.getMatrix(le),i.sunShadowCascade[_+le]=re._cascadeData[le];_+=me,v++}i.sun[m]=k,m++}else if(L.isDirectionalLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const re=L.shadow,ae=t.get(L);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.directionalShadow[g]=ae,i.directionalShadowMap[g]=ne,i.directionalShadowMatrix[g]=L.shadow.matrix,y++}i.directional[g]=k,g++}else if(L.isSpotLight){const k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(B).multiplyScalar(q),k.distance=$,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[E]=k;const re=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,re.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[E]=re.matrix,L.castShadow){const ae=t.get(L);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.spotShadow[E]=ae,i.spotShadowMap[E]=ne,A++}E++}else if(L.isRectAreaLight){const k=e.get(L);k.color.copy(B).multiplyScalar(q),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=k,T++}else if(L.isPointLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const re=L.shadow,ae=t.get(L);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,ae.shadowCameraNear=re.camera.near,ae.shadowCameraFar=re.camera.far,i.pointShadow[b]=ae,i.pointShadowMap[b]=ne,i.pointShadowMatrix[b]=L.shadow.matrix,S++}i.point[b]=k,b++}else if(L.isHemisphereLight){const k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(q),k.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[x]=k,x++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const I=i.hash;(I.sunLength!==m||I.directionalLength!==g||I.pointLength!==b||I.spotLength!==E||I.rectAreaLength!==T||I.hemiLength!==x||I.numSunShadows!==v||I.numDirectionalShadows!==y||I.numPointShadows!==S||I.numSpotShadows!==A||I.numSpotMaps!==w||I.numLightProbes!==P)&&(i.sun.length=m,i.directional.length=g,i.spot.length=E,i.rectArea.length=T,i.point.length=b,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,I.sunLength=m,I.directionalLength=g,I.pointLength=b,I.spotLength=E,I.rectAreaLength=T,I.hemiLength=x,I.numSunShadows=v,I.numDirectionalShadows=y,I.numPointShadows=S,I.numSpotShadows=A,I.numSpotMaps=w,I.numLightProbes=P,i.version=jv++)}function c(l,d){let h=0,u=0,m=0,v=0,_=0,g=0;const b=d.matrixWorldInverse;for(let E=0,T=l.length;E<T;E++){const x=l[E];if(x.isSunLight){const y=i.sun[h];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(b),h++}else if(x.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(b),u++}else if(x.isSpotLight){const y=i.spot[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(b),y.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(b),v++}else if(x.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(b),r.identity(),s.copy(x.matrixWorld),s.premultiply(b),r.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),_++}else if(x.isPointLight){const y=i.point[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(b),m++}else if(x.isHemisphereLight){const y=i.hemi[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(b),g++}}}return{setup:o,setupView:c,state:i}}function Tl(n){const e=new Yv(n),t=[],i=[],a=[];function s(u){h.camera=u,t.length=0,i.length=0,a.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function c(u){a.push(u)}function l(){e.setup(t)}function d(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:d,pushLight:r,pushShadow:o,pushLightProbeGrid:c}}function Jv(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new Tl(n),e.set(a,[o])):s>=r.length?(o=new Tl(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,ex=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],tx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Al=new zt,Ta=new Z,Lr=new Z;function ix(n,e,t){let i=new nh;const a=new Vt,s=new Vt,r=new ti,o=new Xf,c=new jf,l={},d=t.maxTextureSize,h={[ra]:oi,[oi]:ra,[bi]:bi},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Zv,fragmentShader:Qv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new ni;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new et(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zn;let b=this.type;this.render=function(S,A,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Kf&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zn);const R=n.getRenderTarget(),P=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(cn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=b!==this.type;O&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=S.length;L<B;L++){const q=S[L],$=q.shadow;if($===void 0){_t("WebGLShadowMap:",q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);const ne=$.getFrameExtents();a.multiply(ne),s.copy($.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/ne.x),a.x=s.x*ne.x,$.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/ne.y),a.y=s.y*ne.y,$.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=k,$.map===null||O===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ba){if(q.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ii(a.x,a.y,{format:oa,type:vi,minFilter:$t,magFilter:$t,generateMipmaps:!1}),$.map.texture.name=q.name+".shadowMap",$.map.depthTexture=new Xa(a.x,a.y,xn),$.map.depthTexture.name=q.name+".shadowMapDepth",$.map.depthTexture.format=Vn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Li,$.map.depthTexture.magFilter=Li}else q.isPointLight?($.map=new Vh(a.x),$.map.depthTexture=new Yf(a.x,Mn)):($.map=new ii(a.x,a.y),$.map.depthTexture=new Xa(a.x,a.y,Mn)),$.map.depthTexture.name=q.name+".shadowMap",$.map.depthTexture.format=Vn,this.type===zn?($.map.depthTexture.compareFunction=k?Oo:Bo,$.map.depthTexture.minFilter=$t,$.map.depthTexture.magFilter=$t):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Li,$.map.depthTexture.magFilter=Li);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==a.x||$.map.height!==a.y)&&$.map.setSize(a.x,a.y);const re=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();q.isPointLight!==!0&&$.updateMatrices(q,w);for(let ae=0;ae<re;ae++){const me=$.getCamera(ae);if(q.isPointLight){const le=$.camera,ze=$.matrix,Xe=q.distance||le.far;Xe!==le.far&&(le.far=Xe,le.updateProjectionMatrix()),Ta.setFromMatrixPosition(q.matrixWorld),le.position.copy(Ta),Lr.copy(le.position),Lr.add(ex[ae]),le.up.copy(tx[ae]),le.lookAt(Lr),le.updateMatrixWorld(),ze.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Al.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Al,le.coordinateSystem,le.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,ae),n.clear();else{ae===0&&(n.setRenderTarget($.map),n.clear());const le=$.getViewport(ae);r.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),N.viewport(r)}i=$.getFrustum(ae),x(A,w,me,q,this.type)}$.isPointLightShadow!==!0&&this.type===Ba&&E($,w),$.needsUpdate=!1}b=this.type,g.needsUpdate=!1,n.setRenderTarget(R,P,I)};function E(S,A){const w=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new ii(a.x,a.y,{format:oa,type:vi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,w,u,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,w,m,_,null)}function T(S,A,w,R){let P=null;const I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)P=I;else if(P=w.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=P.uuid,O=A.uuid;let L=l[N];L===void 0&&(L={},l[N]=L);let B=L[O];B===void 0&&(B=P.clone(),L[O]=B,A.addEventListener("dispose",y)),P=B}if(P.visible=A.visible,P.wireframe=A.wireframe,R===Ba?P.side=A.shadowSide!==null?A.shadowSide:A.side:P.side=A.shadowSide!==null?A.shadowSide:h[A.side],P.alphaMap=A.alphaMap,P.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,P.map=A.map,P.clipShadows=A.clipShadows,P.clippingPlanes=A.clippingPlanes,P.clipIntersection=A.clipIntersection,P.displacementMap=A.displacementMap,P.displacementScale=A.displacementScale,P.displacementBias=A.displacementBias,P.wireframeLinewidth=A.wireframeLinewidth,P.linewidth=A.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const N=n.properties.get(P);N.light=w}return P}function x(S,A,w,R,P){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ba)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const O=e.update(S),L=S.material;if(Array.isArray(L)){const B=O.groups;for(let q=0,$=B.length;q<$;q++){const ne=B[q],k=L[ne.materialIndex];if(k&&k.visible){const re=T(S,k,R,P);S.onBeforeShadow(n,S,A,w,O,re,ne),n.renderBufferDirect(w,null,O,re,S,ne),S.onAfterShadow(n,S,A,w,O,re,ne)}}}else if(L.visible){const B=T(S,L,R,P);S.onBeforeShadow(n,S,A,w,O,B,null),n.renderBufferDirect(w,null,O,B,S,null),S.onAfterShadow(n,S,A,w,O,B,null)}}const N=S.children;for(let O=0,L=N.length;O<L;O++)x(N[O],A,w,R,P)}function y(S){S.target.removeEventListener("dispose",y);for(const w in l){const R=l[w],P=S.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function nx(n,e){function t(){let U=!1;const ye=new ti;let oe=null;const Se=new ti(0,0,0,0);return{setMask:function(Me){oe!==Me&&!U&&(n.colorMask(Me,Me,Me,Me),oe=Me)},setLocked:function(Me){U=Me},setClear:function(Me,de,Fe,Ue,ht){ht===!0&&(Me*=Ue,de*=Ue,Fe*=Ue),ye.set(Me,de,Fe,Ue),Se.equals(ye)===!1&&(n.clearColor(Me,de,Fe,Ue),Se.copy(ye))},reset:function(){U=!1,oe=null,Se.set(-1,0,0,0)}}}function i(){let U=!1,ye=!1,oe=null,Se=null,Me=null;return{setReversed:function(de){if(ye!==de){const Fe=e.get("EXT_clip_control");de?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ye=de;const Ue=Me;Me=null,this.setClear(Ue)}},getReversed:function(){return ye},setTest:function(de){de?Y(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(de){oe!==de&&!U&&(n.depthMask(de),oe=de)},setFunc:function(de){if(ye&&(de=Cp[de]),Se!==de){switch(de){case cp:n.depthFunc(n.NEVER);break;case op:n.depthFunc(n.ALWAYS);break;case rp:n.depthFunc(n.LESS);break;case mc:n.depthFunc(n.LEQUAL);break;case sp:n.depthFunc(n.EQUAL);break;case ap:n.depthFunc(n.GEQUAL);break;case np:n.depthFunc(n.GREATER);break;case ip:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=de}},setLocked:function(de){U=de},setClear:function(de){Me!==de&&(Me=de,ye&&(de=1-de),n.clearDepth(de))},reset:function(){U=!1,oe=null,Se=null,Me=null,ye=!1}}}function a(){let U=!1,ye=null,oe=null,Se=null,Me=null,de=null,Fe=null,Ue=null,ht=null;return{setTest:function(We){U||(We?Y(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(We){ye!==We&&!U&&(n.stencilMask(We),ye=We)},setFunc:function(We,Ht,xt){(oe!==We||Se!==Ht||Me!==xt)&&(n.stencilFunc(We,Ht,xt),oe=We,Se=Ht,Me=xt)},setOp:function(We,Ht,xt){(de!==We||Fe!==Ht||Ue!==xt)&&(n.stencilOp(We,Ht,xt),de=We,Fe=Ht,Ue=xt)},setLocked:function(We){U=We},setClear:function(We){ht!==We&&(n.clearStencil(We),ht=We)},reset:function(){U=!1,ye=null,oe=null,Se=null,Me=null,de=null,Fe=null,Ue=null,ht=null}}}const s=new t,r=new i,o=new a,c=new WeakMap,l=new WeakMap;let d={},h={},u={},m=new WeakMap,v=[],_=null,g=!1,b=null,E=null,T=null,x=null,y=null,S=null,A=null,w=new dt(0,0,0),R=0,P=!1,I=null,N=null,O=null,L=null,B=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ne=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=ne>=1):k.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=ne>=2);let re=null,ae={};const me=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),ze=new ti().fromArray(me),Xe=new ti().fromArray(le);function Re(U,ye,oe,Se){const Me=new Uint8Array(4),de=n.createTexture();n.bindTexture(U,de),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<oe;Fe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ye+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return de}const Q={};Q[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),r.setFunc(mc),$e(!1),Je(gc),Y(n.CULL_FACE),Ke(cn);function Y(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function we(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function Ie(U,ye){return u[U]!==ye?(n.bindFramebuffer(U,ye),u[U]=ye,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function be(U,ye){let oe=v,Se=!1;if(U){oe=m.get(ye),oe===void 0&&(oe=[],m.set(ye,oe));const Me=U.textures;if(oe.length!==Me.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Fe=Me.length;de<Fe;de++)oe[de]=n.COLOR_ATTACHMENT0+de;oe.length=Me.length,Se=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Se=!0);Se&&n.drawBuffers(oe)}function Ve(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const tt={[Ma]:n.FUNC_ADD,[Af]:n.FUNC_SUBTRACT,[Tf]:n.FUNC_REVERSE_SUBTRACT};tt[Pp]=n.MIN,tt[Lp]=n.MAX;const qe={[sh]:n.ZERO,[oo]:n.ONE,[Bf]:n.SRC_COLOR,[Of]:n.SRC_ALPHA,[Uf]:n.SRC_ALPHA_SATURATE,[Nf]:n.DST_COLOR,[Ff]:n.DST_ALPHA,[ah]:n.ONE_MINUS_SRC_COLOR,[If]:n.ONE_MINUS_SRC_ALPHA,[kf]:n.ONE_MINUS_DST_COLOR,[Df]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[Pf]:n.ONE_MINUS_CONSTANT_COLOR,[Cf]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(U,ye,oe,Se,Me,de,Fe,Ue,ht,We){if(U===cn){g===!0&&(we(n.BLEND),g=!1);return}if(g===!1&&(Y(n.BLEND),g=!0),U!==ph){if(U!==b||We!==P){if((E!==Ma||y!==Ma)&&(n.blendEquation(n.FUNC_ADD),E=Ma,y=Ma),We)switch(U){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:kt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",U);break}T=null,x=null,S=null,A=null,w.set(0,0,0),R=0,b=U,P=We}return}Me=Me||ye,de=de||oe,Fe=Fe||Se,(ye!==E||Me!==y)&&(n.blendEquationSeparate(tt[ye],tt[Me]),E=ye,y=Me),(oe!==T||Se!==x||de!==S||Fe!==A)&&(n.blendFuncSeparate(qe[oe],qe[Se],qe[de],qe[Fe]),T=oe,x=Se,S=de,A=Fe),(Ue.equals(w)===!1||ht!==R)&&(n.blendColor(Ue.r,Ue.g,Ue.b,ht),w.copy(Ue),R=ht),b=U,P=!1}function nt(U,ye){U.side===bi?we(n.CULL_FACE):Y(n.CULL_FACE);let oe=U.side===oi;ye&&(oe=!oe),$e(oe),U.blending===Ms&&U.transparent===!1?Ke(cn):Ke(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const Se=U.stencilWrite;o.setTest(Se),Se&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function Je(U){U!==lp?(Y(n.CULL_FACE),U!==N&&(U===gc?n.cullFace(n.BACK):U===dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),N=U}function Qe(U){U!==O&&($&&n.lineWidth(U),O=U)}function fe(U,ye,oe){U?(Y(n.POLYGON_OFFSET_FILL),(L!==ye||B!==oe)&&(L=ye,B=oe,r.getReversed()&&(ye=-ye),n.polygonOffset(ye,oe))):we(n.POLYGON_OFFSET_FILL)}function ce(U){U?Y(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function ee(U){U===void 0&&(U=n.TEXTURE0+q-1),re!==U&&(n.activeTexture(U),re=U)}function F(U,ye,oe){oe===void 0&&(re===null?oe=n.TEXTURE0+q-1:oe=re);let Se=ae[oe];Se===void 0&&(Se={type:void 0,texture:void 0},ae[oe]=Se),(Se.type!==U||Se.texture!==ye)&&(re!==oe&&(n.activeTexture(oe),re=oe),n.bindTexture(U,ye||Q[U]),Se.type=U,Se.texture=ye)}function Ae(){const U=ae[re];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function M(){try{n.texSubImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function H(){try{n.texSubImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function se(){try{n.texStorage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function he(){try{n.texStorage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function X(){try{n.texImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function te(){try{n.texImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function ue(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function De(U,ye){h[U]!==ye&&(n.pixelStorei(U,ye),h[U]=ye)}function _e(U){ze.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ze.copy(U))}function xe(U){Xe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Xe.copy(U))}function He(U,ye){let oe=l.get(ye);oe===void 0&&(oe=new WeakMap,l.set(ye,oe));let Se=oe.get(U);Se===void 0&&(Se=n.getUniformBlockIndex(ye,U.name),oe.set(U,Se))}function Ce(U,ye){const Se=l.get(ye).get(U);c.get(ye)!==Se&&(n.uniformBlockBinding(ye,Se,U.__bindingPointIndex),c.set(ye,Se))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},re=null,ae={},u={},m=new WeakMap,v=[],_=null,g=!1,b=null,E=null,T=null,x=null,y=null,S=null,A=null,w=new dt(0,0,0),R=0,P=!1,I=null,N=null,O=null,L=null,B=null,ze.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Y,disable:we,bindFramebuffer:Ie,drawBuffers:be,useProgram:Ve,setBlending:Ke,setMaterial:nt,setFlipSided:$e,setCullFace:Je,setLineWidth:Qe,setPolygonOffset:fe,setScissorTest:ce,activeTexture:ee,bindTexture:F,unbindTexture:Ae,compressedTexImage2D:ve,compressedTexImage3D:D,texImage2D:X,texImage3D:te,pixelStorei:De,getParameter:ue,updateUBOMapping:He,uniformBlockBinding:Ce,texStorage2D:se,texStorage3D:he,texSubImage2D:M,texSubImage3D:H,compressedTexSubImage2D:V,compressedTexSubImage3D:J,scissor:_e,viewport:xe,reset:je}}function ax(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,d=new WeakMap,h=new Set;let u;const m=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,M){return v?new OffscreenCanvas(D,M):Mp("canvas")}function g(D,M,H){let V=1;const J=ve(D);if((J.width>H||J.height>H)&&(V=H/Math.max(J.width,J.height)),V<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const se=Math.floor(V*J.width),he=Math.floor(V*J.height);u===void 0&&(u=_(se,he));const X=M?_(se,he):u;return X.width=se,X.height=he,X.getContext("2d").drawImage(D,0,0,se,he),_t("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+se+"x"+he+")."),X}else return"data"in D&&_t("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function b(D){return D.generateMipmaps}function E(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(D,M,H,V,J,se=!1){if(D!==null){if(n[D]!==void 0)return n[D];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let he;V&&(he=e.get("EXT_texture_norm16"),he||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=M;if(M===n.RED&&(H===n.FLOAT&&(X=n.R32F),H===n.HALF_FLOAT&&(X=n.R16F),H===n.UNSIGNED_BYTE&&(X=n.R8),H===n.UNSIGNED_SHORT&&he&&(X=he.R16_EXT),H===n.SHORT&&he&&(X=he.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(X=n.R8UI),H===n.UNSIGNED_SHORT&&(X=n.R16UI),H===n.UNSIGNED_INT&&(X=n.R32UI),H===n.BYTE&&(X=n.R8I),H===n.SHORT&&(X=n.R16I),H===n.INT&&(X=n.R32I)),M===n.RG&&(H===n.FLOAT&&(X=n.RG32F),H===n.HALF_FLOAT&&(X=n.RG16F),H===n.UNSIGNED_BYTE&&(X=n.RG8),H===n.UNSIGNED_SHORT&&he&&(X=he.RG16_EXT),H===n.SHORT&&he&&(X=he.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(X=n.RG8UI),H===n.UNSIGNED_SHORT&&(X=n.RG16UI),H===n.UNSIGNED_INT&&(X=n.RG32UI),H===n.BYTE&&(X=n.RG8I),H===n.SHORT&&(X=n.RG16I),H===n.INT&&(X=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(X=n.RGB8UI),H===n.UNSIGNED_SHORT&&(X=n.RGB16UI),H===n.UNSIGNED_INT&&(X=n.RGB32UI),H===n.BYTE&&(X=n.RGB8I),H===n.SHORT&&(X=n.RGB16I),H===n.INT&&(X=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),H===n.UNSIGNED_INT&&(X=n.RGBA32UI),H===n.BYTE&&(X=n.RGBA8I),H===n.SHORT&&(X=n.RGBA16I),H===n.INT&&(X=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&he&&(X=he.RGB16_EXT),H===n.SHORT&&he&&(X=he.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),M===n.RGBA){const te=se?xh:It.getTransfer(J);H===n.FLOAT&&(X=n.RGBA32F),H===n.HALF_FLOAT&&(X=n.RGBA16F),H===n.UNSIGNED_BYTE&&(X=te===Dt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&he&&(X=he.RGBA16_EXT),H===n.SHORT&&he&&(X=he.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(D,M){let H;return D?M===null||M===Mn||M===ja?H=n.DEPTH24_STENCIL8:M===xn?H=n.DEPTH32F_STENCIL8:M===ks&&(H=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Mn||M===ja?H=n.DEPTH_COMPONENT24:M===xn?H=n.DEPTH_COMPONENT32F:M===ks&&(H=n.DEPTH_COMPONENT16),H}function S(D,M){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Li&&D.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function A(D){const M=D.target;M.removeEventListener("dispose",A),R(M),M.isVideoTexture&&d.delete(M),M.isHTMLTexture&&h.delete(M)}function w(D){const M=D.target;M.removeEventListener("dispose",w),I(M)}function R(D){const M=i.get(D);if(M.__webglInit===void 0)return;const H=D.source,V=m.get(H);if(V){const J=V[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&P(D),Object.keys(V).length===0&&m.delete(H)}i.remove(D)}function P(D){const M=i.get(D);n.deleteTexture(M.__webglTexture);const H=D.source,V=m.get(H);delete V[M.__cacheKey],r.memory.textures--}function I(D){const M=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(M.__webglFramebuffer[V]))for(let J=0;J<M.__webglFramebuffer[V].length;J++)n.deleteFramebuffer(M.__webglFramebuffer[V][J]);else n.deleteFramebuffer(M.__webglFramebuffer[V]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[V])}else{if(Array.isArray(M.__webglFramebuffer))for(let V=0;V<M.__webglFramebuffer.length;V++)n.deleteFramebuffer(M.__webglFramebuffer[V]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let V=0;V<M.__webglColorRenderbuffer.length;V++)M.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[V]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=D.textures;for(let V=0,J=H.length;V<J;V++){const se=i.get(H[V]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),r.memory.textures--),i.remove(H[V])}i.remove(D)}let N=0;function O(){N=0}function L(){return N}function B(D){N=D}function q(){const D=N;return D>=a.maxTextures&&_t("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+a.maxTextures),N+=1,D}function $(D){const M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function ne(D,M){const H=i.get(D);if(D.isVideoTexture&&F(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){const V=D.image;if(V===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{we(H,D,M);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function k(D,M){const H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){we(H,D,M);return}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function re(D,M){const H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){we(H,D,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function ae(D,M){const H=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&H.__version!==D.version){Ie(H,D,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const me={[Ds]:n.REPEAT,[Ls]:n.CLAMP_TO_EDGE,[rh]:n.MIRRORED_REPEAT},le={[Li]:n.NEAREST,[oh]:n.NEAREST_MIPMAP_NEAREST,[Oa]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[_s]:n.LINEAR_MIPMAP_NEAREST,[rn]:n.LINEAR_MIPMAP_LINEAR},ze={[Wf]:n.NEVER,[qf]:n.ALWAYS,[Vf]:n.LESS,[Bo]:n.LEQUAL,[zf]:n.EQUAL,[Oo]:n.GEQUAL,[Hf]:n.GREATER,[Gf]:n.NOTEQUAL};function Xe(D,M){if(M.type===xn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$t||M.magFilter===_s||M.magFilter===Oa||M.magFilter===rn||M.minFilter===$t||M.minFilter===_s||M.minFilter===Oa||M.minFilter===rn)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,me[M.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,me[M.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,me[M.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,le[M.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Li||M.minFilter!==Oa&&M.minFilter!==rn||M.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Re(D,M){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",A));const V=M.source;let J=m.get(V);J===void 0&&(J={},m.set(V,J));const se=$(M);if(se!==D.__cacheKey){J[se]===void 0&&(J[se]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),J[se].usedTimes++;const he=J[D.__cacheKey];he!==void 0&&(J[D.__cacheKey].usedTimes--,he.usedTimes===0&&P(M)),D.__cacheKey=se,D.__webglTexture=J[se].texture}return H}function Q(D,M,H){return Math.floor(Math.floor(D/H)/M)}function Y(D,M,H,V){const se=D.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,V,M.data);else{se.sort((De,_e)=>De.start-_e.start);let he=0;for(let De=1;De<se.length;De++){const _e=se[he],xe=se[De],He=_e.start+_e.count,Ce=Q(xe.start,M.width,4),je=Q(_e.start,M.width,4);xe.start<=He+1&&Ce===je&&Q(xe.start+xe.count-1,M.width,4)===Ce?_e.count=Math.max(_e.count,xe.start+xe.count-_e.start):(++he,se[he]=xe)}se.length=he+1;const X=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let De=0,_e=se.length;De<_e;De++){const xe=se[De],He=Math.floor(xe.start/4),Ce=Math.ceil(xe.count/4),je=He%M.width,U=Math.floor(He/M.width),ye=Ce,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,je),t.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,je,U,ye,oe,H,V,M.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,X),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function we(D,M,H){let V=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(V=n.TEXTURE_3D);const J=Re(D,M),se=M.source;t.bindTexture(V,D.__webglTexture,n.TEXTURE0+H);const he=i.get(se);if(se.version!==he.__version||J===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const oe=It.getPrimaries(It.workingColorSpace),Se=M.colorSpace===Jn?null:It.getPrimaries(M.colorSpace),Me=M.colorSpace===Jn||oe===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let te=g(M.image,!1,a.maxTextureSize);te=Ae(M,te);const ue=s.convert(M.format,M.colorSpace),De=s.convert(M.type);let _e=x(M.internalFormat,ue,De,M.normalized,M.colorSpace,M.isVideoTexture);Xe(V,M);let xe;const He=M.mipmaps,Ce=M.isVideoTexture!==!0,je=he.__version===void 0||J===!0,U=se.dataReady,ye=S(M,te);if(M.isDepthTexture)_e=y(M.format===Zn,M.type),je&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,_e,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,_e,te.width,te.height,0,ue,De,null));else if(M.isDataTexture)if(He.length>0){Ce&&je&&t.texStorage2D(n.TEXTURE_2D,ye,_e,He[0].width,He[0].height);for(let oe=0,Se=He.length;oe<Se;oe++)xe=He[oe],Ce?U&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe.width,xe.height,ue,De,xe.data):t.texImage2D(n.TEXTURE_2D,oe,_e,xe.width,xe.height,0,ue,De,xe.data);M.generateMipmaps=!1}else Ce?(je&&t.texStorage2D(n.TEXTURE_2D,ye,_e,te.width,te.height),U&&Y(M,te,ue,De)):t.texImage2D(n.TEXTURE_2D,0,_e,te.width,te.height,0,ue,De,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ce&&je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,_e,He[0].width,He[0].height,te.depth);for(let oe=0,Se=He.length;oe<Se;oe++)if(xe=He[oe],M.format!==on)if(ue!==null)if(Ce){if(U)if(M.layerUpdates.size>0){const Me=Yc(xe.width,xe.height,M.format,M.type);for(const de of M.layerUpdates){const Fe=xe.data.subarray(de*Me/xe.data.BYTES_PER_ELEMENT,(de+1)*Me/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,de,xe.width,xe.height,1,ue,Fe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,te.depth,ue,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,_e,xe.width,xe.height,te.depth,0,xe.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,te.depth,ue,De,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,_e,xe.width,xe.height,te.depth,0,ue,De,xe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ce&&je&&t.texStorage2D(n.TEXTURE_2D,ye,_e,He[0].width,He[0].height);for(let oe=0,Se=He.length;oe<Se;oe++)xe=He[oe],M.format!==on?ue!==null?Ce?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,xe.width,xe.height,ue,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,_e,xe.width,xe.height,0,xe.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?U&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe.width,xe.height,ue,De,xe.data):t.texImage2D(n.TEXTURE_2D,oe,_e,xe.width,xe.height,0,ue,De,xe.data)}else if(M.isDataArrayTexture)if(Ce){if(je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,_e,te.width,te.height,te.depth),U)if(M.layerUpdates.size>0){const oe=Yc(te.width,te.height,M.format,M.type);for(const Se of M.layerUpdates){const Me=te.data.subarray(Se*oe/te.data.BYTES_PER_ELEMENT,(Se+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,te.width,te.height,1,ue,De,Me)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ue,De,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,te.width,te.height,te.depth,0,ue,De,te.data);else if(M.isData3DTexture)Ce?(je&&t.texStorage3D(n.TEXTURE_3D,ye,_e,te.width,te.height,te.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ue,De,te.data)):t.texImage3D(n.TEXTURE_3D,0,_e,te.width,te.height,te.depth,0,ue,De,te.data);else if(M.isFramebufferTexture){if(je)if(Ce)t.texStorage2D(n.TEXTURE_2D,ye,_e,te.width,te.height);else{let oe=te.width,Se=te.height;for(let Me=0;Me<ye;Me++)t.texImage2D(n.TEXTURE_2D,Me,_e,oe,Se,0,ue,De,null),oe>>=1,Se>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),te.parentNode!==oe){oe.appendChild(te),h.add(M),oe.onpaint=Se=>{const Me=Se.changedElements;for(const de of h)Me.includes(de.image)&&(de.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{const Me=n.RGBA,de=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,de,Fe,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ce&&je){const oe=ve(He[0]);t.texStorage2D(n.TEXTURE_2D,ye,_e,oe.width,oe.height)}for(let oe=0,Se=He.length;oe<Se;oe++)xe=He[oe],Ce?U&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,De,xe):t.texImage2D(n.TEXTURE_2D,oe,_e,ue,De,xe);M.generateMipmaps=!1}else if(Ce){if(je){const oe=ve(te);t.texStorage2D(n.TEXTURE_2D,ye,_e,oe.width,oe.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,De,te)}else t.texImage2D(n.TEXTURE_2D,0,_e,ue,De,te);b(M)&&E(V),he.__version=se.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Ie(D,M,H){if(M.image.length!==6)return;const V=Re(D,M),J=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+H);const se=i.get(J);if(J.version!==se.__version||V===!0){t.activeTexture(n.TEXTURE0+H);const he=It.getPrimaries(It.workingColorSpace),X=M.colorSpace===Jn?null:It.getPrimaries(M.colorSpace),te=M.colorSpace===Jn||he===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ue=M.isCompressedTexture||M.image[0].isCompressedTexture,De=M.image[0]&&M.image[0].isDataTexture,_e=[];for(let de=0;de<6;de++)!ue&&!De?_e[de]=g(M.image[de],!0,a.maxCubemapSize):_e[de]=De?M.image[de].image:M.image[de],_e[de]=Ae(M,_e[de]);const xe=_e[0],He=s.convert(M.format,M.colorSpace),Ce=s.convert(M.type),je=x(M.internalFormat,He,Ce,M.normalized,M.colorSpace),U=M.isVideoTexture!==!0,ye=se.__version===void 0||V===!0,oe=J.dataReady;let Se=S(M,xe);Xe(n.TEXTURE_CUBE_MAP,M);let Me;if(ue){U&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,je,xe.width,xe.height);for(let de=0;de<6;de++){Me=_e[de].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){const Ue=Me[Fe];M.format!==on?He!==null?U?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Ue.width,Ue.height,He,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,je,Ue.width,Ue.height,0,Ue.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Ue.width,Ue.height,He,Ce,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,je,Ue.width,Ue.height,0,He,Ce,Ue.data)}}}else{if(Me=M.mipmaps,U&&ye){Me.length>0&&Se++;const de=ve(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,je,de.width,de.height)}for(let de=0;de<6;de++)if(De){U?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,_e[de].width,_e[de].height,He,Ce,_e[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,je,_e[de].width,_e[de].height,0,He,Ce,_e[de].data);for(let Fe=0;Fe<Me.length;Fe++){const ht=Me[Fe].image[de].image;U?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,ht.width,ht.height,He,Ce,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,je,ht.width,ht.height,0,He,Ce,ht.data)}}else{U?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,He,Ce,_e[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,je,He,Ce,_e[de]);for(let Fe=0;Fe<Me.length;Fe++){const Ue=Me[Fe];U?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,He,Ce,Ue.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,je,He,Ce,Ue.image[de])}}}b(M)&&E(n.TEXTURE_CUBE_MAP),se.__version=J.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function be(D,M,H,V,J,se){const he=s.convert(H.format,H.colorSpace),X=s.convert(H.type),te=x(H.internalFormat,he,X,H.normalized,H.colorSpace),ue=i.get(M),De=i.get(H);if(De.__renderTarget=M,!ue.__hasExternalTextures){const _e=Math.max(1,M.width>>se),xe=Math.max(1,M.height>>se);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,se,te,_e,xe,M.depth,0,he,X,null):t.texImage2D(J,se,te,_e,xe,0,he,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),ee(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,J,De.__webglTexture,0,ce(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,J,De.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(D,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,D),M.depthBuffer){const V=M.depthTexture,J=V&&V.isDepthTexture?V.type:null,se=y(M.stencilBuffer,J),he=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ee(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(M),se,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(M),se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,D)}else{const V=M.textures;for(let J=0;J<V.length;J++){const se=V[J],he=s.convert(se.format,se.colorSpace),X=s.convert(se.type),te=x(se.internalFormat,he,X,se.normalized,se.colorSpace);ee(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(M),te,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(M),te,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,te,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(D,M,H){const V=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(M.depthTexture);if(J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V){if(J.__webglInit===void 0&&(J.__webglInit=!0,M.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,M.depthTexture);const ue=s.convert(M.depthTexture.format),De=s.convert(M.depthTexture.type);let _e;M.depthTexture.format===Vn?_e=n.DEPTH_COMPONENT24:M.depthTexture.format===Zn&&(_e=n.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,M.width,M.height,0,ue,De,null)}}else ne(M.depthTexture,0);const se=J.__webglTexture,he=ce(M),X=V?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,te=M.depthTexture.format===Zn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Vn)ee(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,X,se,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,te,X,se,0);else if(M.depthTexture.format===Zn)ee(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,X,se,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,te,X,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(D){const M=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){const V=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),V){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,V.removeEventListener("dispose",J)};V.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=V}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let V=0;V<6;V++)tt(M.__webglFramebuffer[V],D,V);else{const V=D.texture.mipmaps;V&&V.length>0?tt(M.__webglFramebuffer[0],D,0):tt(M.__webglFramebuffer,D,0)}else if(H){M.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[V]),M.__webglDepthbuffer[V]===void 0)M.__webglDepthbuffer[V]=n.createRenderbuffer(),Ve(M.__webglDepthbuffer[V],D,!1);else{const J=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,se)}}else{const V=D.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ve(M.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(D,M,H){const V=i.get(D);M!==void 0&&be(V.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&qe(D)}function nt(D){const M=D.texture,H=i.get(D),V=i.get(M);D.addEventListener("dispose",w);const J=D.textures,se=D.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=M.version,r.memory.textures++),se){H.__webglFramebuffer=[];for(let X=0;X<6;X++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[X]=[];for(let te=0;te<M.mipmaps.length;te++)H.__webglFramebuffer[X][te]=n.createFramebuffer()}else H.__webglFramebuffer[X]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let X=0;X<M.mipmaps.length;X++)H.__webglFramebuffer[X]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(he)for(let X=0,te=J.length;X<te;X++){const ue=i.get(J[X]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&ee(D)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let X=0;X<J.length;X++){const te=J[X];H.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[X]);const ue=s.convert(te.format,te.colorSpace),De=s.convert(te.type),_e=x(te.internalFormat,ue,De,te.normalized,te.colorSpace,D.isXRRenderTarget===!0),xe=ce(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,_e,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,H.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,M);for(let X=0;X<6;X++)if(M.mipmaps&&M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)be(H.__webglFramebuffer[X][te],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,te);else be(H.__webglFramebuffer[X],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);b(M)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let X=0,te=J.length;X<te;X++){const ue=J[X],De=i.get(ue);let _e=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,De.__webglTexture),Xe(_e,ue),be(H.__webglFramebuffer,D,ue,n.COLOR_ATTACHMENT0+X,_e,0),b(ue)&&E(_e)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,V.__webglTexture),Xe(X,M),M.mipmaps&&M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)be(H.__webglFramebuffer[te],D,M,n.COLOR_ATTACHMENT0,X,te);else be(H.__webglFramebuffer,D,M,n.COLOR_ATTACHMENT0,X,0);b(M)&&E(X),t.unbindTexture()}D.depthBuffer&&qe(D)}function $e(D){const M=D.textures;for(let H=0,V=M.length;H<V;H++){const J=M[H];if(b(J)){const se=T(D),he=i.get(J).__webglTexture;t.bindTexture(se,he),E(se),t.unbindTexture()}}}const Je=[],Qe=[];function fe(D){if(D.samples>0){if(ee(D)===!1){const M=D.textures,H=D.width,V=D.height;let J=n.COLOR_BUFFER_BIT;const se=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(D),X=M.length>1;if(X)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);const te=D.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const De=i.get(M[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,H,V,0,0,H,V,J,n.NEAREST),c===!0&&(Je.length=0,Qe.length=0,Je.push(n.COLOR_ATTACHMENT0+ue),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(Je.push(se),Qe.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Qe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const De=i.get(M[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){const M=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ce(D){return Math.min(a.maxSamples,D.samples)}function ee(D){const M=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function F(D){const M=r.render.frame;d.get(D)!==M&&(d.set(D,M),D.update())}function Ae(D,M){const H=D.colorSpace,V=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Ii&&H!==Jn&&(It.getTransfer(H)===Dt?(V!==on||J!==Wi)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",H)),M}function ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=O,this.getTextureUnits=L,this.setTextureUnits=B,this.setTexture2D=ne,this.setTexture2DArray=k,this.setTexture3D=re,this.setTextureCube=ae,this.rebindTextures=Ke,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ee,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function sx(n,e){function t(i,a=Jn){let s;const r=It.getTransfer(a);if(i===Wi)return n.UNSIGNED_BYTE;if(i===uh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gp)return n.BYTE;if(i===bp)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===bh)return n.INT;if(i===Mn)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===vp)return n.ALPHA;if(i===xp)return n.RGB;if(i===on)return n.RGBA;if(i===Vn)return n.DEPTH_COMPONENT;if(i===Zn)return n.DEPTH_STENCIL;if(i===yp)return n.RED;if(i===hh)return n.RED_INTEGER;if(i===oa)return n.RG;if(i===dh)return n.RG_INTEGER;if(i===lh)return n.RGBA_INTEGER;if(i===mr||i===gr||i===br||i===vr)if(r===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===mr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===mr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===Sc||i===wc||i===_c)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Ec||i===Tc||i===Ac||i===Rc||i===lo||i===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mc||i===Ec)return r===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Tc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ac)return s.COMPRESSED_R11_EAC;if(i===Rc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return s.COMPRESSED_RG11_EAC;if(i===Cc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pc||i===Lc||i===Dc||i===kc||i===Ic||i===Fc||i===Nc||i===Uc||i===Oc||i===Bc||i===Gc||i===Hc||i===zc||i===Vc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qc||i===Wc||i===$c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qc)return r===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===jc||i===ho||i===Kc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ja?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`;class cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ci({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends Zf{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,m=null,v=null;const _=typeof XRWebGLBinding<"u",g=new cx,b={},E=t.getContextAttributes();let T=null,x=null;const y=[],S=[],A=new Vt;let w=null,R=null;const P=new ln;P.viewport=new ti;const I=new ln;I.viewport=new ti;const N=[P,I],O=new Qf;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Y=y[Q];return Y===void 0&&(Y=new pr,y[Q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Q){let Y=y[Q];return Y===void 0&&(Y=new pr,y[Q]=Y),Y.getGripSpace()},this.getHand=function(Q){let Y=y[Q];return Y===void 0&&(Y=new pr,y[Q]=Y),Y.getHandSpace()};function q(Q){const Y=S.indexOf(Q.inputSource);if(Y===-1)return;const we=y[Y];we!==void 0&&(we.update(Q.inputSource,Q.frame,l||r),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",$),a.removeEventListener("inputsourceschange",ne);for(let Q=0;Q<y.length;Q++){const Y=S[Q];Y!==null&&(S[Q]=null,y[Q].disconnect(Y))}L=null,B=null,g.reset();for(const Q in b)delete b[Q];if(e.setRenderTarget(T),m=null,u=null,h=null,a=null,x=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),R!==null){const Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(Q){if(a=Q,a!==null){if(T=e.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",$),a.addEventListener("inputsourceschange",ne),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ie=null,be=null;E.depth&&(be=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=E.stencil?Zn:Vn,Ie=E.stencil?ja:Mn);const Ve={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Ve),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ii(u.textureWidth,u.textureHeight,{format:on,type:Wi,depthTexture:new Xa(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:this.sessionAntialias??E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const we={antialias:this.sessionAntialias??E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(a,t,we),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ii(m.framebufferWidth,m.framebufferHeight,{format:on,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),Re.setContext(a),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(Q){for(let Y=0;Y<Q.removed.length;Y++){const we=Q.removed[Y],Ie=S.indexOf(we);Ie>=0&&(S[Ie]=null,y[Ie].disconnect(we))}for(let Y=0;Y<Q.added.length;Y++){const we=Q.added[Y];let Ie=S.indexOf(we);if(Ie===-1){for(let Ve=0;Ve<y.length;Ve++)if(Ve>=S.length){S.push(we),Ie=Ve;break}else if(S[Ve]===null){S[Ve]=we,Ie=Ve;break}if(Ie===-1)break}const be=y[Ie];be&&be.connect(we)}}const k=new Z,re=new Z;function ae(Q,Y,we){k.setFromMatrixPosition(Y.matrixWorld),re.setFromMatrixPosition(we.matrixWorld);const Ie=k.distanceTo(re),be=Y.projectionMatrix.elements,Ve=we.projectionMatrix.elements,tt=be[14]/(be[10]-1),qe=be[14]/(be[10]+1),Ke=(be[9]+1)/be[5],nt=(be[9]-1)/be[5],$e=(be[8]-1)/be[0],Je=(Ve[8]+1)/Ve[0],Qe=tt*$e,fe=tt*Je,ce=Ie/(-$e+Je),ee=ce*-$e;if(Y.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ee),Q.translateZ(ce),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),be[10]===-1)Q.projectionMatrix.copy(Y.projectionMatrix),Q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const F=tt+ce,Ae=qe+ce,ve=Qe-ee,D=fe+(Ie-ee),M=Ke*qe/Ae*F,H=nt*qe/Ae*F;Q.projectionMatrix.makePerspective(ve,D,M,H,F,Ae),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function me(Q,Y){Y===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Y.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(a===null)return;let Y=Q.near,we=Q.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(we=g.depthFar)),O.near=I.near=P.near=Y,O.far=I.far=P.far=we,(L!==O.near||B!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,B=O.far),O.layers.mask=Q.layers.mask|6,P.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;const Ie=Q.parent,be=O.cameras;me(O,Ie);for(let Ve=0;Ve<be.length;Ve++)me(be[Ve],Ie);be.length===2?ae(O,P,I):O.projectionMatrix.copy(P.projectionMatrix),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),le(Q,O,Ie)};function le(Q,Y,we){we===null?Q.matrix.copy(Y.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Y.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Y.projectionMatrix),Q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ep*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Q){return b[Q]};let ze=null;function Xe(Q,Y){if(d=Y.getViewerPose(l||r),v=Y,d!==null){const we=d.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let Ie=!1;we.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let qe=0;qe<we.length;qe++){const Ke=we[qe];let nt=null;if(m!==null)nt=m.getViewport(Ke);else{const Je=h.getViewSubImage(u,Ke);nt=Je.viewport,qe===0&&(e.setRenderTargetTextures(x,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(x))}let $e=N[qe];$e===void 0&&($e=new ln,$e.layers.enable(qe),$e.viewport=new ti,N[qe]=$e),$e.matrix.fromArray(Ke.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ke.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(nt.x,nt.y,nt.width,nt.height),qe===0&&(O.matrix.copy($e.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push($e)}const be=a.enabledFeatures;if(be&&be.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const qe=h.getDepthInformation(we[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,a.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let qe=0;qe<we.length;qe++){const Ke=we[qe].camera;if(Ke){let nt=b[Ke];nt||(nt=new gh,b[Ke]=nt);const $e=h.getCameraImage(Ke);nt.sourceTexture=$e}}}}for(let we=0;we<y.length;we++){const Ie=S[we],be=y[we];Ie!==null&&be!==void 0&&be.update(Ie,Y,l||r)}ze&&ze(Q,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),v=null}const Re=new Hh;Re.setAnimationLoop(Xe),this.setAnimationLoop=function(Q){ze=Q},this.dispose=function(){}}}const dx=new zt,jh=new gt;jh.set(-1,0,0,0,1,0,0,0,1);function hx(n,e){function t(g,b){g.matrixAutoUpdate===!0&&g.updateMatrix(),b.value.copy(g.matrix)}function i(g,b){b.color.getRGB(g.fogColor.value,mh(n)),b.isFog?(g.fogNear.value=b.near,g.fogFar.value=b.far):b.isFogExp2&&(g.fogDensity.value=b.density)}function a(g,b,E,T,x){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?s(g,b):b.isMeshLambertMaterial?(s(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(s(g,b),h(g,b)):b.isMeshPhongMaterial?(s(g,b),d(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(s(g,b),u(g,b),b.isMeshPhysicalMaterial&&m(g,b,x)):b.isMeshMatcapMaterial?(s(g,b),v(g,b)):b.isMeshDepthMaterial?s(g,b):b.isMeshDistanceMaterial?(s(g,b),_(g,b)):b.isMeshNormalMaterial?s(g,b):b.isLineBasicMaterial?(r(g,b),b.isLineDashedMaterial&&o(g,b)):b.isPointsMaterial?c(g,b,E,T):b.isSpriteMaterial?l(g,b):b.isShadowMaterial?(g.color.value.copy(b.color),g.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function s(g,b){g.opacity.value=b.opacity,b.color&&g.diffuse.value.copy(b.color),b.emissive&&g.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.bumpMap&&(g.bumpMap.value=b.bumpMap,t(b.bumpMap,g.bumpMapTransform),g.bumpScale.value=b.bumpScale,b.side===oi&&(g.bumpScale.value*=-1)),b.normalMap&&(g.normalMap.value=b.normalMap,t(b.normalMap,g.normalMapTransform),g.normalScale.value.copy(b.normalScale),b.side===oi&&g.normalScale.value.negate()),b.displacementMap&&(g.displacementMap.value=b.displacementMap,t(b.displacementMap,g.displacementMapTransform),g.displacementScale.value=b.displacementScale,g.displacementBias.value=b.displacementBias),b.emissiveMap&&(g.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,g.emissiveMapTransform)),b.specularMap&&(g.specularMap.value=b.specularMap,t(b.specularMap,g.specularMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest);const E=e.get(b),T=E.envMap,x=E.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jh),g.reflectivity.value=b.reflectivity,g.ior.value=b.ior,g.refractionRatio.value=b.refractionRatio),b.lightMap&&(g.lightMap.value=b.lightMap,g.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,g.lightMapTransform)),b.aoMap&&(g.aoMap.value=b.aoMap,g.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,g.aoMapTransform))}function r(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform))}function o(g,b){g.dashSize.value=b.dashSize,g.totalSize.value=b.dashSize+b.gapSize,g.scale.value=b.scale}function c(g,b,E,T){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.size.value=b.size*E,g.scale.value=T*.5,b.map&&(g.map.value=b.map,t(b.map,g.uvTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function l(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.rotation.value=b.rotation,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function d(g,b){g.specular.value.copy(b.specular),g.shininess.value=Math.max(b.shininess,1e-4)}function h(g,b){b.gradientMap&&(g.gradientMap.value=b.gradientMap)}function u(g,b){g.metalness.value=b.metalness,b.metalnessMap&&(g.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,g.metalnessMapTransform)),g.roughness.value=b.roughness,b.roughnessMap&&(g.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,g.roughnessMapTransform)),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)}function m(g,b,E){g.ior.value=b.ior,b.sheen>0&&(g.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),g.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(g.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,g.sheenColorMapTransform)),b.sheenRoughnessMap&&(g.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,g.sheenRoughnessMapTransform))),b.clearcoat>0&&(g.clearcoat.value=b.clearcoat,g.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(g.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,g.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(g.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===oi&&g.clearcoatNormalScale.value.negate())),b.dispersion>0&&(g.dispersion.value=b.dispersion),b.retroreflectivity>0&&(g.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(g.iridescence.value=b.iridescence,g.iridescenceIOR.value=b.iridescenceIOR,g.iridescenceThicknessMinimum.value=b.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=b.iridescenceThicknessRange[1],b.iridescenceMap&&(g.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,g.iridescenceMapTransform)),b.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),b.transmission>0&&(g.transmission.value=b.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),b.transmissionMap&&(g.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,g.transmissionMapTransform)),g.thickness.value=b.thickness,b.thicknessMap&&(g.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=b.attenuationDistance,g.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(g.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(g.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=b.specularIntensity,g.specularColor.value.copy(b.specularColor),b.specularColorMap&&(g.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,g.specularColorMapTransform)),b.specularIntensityMap&&(g.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,b){b.matcap&&(g.matcap.value=b.matcap)}function _(g,b){const E=e.get(b).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ux(n,e,t,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const S=y.program;i.uniformBlockBinding(x,S)}function l(x,y){let S=a[x.id];S===void 0&&(g(x),S=d(x),a[x.id]=S,x.addEventListener("dispose",E));const A=y.program;i.updateUBOMapping(x,A);const w=e.render.frame;s[x.id]!==w&&(u(x),s[x.id]=w)}function d(x){const y=h();x.__bindingPointIndex=y;const S=n.createBuffer(),A=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,S),S}function h(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return kt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=a[x.id],S=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,R=S.length;w<R;w++){const P=S[w];if(Array.isArray(P))for(let I=0,N=P.length;I<N;I++)m(P[I],w,I,A);else m(P,w,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,y,S,A){if(_(x,y,S,A)===!0){const w=x.__offset,R=x.value;if(Array.isArray(R)){let P=0;for(let I=0;I<R.length;I++){const N=R[I],O=b(N);v(N,x.__data,P),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(R,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function v(x,y,S){typeof x=="number"||typeof x=="boolean"?y[0]=x:x.isMatrix3?(y[0]=x.elements[0],y[1]=x.elements[1],y[2]=x.elements[2],y[3]=0,y[4]=x.elements[3],y[5]=x.elements[4],y[6]=x.elements[5],y[7]=0,y[8]=x.elements[6],y[9]=x.elements[7],y[10]=x.elements[8],y[11]=0):ArrayBuffer.isView(x)?y.set(new x.constructor(x.buffer,x.byteOffset,y.length)):x.toArray(y,S)}function _(x,y,S,A){const w=x.value,R=y+"_"+S;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:ArrayBuffer.isView(w)?A[R]=w.slice():A[R]=w.clone(),!0;{const P=A[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[R]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(P.equals(w)===!1)return P.copy(w),!0}}return!1}function g(x){const y=x.uniforms;let S=0;const A=16;for(let R=0,P=y.length;R<P;R++){const I=Array.isArray(y[R])?y[R]:[y[R]];for(let N=0,O=I.length;N<O;N++){const L=I[N],B=Array.isArray(L.value)?L.value:[L.value];for(let q=0,$=B.length;q<$;q++){const ne=B[q],k=b(ne),re=S%A,ae=re%k.boundary,me=re+ae;S+=ae,me!==0&&A-me<k.storage&&(S+=A-me),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=k.storage}}}const w=S%A;return w>0&&(S+=A-w),x.__size=S,x.__cache={},this}function b(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",x),y}function E(x){const y=x.target;y.removeEventListener("dispose",E);const S=r.indexOf(y.__bindingPointIndex);r.splice(S,1),n.deleteBuffer(a[y.id]),delete a[y.id],delete s[y.id]}function T(){for(const x in a)n.deleteBuffer(a[x]);r=[],a={},s={}}return{bind:c,update:l,dispose:T}}const fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function px(){return Ui===null&&(Ui=new ch(fx,16,16,oa,vi),Ui.name="DFG_LUT",Ui.minFilter=$t,Ui.magFilter=$t,Ui.wrapS=Ls,Ui.wrapT=Ls,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class Kh{constructor(e={}){const{canvas:t=_f(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Wi}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;const _=m,g=new Set([lh,dh,hh]),b=new Set([Wi,Mn,ks,ja,uh,fh]),E=new Uint32Array(4),T=new Int32Array(4),x=new Z;let y=null,S=null;const A=[],w=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,N=null,O=null,L=null,B=null;this._outputColorSpace=_i;let q=0,$=0,ne=null,k=-1,re=null;const ae=new ti,me=new ti;let le=null;const ze=new dt(0);let Xe=0,Re=t.width,Q=t.height,Y=1,we=null,Ie=null;const be=new ti(0,0,Re,Q),Ve=new ti(0,0,Re,Q);let tt=!1;const qe=new nh;let Ke=!1,nt=!1;const $e=new zt,Je=new Z,Qe=new ti,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function ee(){return ne===null?Y:1}let F=i;function Ae(C,G){return t.getContext(C,G)}let ve,D,M,H,V,J,se,he,X,te,ue,De,_e,xe,He,Ce,je,U,ye,oe,Se,Me,de;try{const C={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mf}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ht,!1),F===null){const G="webgl2";if(F=Ae(G,C),F===null)throw Ae(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(C){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ht,!1),kt("WebGLRenderer: "+C.message),C}function Fe(){ve=new pb(F),ve.init(),Se=new sx(F,ve),D=new ab(F,ve,e,Se),M=new nx(F,ve),D.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),O=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),H=new bb(F),V=new Vv,J=new ax(F,ve,M,V,D,Se,H),se=new fb(P),he=new xm(F),Me=new ib(F,he),X=new mb(F,he,H,Me),te=new xb(F,X,he,Me,H),U=new vb(F,D,J),He=new sb(V),ue=new zv(P,se,ve,D,Me,He),De=new hx(P,V),_e=new Wv,xe=new Jv(ve),je=new tb(P,se,M,te,v,c),Ce=new ix(P,te,D),de=new ux(F,H,D,M),ye=new nb(F,ve,H),oe=new gb(F,ve,H),H.programs=ue.programs,P.capabilities=D,P.extensions=ve,P.properties=V,P.renderLists=_e,P.shadowMap=Ce,P.state=M,P.info=H}_!==Wi&&(R=new Sb(_,t.width,t.height,o,a,s));const Ue=new lx(P,F);this.xr=Ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(Re,Q,!1))},this.getSize=function(C){return C.set(Re,Q)},this.setSize=function(C,G,K=!0){if(Ue.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=C,Q=G,t.width=Math.floor(C*Y),t.height=Math.floor(G*Y),K===!0&&(t.style.width=C+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(Re*Y,Q*Y).floor()},this.setDrawingBufferSize=function(C,G,K){Re=C,Q=G,Y=K,t.width=Math.floor(C*K),t.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(_===Wi){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ae)},this.getViewport=function(C){return C.copy(be)},this.setViewport=function(C,G,K,j){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,G,K,j),M.viewport(ae.copy(be).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(Ve)},this.setScissor=function(C,G,K,j){C.isVector4?Ve.set(C.x,C.y,C.z,C.w):Ve.set(C,G,K,j),M.scissor(me.copy(Ve).multiplyScalar(Y).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(C){M.setScissorTest(tt=C)},this.setOpaqueSort=function(C){we=C},this.setTransparentSort=function(C){Ie=C},this.getClearColor=function(C){return C.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let j=0;if(C){let W=!1;if(ne!==null){const Te=ne.texture.format;W=g.has(Te)}if(W){const Te=ne.texture.type,Le=b.has(Te),Ee=je.getClearColor(),Ne=je.getClearAlpha(),Be=Ee.r,it=Ee.g,st=Ee.b;Le?(E[0]=Be,E[1]=it,E[2]=st,E[3]=Ne,F.clearBufferuiv(F.COLOR,0,E)):(T[0]=Be,T[1]=it,T[2]=st,T[3]=Ne,F.clearBufferiv(F.COLOR,0,T))}else j|=F.COLOR_BUFFER_BIT}G&&(j|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ht,!1),je.dispose(),_e.dispose(),xe.dispose(),V.dispose(),se.dispose(),te.dispose(),Me.dispose(),de.dispose(),ue.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",un),Ue.removeEventListener("sessionend",ie),Oe.stop()};function ht(C){C.preventDefault(),fc("WebGLRenderer: Context Lost."),I=!0}function We(){fc("WebGLRenderer: Context Restored."),I=!1;const C=H.autoReset,G=Ce.enabled,K=Ce.autoUpdate,j=Ce.needsUpdate,W=Ce.type;Fe(),H.autoReset=C,Ce.enabled=G,Ce.autoUpdate=K,Ce.needsUpdate=j,Ce.type=W}function Ht(C){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xt(C){const G=C.target;G.removeEventListener("dispose",xt),An(G)}function An(C){xi(C),V.remove(C)}function xi(C){const G=V.get(C).programs;G!==void 0&&(G.forEach(function(K){ue.releaseProgram(K)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,j,W,Te){G===null&&(G=fe);const Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ee=Cn(C,G,K,j,W);M.setMaterial(j,Le);let Ne=K.index,Be=1;if(j.wireframe===!0){if(Ne=X.getWireframeAttribute(K),Ne===void 0)return;Be=2}const it=K.drawRange,st=K.attributes.position;let Ge=it.start*Be,yt=(it.start+it.count)*Be;Te!==null&&(Ge=Math.max(Ge,Te.start*Be),yt=Math.min(yt,(Te.start+Te.count)*Be)),Ne!==null?(Ge=Math.max(Ge,0),yt=Math.min(yt,Ne.count)):st!=null&&(Ge=Math.max(Ge,0),yt=Math.min(yt,st.count));const Nt=yt-Ge;if(Nt<0||Nt===1/0)return;Me.setup(W,j,Ee,K,Ne);let at,bt=ye;if(Ne!==null&&(at=he.get(Ne),bt=oe,bt.setIndex(at)),W.isMesh)j.wireframe===!0?(M.setLineWidth(j.wireframeLinewidth*ee()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(W.isLine){let Rt=j.linewidth;Rt===void 0&&(Rt=1),M.setLineWidth(Rt*ee()),W.isLineSegments?bt.setMode(F.LINES):W.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else W.isPoints?bt.setMode(F.POINTS):W.isSprite&&bt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Rt=W._multiDrawStarts,ke=W._multiDrawCounts,Ot=W._multiDrawCount,rt=Ne?he.get(Ne).bytesPerElement:1,ei=V.get(j).currentProgram.getUniforms();for(let Kt=0;Kt<Ot;Kt++)ei.setValue(F,"_gl_DrawID",Kt),bt.render(Rt[Kt]/rt,ke[Kt])}else if(W.isInstancedMesh)bt.renderInstances(Ge,Nt,W.count);else if(K.isInstancedBufferGeometry){const Rt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,Rt);bt.renderInstances(Ge,Nt,ke)}else bt.render(Ge,Nt)};function hn(C,G,K,j){N!==null&&C.isNodeMaterial&&N.setObject(j,C),Ke===!0&&He.setState(C,K,!1),C.transparent===!0&&C.side===bi&&C.forceSinglePass===!1?(C.side=oi,C.needsUpdate=!0,Pt(C,G,j),C.side=ra,C.needsUpdate=!0,Pt(C,G,j),C.side=bi):Pt(C,G,j)}this.compile=function(C,G,K=null){K===null&&(K=C),N!==null&&N.renderStart(C,G,K),S=xe.get(K),S.init(G),w.push(S),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),C!==K&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),nt=this.localClippingEnabled,Ke=He.init(this.clippingPlanes,nt),Ke===!0&&He.setGlobalState(this.clippingPlanes,G),N!==null&&Ce.render(S.state.shadowsArray,K,G);const j=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Te=W.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){const Ee=Te[Le];hn(Ee,K,G,W),j.add(Ee)}else hn(Te,K,G,W),j.add(Te)}),S=w.pop(),N!==null&&N.renderEnd(),j},this.compileAsync=function(C,G,K=null){const j=this.compile(C,G,K);return new Promise(W=>{function Te(){if(j.forEach(function(Le){const Ne=V.get(Le).currentProgram;(Ne===void 0||Ne.isReady())&&j.delete(Le)}),j.size===0){W(C);return}setTimeout(Te,10)}ve.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Mt=null;function Rn(C){Mt&&Mt(C)}function un(){Oe.stop()}function ie(){Oe.start()}const Oe=new Hh;Oe.setAnimationLoop(Rn),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(C){Mt=C,Ue.setAnimationLoop(C),C===null?Oe.stop():Oe.start()},Ue.addEventListener("sessionstart",un),Ue.addEventListener("sessionend",ie),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(C,G);const K=Ue.enabled===!0&&Ue.isPresenting===!0,j=R!==null&&(ne===null||K)&&R.begin(P,ne);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(G),G=Ue.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,G,ne),S=xe.get(C,w.length),S.init(G),S.state.textureUnits=J.getTextureUnits(),w.push(S),$e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),qe.setFromProjectionMatrix($e,pc,G.reversedDepth),nt=this.localClippingEnabled,Ke=He.init(this.clippingPlanes,nt),y=_e.get(C,A.length),y.init(),A.push(y),Ue.enabled===!0&&Ue.isPresenting===!0){const Le=P.xr.getDepthSensingMesh();Le!==null&&ut(Le,G,-1/0,P.sortObjects)}ut(C,G,0,P.sortObjects),y.finish(),N!==null&&N.updateLights(S.state.lightsArray),P.sortObjects===!0&&y.sort(we,Ie),ce=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,ce&&je.addToRenderList(y,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ke===!0&&He.beginShadows();const W=S.state.shadowsArray;if(Ce.render(W,C,G),Ke===!0&&He.endShadows(),(j&&R.hasRenderPass())===!1){const Le=y.opaque,Ee=y.transmissive;if(S.setupLights(),G.isArrayCamera){const Ne=G.cameras;if(Ee.length>0)for(let Be=0,it=Ne.length;Be<it;Be++){const st=Ne[Be];hi(Le,Ee,C,st)}ce&&je.render(C);for(let Be=0,it=Ne.length;Be<it;Be++){const st=Ne[Be];ft(y,C,st,st.viewport)}}else Ee.length>0&&hi(Le,Ee,C,G),ce&&je.render(C),ft(y,C,G)}ne!==null&&$===0&&(J.updateMultisampleRenderTarget(ne),J.updateRenderTargetMipmap(ne)),j&&R.end(P),C.isScene===!0&&C.onAfterRender(P,C,G),Me.resetDefaultState(),k=-1,re=null,w.pop(),w.length>0?(S=w[w.length-1],J.setTextureUnits(S.state.textureUnits),Ke===!0&&He.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?y=A[A.length-1]:y=null,N!==null&&N.renderEnd()};function ut(C,G,K,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLightProbeGrid)S.pushLightProbeGrid(C);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(qe)){j&&Qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4($e);const Le=te.update(C),Ee=C.material;Ee.visible&&y.push(C,Le,Ee,K,Qe.z,null,G)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(qe))){const Le=te.update(C),Ee=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qe.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Qe.copy(Le.boundingSphere.center)),Qe.applyMatrix4(C.matrixWorld).applyMatrix4($e)),Array.isArray(Ee)){const Ne=Le.groups;for(let Be=0,it=Ne.length;Be<it;Be++){const st=Ne[Be],Ge=Ee[st.materialIndex];Ge&&Ge.visible&&y.push(C,Le,Ge,K,Qe.z,st,G)}}else Ee.visible&&y.push(C,Le,Ee,K,Qe.z,null,G)}}const Te=C.children;for(let Le=0,Ee=Te.length;Le<Ee;Le++)ut(Te[Le],G,K,j)}function ft(C,G,K,j){const{opaque:W,transmissive:Te,transparent:Le}=C;S.setupLightsView(K),Ke===!0&&He.setGlobalState(P.clippingPlanes,K),j&&M.viewport(ae.copy(j)),W.length>0&&yi(W,G,K),Te.length>0&&yi(Te,G,K),Le.length>0&&yi(Le,G,K),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function hi(C,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){const Ge=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new ii(1,1,{generateMipmaps:!0,type:Ge?vi:Wi,minFilter:rn,samples:Math.max(4,D.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}const Te=S.state.transmissionRenderTarget[j.id],Le=j.viewport||ae;Te.setSize(Le.z*P.transmissionResolutionScale,Le.w*P.transmissionResolutionScale);const Ee=P.getRenderTarget(),Ne=P.getActiveCubeFace(),Be=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor(ze),Xe=P.getClearAlpha(),Xe<1&&P.setClearColor(16777215,.5),P.clear(),ce&&je.render(K);const it=P.toneMapping;P.toneMapping=$i;const st=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),Ke===!0&&He.setGlobalState(P.clippingPlanes,j),yi(C,K,j),J.updateMultisampleRenderTarget(Te),J.updateRenderTargetMipmap(Te),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let yt=0,Nt=G.length;yt<Nt;yt++){const at=G[yt],{object:bt,geometry:Rt,material:ke,group:Ot}=at;if(ke.side===bi&&bt.layers.test(j.layers)){const rt=ke.side;ke.side=oi,ke.needsUpdate=!0,va(bt,K,j,Rt,ke,Ot),ke.side=rt,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(J.updateMultisampleRenderTarget(Te),J.updateRenderTargetMipmap(Te))}P.setRenderTarget(Ee,Ne,Be),P.setClearColor(ze,Xe),st!==void 0&&(j.viewport=st),P.toneMapping=it}function yi(C,G,K){const j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Te=C.length;W<Te;W++){const Le=C[W],{object:Ee,geometry:Ne,group:Be}=Le;let it=Le.material;it.allowOverride===!0&&j!==null&&(it=j),Ee.layers.test(K.layers)&&va(Ee,G,K,Ne,it,Be)}}function va(C,G,K,j,W,Te){N!==null&&W.isNodeMaterial&&N.setObject(C,W),C.onBeforeRender(P,G,K,j,W,Te),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(P,G,K,j,C,Te),W.transparent===!0&&W.side===bi&&W.forceSinglePass===!1?(W.side=oi,W.needsUpdate=!0,P.renderBufferDirect(K,G,j,W,C,Te),W.side=ra,W.needsUpdate=!0,P.renderBufferDirect(K,G,j,W,C,Te),W.side=bi):P.renderBufferDirect(K,G,j,W,C,Te),C.onAfterRender(P,G,K,j,W,Te)}function Pt(C,G,K){G.isScene!==!0&&(G=fe);const j=V.get(C),W=S.state.lights,Te=S.state.shadowsArray,Le=W.state.version,Ee=ue.getParameters(C,W.state,Te,G,K,S.state.lightProbeGridArray),Ne=ue.getProgramCacheKey(Ee);let Be=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;const it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=se.get(C.envMap||j.environment,it),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",xt),Be=new Map,j.programs=Be);let st=Be.get(Ne);if(st!==void 0){if(j.currentProgram===st&&j.lightsStateVersion===Le)return Fi(C,Ee),st}else Ee.uniforms=ue.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,K,Ee),C.onBeforeCompile(Ee,P),st=ue.acquireProgram(Ee,Ne),Be.set(Ne,st),j.uniforms=Ee.uniforms;const Ge=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=He.uniform),Fi(C,Ee),j.needsLights=ui(C),j.lightsStateVersion=Le,j.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.sunLights.value=W.state.sun,Ge.sunLightShadows.value=W.state.sunShadow,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.sunShadowMatrix.value=W.state.sunShadowMatrix,Ge.sunShadowCascade.value=W.state.sunShadowCascade,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),j.lightProbeGrid=S.state.lightProbeGridArray.length>0,j.currentProgram=st,j.uniformsList=null,st}function Ut(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Es.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Fi(C,G){const K=V.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function fn(C,G){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;x.setFromMatrixPosition(G.matrixWorld);for(let K=0,j=C.length;K<j;K++){const W=C[K];if(W.texture!==null&&W.boundingBox.containsPoint(x))return W}return null}function Cn(C,G,K,j,W){G.isScene!==!0&&(G=fe),J.resetTextureUnits();const Te=G.fog,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,Ee=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:It.workingColorSpace,Ne=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Be=se.get(j.envMap||Le,Ne),it=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,st=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!K.morphAttributes.position,yt=!!K.morphAttributes.normal,Nt=!!K.morphAttributes.color;let at=$i;j.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(at=P.toneMapping);const bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Rt=bt!==void 0?bt.length:0,ke=V.get(j),Ot=S.state.lights;if(Ke===!0&&(nt===!0||C!==re)){const wt=C===re&&j.id===k;He.setState(j,C,wt)}let rt=!1;j.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ot.state.version||ke.outputColorSpace!==Ee||W.isBatchedMesh&&ke.batching===!1||!W.isBatchedMesh&&ke.batching===!0||W.isBatchedMesh&&ke.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&ke.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&ke.instancing===!1||!W.isInstancedMesh&&ke.instancing===!0||W.isSkinnedMesh&&ke.skinning===!1||!W.isSkinnedMesh&&ke.skinning===!0||W.isInstancedMesh&&ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ke.instancingMorph===!1&&W.morphTexture!==null||ke.envMap!==Be||j.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==He.numPlanes||ke.numIntersection!==He.numIntersection)||ke.vertexAlphas!==it||ke.vertexTangents!==st||ke.morphTargets!==Ge||ke.morphNormals!==yt||ke.morphColors!==Nt||ke.toneMapping!==at||ke.morphTargetsCount!==Rt||!!ke.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,ke.__version=j.version);let ei=ke.currentProgram;rt===!0&&(ei=Pt(j,G,W),N&&j.isNodeMaterial&&N.onUpdateProgram(j,ei,ke));let Kt=!1,fi=!1,Ei=!1;const mt=ei.getUniforms(),Lt=ke.uniforms;if(M.useProgram(ei.program)&&(Kt=!0,fi=!0,Ei=!0),j.id!==k&&(k=j.id,fi=!0),ke.needsLights){const wt=fn(S.state.lightProbeGridArray,W);ke.lightProbeGrid!==wt&&(ke.lightProbeGrid=wt,fi=!0)}if(Kt||re!==C){M.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),mt.setValue(F,"projectionMatrix",C.projectionMatrix),mt.setValue(F,"viewMatrix",C.matrixWorldInverse);const Ai=mt.map.cameraPosition;Ai!==void 0&&Ai.setValue(F,Je.setFromMatrixPosition(C.matrixWorld)),D.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&mt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),re!==C&&(re=C,fi=!0,Ei=!0)}if(ke.needsLights&&(Ot.state.sunShadowMap.length>0&&mt.setValue(F,"sunShadowMap",Ot.state.sunShadowMap,J),Ot.state.directionalShadowMap.length>0&&mt.setValue(F,"directionalShadowMap",Ot.state.directionalShadowMap,J),Ot.state.spotShadowMap.length>0&&mt.setValue(F,"spotShadowMap",Ot.state.spotShadowMap,J),Ot.state.pointShadowMap.length>0&&mt.setValue(F,"pointShadowMap",Ot.state.pointShadowMap,J)),W.isSkinnedMesh){mt.setOptional(F,W,"bindMatrix"),mt.setOptional(F,W,"bindMatrixInverse");const wt=W.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),mt.setValue(F,"boneTexture",wt.boneTexture,J))}W.isBatchedMesh&&(mt.setOptional(F,W,"batchingTexture"),mt.setValue(F,"batchingTexture",W._matricesTexture,J),mt.setOptional(F,W,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",W._indirectTexture,J),mt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",W._colorsTexture,J));const Ti=K.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&U.update(W,K,ei),(fi||ke.receiveShadow!==W.receiveShadow)&&(ke.receiveShadow=W.receiveShadow,mt.setValue(F,"receiveShadow",W.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(Lt.envMapIntensity.value=G.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=px()),fi){if(mt.setValue(F,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&ji(Lt,Ei),Te&&j.fog===!0&&De.refreshFogUniforms(Lt,Te),De.refreshMaterialUniforms(Lt,j,Y,Q,S.state.transmissionRenderTarget[C.id]),ke.needsLights&&ke.lightProbeGrid){const wt=ke.lightProbeGrid;Lt.probesSH.value=wt.texture,Lt.probesMin.value.copy(wt.boundingBox.min),Lt.probesMax.value.copy(wt.boundingBox.max),Lt.probesResolution.value.copy(wt.resolution)}Es.upload(F,Ut(ke),Lt,J)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Es.upload(F,Ut(ke),Lt,J),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&mt.setValue(F,"center",W.center),mt.setValue(F,"modelViewMatrix",W.modelViewMatrix),mt.setValue(F,"normalMatrix",W.normalMatrix),mt.setValue(F,"modelMatrix",W.matrixWorld),j.uniformsGroups!==void 0){const wt=j.uniformsGroups;for(let Ai=0,pi=wt.length;Ai<pi;Ai++){const ns=wt[Ai];de.update(ns,ei),de.bind(ns,ei)}}return ei}function ji(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function ui(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(C,G,K){const j=V.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),V.get(C.texture).__webglTexture=G,V.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){const K=V.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,K=0){ne=C,q=G,$=K;let j=null,W=!1,Te=!1;if(C){const Ee=V.get(C);if(Ee.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),ae.copy(C.viewport),me.copy(C.scissor),le=C.scissorTest,M.viewport(ae),M.scissor(me),M.setScissorTest(le),k=-1;return}else if(Ee.__webglFramebuffer===void 0)J.setupRenderTarget(C);else if(Ee.__hasExternalTextures)J.rebindTextures(C,V.get(C.texture).__webglTexture,V.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const it=C.depthTexture;if(Ee.__boundDepthTexture!==it){if(it!==null&&V.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(C)}}const Ne=C.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Te=!0);const Be=V.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Be[G])?j=Be[G][K]:j=Be[G],W=!0):C.samples>0&&J.useMultisampledRTT(C)===!1?j=V.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?j=Be[K]:j=Be,ae.copy(C.viewport),me.copy(C.scissor),le=C.scissorTest}else ae.copy(be).multiplyScalar(Y).floor(),me.copy(Ve).multiplyScalar(Y).floor(),le=tt;if(K!==0&&(j=O),M.bindFramebuffer(F.FRAMEBUFFER,j)&&M.drawBuffers(C,j),M.viewport(ae),M.scissor(me),M.setScissorTest(le),W){const Ee=V.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,K)}else if(Te){const Ee=G;for(let Ne=0;Ne<C.textures.length;Ne++){const Be=V.get(C.textures[Ne]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ne,Be.__webglTexture,K,Ee)}}else if(C!==null&&K!==0){const Ee=V.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,K)}k=-1};function Ni(C){const G=V.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=D.textureFormatReadable(C.format),G.__typeReadable=D.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,K,j,W,Te,Le,Ee=0){if(!(C&&C.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=V.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){M.bindFramebuffer(F.FRAMEBUFFER,Ne);try{const Be=C.textures[Ee],it=Be.format,st=Be.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const Ge=Ni(Be);if(Ge.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&K>=0&&K<=C.height-W&&F.readPixels(G,K,j,W,Se.convert(it),Se.convert(st),Te)}finally{const Be=ne!==null?V.get(ne).__webglFramebuffer:null;M.bindFramebuffer(F.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,j,W,Te,Le,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=V.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne)if(G>=0&&G<=C.width-j&&K>=0&&K<=C.height-W){M.bindFramebuffer(F.FRAMEBUFFER,Ne);const Be=C.textures[Ee],it=Be.format,st=Be.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const Ge=Ni(Be);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,yt),F.bufferData(F.PIXEL_PACK_BUFFER,Te.byteLength,F.STREAM_READ),F.readPixels(G,K,j,W,Se.convert(it),Se.convert(st),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Nt=ne!==null?V.get(ne).__webglFramebuffer:null;M.bindFramebuffer(F.FRAMEBUFFER,Nt);const at=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ef(F,at,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Te),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(yt),F.deleteSync(at),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){const j=Math.pow(2,-K),W=Math.floor(C.image.width*j),Te=Math.floor(C.image.height*j),Le=G!==null?G.x:0,Ee=G!==null?G.y:0;J.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Le,Ee,W,Te),M.unbindTexture()},this.copyTextureToTexture=function(C,G,K=null,j=null,W=0,Te=0){let Le,Ee,Ne,Be,it,st,Ge,yt,Nt;const at=C.isCompressedTexture?C.mipmaps[Te]:C.image;if(K!==null)Le=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Ne=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,it=K.min.y,st=K.isBox3?K.min.z:0;else{const Lt=Math.pow(2,-W);Le=Math.floor(at.width*Lt),Ee=Math.floor(at.height*Lt),C.isDataArrayTexture?Ne=at.depth:C.isData3DTexture?Ne=Math.floor(at.depth*Lt):Ne=1,Be=0,it=0,st=0}j!==null?(Ge=j.x,yt=j.y,Nt=j.z):(Ge=0,yt=0,Nt=0);const bt=Se.convert(G.format),Rt=Se.convert(G.type);let ke;G.isData3DTexture?(J.setTexture3D(G,0),ke=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(J.setTexture2DArray(G,0),ke=F.TEXTURE_2D_ARRAY):(J.setTexture2D(G,0),ke=F.TEXTURE_2D),M.activeTexture(F.TEXTURE0),M.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),M.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),M.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const Ot=M.getParameter(F.UNPACK_ROW_LENGTH),rt=M.getParameter(F.UNPACK_IMAGE_HEIGHT),ei=M.getParameter(F.UNPACK_SKIP_PIXELS),Kt=M.getParameter(F.UNPACK_SKIP_ROWS),fi=M.getParameter(F.UNPACK_SKIP_IMAGES);M.pixelStorei(F.UNPACK_ROW_LENGTH,at.width),M.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at.height),M.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),M.pixelStorei(F.UNPACK_SKIP_ROWS,it),M.pixelStorei(F.UNPACK_SKIP_IMAGES,st);const Ei=C.isDataArrayTexture||C.isData3DTexture,mt=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){const Lt=V.get(C),Ti=V.get(G),wt=V.get(Lt.__renderTarget),Ai=V.get(Ti.__renderTarget);M.bindFramebuffer(F.READ_FRAMEBUFFER,wt.__webglFramebuffer),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let pi=0;pi<Ne;pi++)Ei&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(C).__webglTexture,W,st+pi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(G).__webglTexture,Te,Nt+pi)),F.blitFramebuffer(Be,it,Le,Ee,Ge,yt,Le,Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);M.bindFramebuffer(F.READ_FRAMEBUFFER,null),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||V.has(C)){const Lt=V.get(C),Ti=V.get(G);M.bindFramebuffer(F.READ_FRAMEBUFFER,L),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let wt=0;wt<Ne;wt++)Ei?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.__webglTexture,W,st+wt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Lt.__webglTexture,W),mt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ti.__webglTexture,Te,Nt+wt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ti.__webglTexture,Te),W!==0?F.blitFramebuffer(Be,it,Le,Ee,Ge,yt,Le,Ee,F.COLOR_BUFFER_BIT,F.NEAREST):mt?F.copyTexSubImage3D(ke,Te,Ge,yt,Nt+wt,Be,it,Le,Ee):F.copyTexSubImage2D(ke,Te,Ge,yt,Be,it,Le,Ee);M.bindFramebuffer(F.READ_FRAMEBUFFER,null),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else mt?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(ke,Te,Ge,yt,Nt,Le,Ee,Ne,bt,Rt,at.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(ke,Te,Ge,yt,Nt,Le,Ee,Ne,bt,at.data):F.texSubImage3D(ke,Te,Ge,yt,Nt,Le,Ee,Ne,bt,Rt,at):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Te,Ge,yt,Le,Ee,bt,Rt,at.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Te,Ge,yt,at.width,at.height,bt,at.data):F.texSubImage2D(F.TEXTURE_2D,Te,Ge,yt,Le,Ee,bt,Rt,at);M.pixelStorei(F.UNPACK_ROW_LENGTH,Ot),M.pixelStorei(F.UNPACK_IMAGE_HEIGHT,rt),M.pixelStorei(F.UNPACK_SKIP_PIXELS,ei),M.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),M.pixelStorei(F.UNPACK_SKIP_IMAGES,fi),Te===0&&G.generateMipmaps&&F.generateMipmap(ke),M.unbindTexture()},this.initRenderTarget=function(C){V.get(C).__webglFramebuffer===void 0&&J.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?J.setTextureCube(C,0):C.isData3DTexture?J.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?J.setTexture2DArray(C,0):J.setTexture2D(C,0),M.unbindTexture()},this.resetState=function(){q=0,$=0,ne=null,M.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}function mx(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,c=new ni;let l=0;for(let d=0;d<n.length;++d){const h=n[d];let u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.morphAttributes[m])}if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,d),l+=m}}if(t){let d=0;const h=[];for(let u=0;u<n.length;++u){const m=n[u].index;for(let v=0;v<m.count;++v)h.push(m.getX(v)+d);d+=n[u].attributes.position.count}c.setIndex(h)}for(const d in s){const h=Rl(s[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const m=[];for(let _=0;_<r[d].length;++_)m.push(r[d][_][u]);const v=Rl(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(v)}}}return c}function Rl(n){let e,t,i,a=-1,s=0;for(let l=0;l<n.length;++l){const d=n[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=d.gpuType),a!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}const r=new e(s),o=new Qt(r,t,i);let c=0;for(let l=0;l<n.length;++l){const d=n[l];if(d.isInterleavedBufferAttribute){const h=c/t;for(let u=0,m=d.count;u<m;u++)for(let v=0;v<t;v++){const _=d.getComponent(u,v);o.setComponent(u+h,v,_)}}else r.set(d.array,c);c+=d.count*t}return a!==void 0&&(o.gpuType=a),o}function Cl(n,e){if(e===Dp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===uo||e===Th){let t=n.getIndex();if(t===null){const s=[],r=n.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,a=[];if(e===uo)for(let s=1;s<=i;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(a),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function gx(n){const e=new Map,t=new Map,i=n.clone();return Yh(n,i,function(a,s){e.set(s,a),t.set(a,s)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Yh(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Yh(n.children[i],e.children[i],t)}class bx extends kp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wx(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Ex(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new Sx(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new Pl(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pl(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fx(t)})}load(e,t,i,a){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=za.extractUrlBase(e);r=za.resolveURL(l,this.path)}else r=za.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){a?a(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ah(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(d){t(d),s.manager.itemEnd(e)},o)}catch(d){o(d)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let s;const r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Jh){try{r[pt.KHR_BINARY_GLTF]=new Nx(e)}catch(h){a&&a(h);return}s=JSON.parse(r[pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Kx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){const h=s.extensionsUsed[d],u=s.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:r[h]=new yx;break;case pt.KHR_DRACO_MESH_COMPRESSION:r[h]=new Ux(s,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:r[h]=new Ox;break;case pt.KHR_MESH_QUANTIZATION:r[h]=new Bx;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(i,a)}parseAsync(e,t){const i=this;return new Promise(function(a,s){i.parse(e,t,a,s)})}}function vx(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Gt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class xx{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let a=t.cache.get(i);if(a)return a;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const d=new dt(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Ii);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Va(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Rh(d),l.distance=h;break;case"spot":l=new Ip(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),a=Promise.resolve(l),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}}class yx{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Di}extendParams(e,t,i){const a=[];e.color=new dt(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Ii),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",s.baseColorTexture,_i))}return Promise.all(a)}}class Sx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class wx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Vt(s,s)}return Promise.all(a)}}class _x{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Mx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Ex{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new dt(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Ii)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,_i)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Tx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class Ax{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new dt().setRGB(s[0],s[1],s[2],Ii),Promise.all(a)}}class Rx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Cx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new dt().setRGB(s[0],s[1],s[2],Ii),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,_i)),Promise.all(a)}}class Px{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class Lx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Dx{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class kx{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class Ix{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class Pl{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=a.byteOffset||0,l=a.byteLength||0,d=a.count,h=a.byteStride,u=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(d,h,u,a.mode,a.filter).then(function(m){return m.buffer}):r.ready.then(function(){const m=new ArrayBuffer(d*h);return r.decodeGltfBuffer(new Uint8Array(m),d,h,u,a.mode,a.filter),m})})}else return null}}class Fx{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const l of a.primitives)if(l.mode!==wi.TRIANGLES&&l.mode!==wi.TRIANGLE_STRIP&&l.mode!==wi.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,m=[];for(const v of h){const _=new zt,g=new Z,b=new At,E=new Z(1,1,1),T=new Ch(v.geometry,v.material,u);for(let y=0;y<u;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&b.fromBufferAttribute(c.ROTATION,y),c.SCALE&&E.fromBufferAttribute(c.SCALE,y),T.setMatrixAt(y,_.compose(g,b,E));let x=null;for(const y in c)if(y==="_COLOR_0"){const S=c[y];T.instanceColor=new Fs(S.array,S.itemSize,S.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){const A=T.geometry;x=new ni,x.name=A.name;for(const w in A.attributes)x.setAttribute(w,A.attributes[w]);for(const w in A.morphAttributes)x.morphAttributes[w]=A.morphAttributes[w];A.index!==null&&x.setIndex(A.index),x.morphTargetsRelative=A.morphTargetsRelative;for(const w of A.groups)x.addGroup(w.start,w.count,w.materialIndex);A.boundingBox!==null&&(x.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(x.boundingSphere=A.boundingSphere.clone()),x.drawRange.start=A.drawRange.start,x.drawRange.count=A.drawRange.count,x.userData=Object.assign({},A.userData),T.geometry=x}const S=c[y];x.setAttribute(y,new Fs(S.array,S.itemSize,S.normalized))}Ho.prototype.copy.call(T,v),this.parser.assignFinalMaterial(T),m.push(T)}return d.isGroup?(d.clear(),d.add(...m),d):m[0]}))}}const Jh="glTF",Aa=12,Ll={JSON:1313821514,BIN:5130562};class Nx{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Aa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Aa,s=new DataView(e,Aa);let r=0;for(;r<a;){const o=s.getUint32(r,!0);r+=4;const c=s.getUint32(r,!0);if(r+=4,c===Ll.JSON){const l=new Uint8Array(e,Aa+r,o);this.content=i.decode(l)}else if(c===Ll.BIN){const l=Aa+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ux{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const d in r){const h=xo[d]||d.toLowerCase();o[h]=r[d]}for(const d in e.attributes){const h=xo[d]||d.toLowerCase();if(r[d]!==void 0){const u=i.accessors[e.attributes[d]],m=na[u.componentType];l[h]=m.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(h,u){a.decodeDracoFile(d,function(m){for(const v in m.attributes){const _=m.attributes[v],g=c[v];g!==void 0&&(_.normalized=g)}h(m)},o,l,Ii,u)})})}}class Ox{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Bx{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}}class Zh extends jp{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=i[s+r];return t}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=a-t,h=(i-t)/d,u=h*h,m=u*h,v=e*l,_=v-l,g=-2*m+3*u,b=m-u,E=1-g,T=b-u+h;for(let x=0;x!==o;x++){const y=r[_+x+o],S=r[_+x+c]*d,A=r[v+x+o],w=r[v+x]*d;s[x]=E*y+T*S+g*A+b*w}return s}}const Gx=new At;class Hx extends Zh{interpolate_(e,t,i,a){const s=super.interpolate_(e,t,i,a);return Gx.fromArray(s).normalize().toArray(s),s}}const wi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dl={9728:Li,9729:$t,9984:oh,9985:_s,9986:Oa,9987:rn},kl={33071:Ls,33648:rh,10497:Ds},Dr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zx={CUBICSPLINE:void 0,LINEAR:kh,STEP:$p},kr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vx(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ra})),n.DefaultMaterial}function Dn(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Hi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qx(n,e,t){let i=!1,a=!1,s=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(a=!0),h.COLOR_0!==void 0&&(s=!0),i&&a&&s)break}if(!i&&!a&&!s)return Promise.resolve(n);const r=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(i){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;r.push(u)}if(a){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(u)}if(s){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return i&&(n.morphAttributes.position=d),a&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function Wx(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $x(n){let e;const t=n.extensions&&n.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ir(t.attributes):e=n.indices+":"+Ir(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+Ir(n.targets[i]);return e}function Ir(n){let e="";const t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function yo(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xx(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jx=new zt;class Kx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);a=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||s&&r<98?this.textureLoader=new Ph(this.options.manager):this.textureLoader=new Fp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ah(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:i,userData:{}};return Dn(s,o,a),Hi(o,a),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){const r=t[a].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){const r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const a=i.clone(),s=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,d]of r.children.entries())s(d,o.children[l])};return s(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=e(t[i]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const s=e(t[a]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(s,r){i.load(za.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+a)})}loadAccessor(e){const t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const r=Dr[a.type],o=na[a.componentType],c=a.normalized===!0,l=new o(a.count*r);return Promise.resolve(new Qt(l,r,c))}const s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],c=Dr[a.type],l=na[a.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=a.byteOffset||0,m=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,v=a.normalized===!0;let _,g;if(m&&m!==h){const b=Math.floor(u/m),E="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+b+":"+a.count;let T=t.cache.get(E);T||(_=new l(o,b*m,a.count*m/d),T=new Np(_,m/d),t.cache.add(E,T)),g=new Xp(T,c,u%m/d,v)}else o===null?_=new l(a.count*c):_=new l(o,u,a.count*c),g=new Qt(_,c,v);if(a.sparse!==void 0){const b=Dr.SCALAR,E=na[a.sparse.indices.componentType],T=a.sparse.indices.byteOffset||0,x=a.sparse.values.byteOffset||0,y=new E(r[1],T,a.sparse.count*b),S=new l(r[2],x,a.sparse.count*c);o!==null&&(g=new Qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,w=y.length;A<w;A++){const R=y[A];if(g.setX(R,S[A*c]),c>=2&&g.setY(R,S[A*c+1]),c>=3&&g.setZ(R,S[A*c+2]),c>=4&&g.setW(R,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=v}return g})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const c=i.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const a=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=r.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(s.samplers||{})[r.sampler]||{};return d.magFilter=Dl[u.magFilter]||$t,d.minFilter=Dl[u.minFilter]||rn,d.wrapS=kl[u.wrapS]||Ds,d.wrapT=kl[u.wrapT]||Ds,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Li&&d.minFilter!==$t,a.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=a.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=i.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:r.mimeType});return c=o.createObjectURL(u),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,m){let v=u;t.isImageBitmapLoader===!0&&(v=function(_){const g=new da(_);g.needsUpdate=!0,u(g)}),t.load(za.resolveURL(h,s.path),v,void 0,m)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Hi(h,r),h.userData.mimeType=r.mimeType||Xx(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,i,a){const s=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),s.extensions[pt.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(r);r=s.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Up,Sr.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Lh,Sr.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(a||s||r){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ki}loadMaterial(e){const t=this,i=this.json,a=this.extensions,s=i.materials[e];let r;const o={},c=s.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){const h=a[pt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new dt(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Ii),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,_i)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=bi);const d=s.alphaMode||kr.OPAQUE;if(d===kr.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===kr.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Di&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Vt(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==Di&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Di){const h=s.emissiveFactor;o.emissive=new dt().setRGB(h[0],h[1],h[2],Ii)}return s.emissiveTexture!==void 0&&r!==Di&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,_i)),Promise.all(l).then(function(){const h=new r(o);return s.name&&(h.name=s.name),Hi(h,s),t.associations.set(h,{materials:e}),s.extensions&&Dn(a,h,s),h})}createUniqueName(e){const t=Op.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,a=this.primitiveCache;function s(o){return i[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Il(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=$x(l),h=a[d];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Il(new ni,l,t),l.mode===wi.TRIANGLE_STRIP?u=u.then(m=>Cl(m,Th)):l.mode===wi.TRIANGLE_FAN&&(u=u.then(m=>Cl(m,uo))),a[d]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,a=this.extensions,s=i.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const d=r[c].material===void 0?Vx(this.cache):this.getDependency("material",r[c].material);o.push(d)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let m=0,v=d.length;m<v;m++){const _=d[m],g=r[m];let b;const E=l[m];if(g.mode===wi.TRIANGLES||g.mode===wi.TRIANGLE_STRIP||g.mode===wi.TRIANGLE_FAN||g.mode===void 0){const T=s.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),b=T&&x?new Bp(_,E):new et(_,E),b.isSkinnedMesh===!0&&b.normalizeSkinWeights()}else if(g.mode===wi.LINES)b=new Gp(_,E);else if(g.mode===wi.LINE_STRIP)b=new Dh(_,E);else if(g.mode===wi.LINE_LOOP)b=new Hp(_,E);else if(g.mode===wi.POINTS)b=new zp(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(b.geometry.morphAttributes).length>0&&Wx(b,s),b.name=t.createUniqueName(s.name||"mesh_"+e),Hi(b,s),g.extensions&&Dn(a,b,g),t.assignFinalMaterial(b),h.push(b)}for(let m=0,v=h.length;m<v;m++)t.associations.set(h[m],{meshes:e,primitives:m});if(h.length===1)return s.extensions&&Dn(a,h[0],s),h[0];const u=new Zt;s.extensions&&Dn(a,u,s),t.associations.set(u,{meshes:e});for(let m=0,v=h.length;m<v;m++)u.add(h[m]);return u})}loadCamera(e){let t;const i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ln(Xi.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new Qa(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Hi(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let a=0,s=t.joints.length;a<s;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const s=a.pop(),r=a,o=[],c=[];for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h){o.push(h);const u=new zt;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vp(o,c)})}loadAnimation(e){const t=this.json,i=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],c=[],l=[],d=[];for(let h=0,u=a.channels.length;h<u;h++){const m=a.channels[h],v=a.samplers[m.sampler],_=m.target,g=_.node,b=a.parameters!==void 0?a.parameters[v.input]:v.input,E=a.parameters!==void 0?a.parameters[v.output]:v.output;_.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",b)),c.push(this.getDependency("accessor",E)),l.push(v),d.push(_))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],m=h[1],v=h[2],_=h[3],g=h[4],b=[];for(let T=0,x=u.length;T<x;T++){const y=u[T],S=m[T],A=v[T],w=_[T],R=g[T];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const P=i._createAnimationTracks(y,S,A,w,R);if(P)for(let I=0;I<P.length;I++)b.push(P[I])}const E=new qp(s,void 0,b);return Hi(E,a),E})}createNodeMesh(e){const t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(s){const r=i._getNodeRef(i.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=a.weights.length;c<l;c++)o.morphTargetInfluences[c]=a.weights[c]}),r})}loadNode(e){const t=this.json,i=this,a=t.nodes[e],s=i._loadNodeShallow(e),r=[],o=a.children||[];for(let l=0,d=o.length;l<d;l++)r.push(i.getDependency("node",o[l]));const c=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(m){m.isSkinnedMesh&&m.bind(u,jx)});for(let m=0,v=h.length;m<v;m++)d.add(h[m]);if(d.userData.pivot!==void 0&&h.length>0){const m=d.userData.pivot,v=h[0];d.pivot=new Z().fromArray(m),d.position.x-=m[0],d.position.y-=m[1],d.position.z-=m[2],v.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(l){return a._getNodeRef(a.cameraCache,s.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(s.isBone===!0?d=new Wp:l.length>1?d=new Zt:l.length===1?d=l[0]:d=new Ho,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(s.name&&(d.userData.name=s.name,d.name=r),Hi(d,s),s.extensions&&Dn(i,d,s),s.matrix!==void 0){const h=new zt;h.fromArray(s.matrix),d.applyMatrix4(h)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);if(!a.associations.has(d))a.associations.set(d,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){const h=a.associations.get(d);a.associations.set(d,{...h})}return a.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],a=this,s=new Zt;i.name&&(s.name=a.createUniqueName(i.name)),Hi(s,i),i.extensions&&Dn(t,s,i);const r=i.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(a.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++){const u=c[d];u.parent!==null?s.add(gx(u)):s.add(u)}const l=d=>{const h=new Map;for(const[u,m]of a.associations)(u instanceof Sr||u instanceof da)&&h.set(u,m);return d.traverse(u=>{const m=a.associations.get(u);m!=null&&h.set(u,m)}),h};return a.associations=l(s),s})}_createAnimationTracks(e,t,i,a,s){const r=[],o=e.name?e.name:e.uuid,c=[];function l(m){m.morphTargetInfluences&&c.push(m.name?m.name:m.uuid)}gn[s.path]===gn.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let d;switch(gn[s.path]){case gn.weights:d=Qc;break;case gn.rotation:d=el;break;case gn.translation:case gn.scale:d=Zc;break;default:switch(i.itemSize){case 1:d=Qc;break;case 2:case 3:default:d=Zc;break}break}const h=a.interpolation!==void 0?zx[a.interpolation]:kh,u=this._getArrayFromAccessor(i);for(let m=0,v=c.length;m<v;m++){const _=new d(c[m]+"."+gn[s.path],t.array,u,h);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),r.push(_)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=yo(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const a=this instanceof el?Hx:Zh;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Yx(n,e,t){const i=e.attributes,a=new Qs;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(a.set(new Z(c[0],c[1],c[2]),new Z(l[0],l[1],l[2])),o.normalized){const d=yo(na[o.componentType]);a.min.multiplyScalar(d),a.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new Z,c=new Z;for(let l=0,d=s.length;l<d;l++){const h=s[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],m=u.min,v=u.max;if(m!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(v[2]))),u.normalized){const _=yo(na[u.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}n.boundingBox=a;const r=new Kp;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=r}function Il(n,e,t){const i=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){n.setAttribute(o,c)})}for(const r in i){const o=xo[r]||r.toLowerCase();o in n.attributes||a.push(s(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});a.push(r)}return It.workingColorSpace!==Ii&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),Hi(n,e),Yx(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?qx(n,e.targets,t):n})}var Vo=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?o(e):o(n),s,r=WebAssembly.instantiate(a,{}).then(function(b){s=b.instance,s.exports.__wasm_call_ctors()});function o(b){for(var E=new Uint8Array(b.length),T=0;T<b.length;++T){var x=b.charCodeAt(T);E[T]=x>96?x-97:x>64?x-39:x+4}for(var y=0,T=0;T<b.length;++T)E[y++]=E[T]<60?i[E[T]]:(E[T]-60)*64+E[++T];return E.buffer.slice(0,y)}function c(b,E,T,x,y,S,A){var w=b.exports.sbrk,R=x+3&-4,P=w(R*y),I=w(S.length),N=new Uint8Array(b.exports.memory.buffer);N.set(S,I);var O=E(P,x,y,I,S.length);if(O==0&&A&&A(P,R,y),T.set(N.subarray(P,P+x*y)),w(P-w(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function m(b){var E={object:new Worker(b),pending:0,requests:{}};return E.object.onmessage=function(T){var x=T.data;E.pending-=x.count,E.requests[x.id][x.action](x.value),delete E.requests[x.id]},E}function v(b){for(var E="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),T=new Blob([E],{type:"text/javascript"}),x=URL.createObjectURL(T),y=h.length;y<b;++y)h[y]=m(x);for(var y=b;y<h.length;++y)h[y].object.postMessage({});h.length=b,URL.revokeObjectURL(x)}function _(b,E,T,x,y){for(var S=h[0],A=1;A<h.length;++A)h[A].pending<S.pending&&(S=h[A]);return new Promise(function(w,R){var P=new Uint8Array(T),I=++u;S.pending+=b,S.requests[I]={resolve:w,reject:R},S.object.postMessage({id:I,count:b,size:E,source:P,mode:x,filter:y},[P.buffer])})}function g(b){var E=b.data;self.ready.then(function(T){if(!E.id)return self.close();try{var x=new Uint8Array(E.count*E.size);c(T,T.exports[E.mode],x,E.count,E.size,E.source,T.exports[E.filter]),self.postMessage({id:E.id,count:E.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:E.id,count:E.count,action:"reject",value:y})}})}return{ready:r,supported:!0,useWorkers:function(b){v(b)},decodeVertexBuffer:function(b,E,T,x,y){c(s,s.exports.meshopt_decodeVertexBuffer,b,E,T,x,s.exports[l[y]])},decodeIndexBuffer:function(b,E,T,x){c(s,s.exports.meshopt_decodeIndexBuffer,b,E,T,x)},decodeIndexSequence:function(b,E,T,x){c(s,s.exports.meshopt_decodeIndexSequence,b,E,T,x)},decodeGltfBuffer:function(b,E,T,x,y,S){c(s,s.exports[d[y]],b,E,T,x,s.exports[l[S]])},decodeGltfBufferAsync:function(b,E,T,x,y){return h.length>0?_(b,E,T,d[x],l[y]):r.then(function(){var S=new Uint8Array(b*E);return c(s,s.exports[d[x]],S,b,E,T,s.exports[l[y]]),S})}}})();const So=(n,e)=>{const{model:t,revision:i}=n.manifest,a=t.textureRevision?`${i}-${t.textureRevision}`:i;return`${e}${n.directory}${t.file}?v=${encodeURIComponent(a)}`},Qh="rotorever-aircraft-v1",wo=n=>n.byteLength>=12&&new TextDecoder().decode(new Uint8Array(n,0,4))==="glTF"&&new DataView(n).getUint32(8,!0)===n.byteLength;async function Jx(n,e){const t=Number(n.headers.get("content-length"))||0;if(!n.body||!e||t<=0)return n.arrayBuffer();const i=n.body.getReader(),a=[];let s=0;for(;;){const{done:c,value:l}=await i.read();if(c)break;a.push(l),s+=l.byteLength,e(Math.min(1,s/t))}const r=new Uint8Array(s);let o=0;for(const c of a)r.set(c,o),o+=c.byteLength;return r.buffer}async function Zx(n,e,t={}){const i=await(t.offlineRead??zo)(n);if(i.response)return e==null||e(1),i.response.arrayBuffer();const a=t.openCache??(()=>caches.open(Qh)),s=t.fetch??((...l)=>fetch(...l));let r;try{if(i.managed)throw new Error("Managed by offline starter pack");r=await a();const l=await r.match(n);if(l){const d=await l.arrayBuffer();if(wo(d))return e==null||e(1),d;await r.delete(n)}}catch{r=void 0}const o=await s(n);if(!o.ok)throw new Error(`Aircraft model request failed: ${o.status}`);const c=await Jx(o,e);if(!wo(c))throw new Error("Aircraft model is not a GLB file");if(i.managed&&await(t.offlineSave??Ih)(n,new Response(c,{headers:{"content-type":"model/gltf-binary"}})),r){es();try{const l=new Blob([c],{type:"model/gltf-binary"});await r.put(n,new Response(l,{headers:{"content-type":"model/gltf-binary"}})),await Qx(r,n,t.origin)}catch{}}return c}async function Fl(n,e={}){try{const t=await(e.offlineRead??zo)(n);if(t.managed)return!!t.response;const i=await(e.openCache??(()=>caches.open(Qh)))(),a=await i.match(n);if(!a)return!1;if(wo(await a.arrayBuffer()))return!0;await i.delete(n)}catch{}return!1}async function Qx(n,e,t=(i=>(i=globalThis.location)==null?void 0:i.href)()??"http://localhost/"){const a=new URL(e,t);for(const s of await n.keys()){const r=new URL(s.url,t);r.origin===a.origin&&r.pathname===a.pathname&&r.search!==a.search&&await n.delete(s)}}const ey=()=>new bx().setMeshoptDecoder(Vo).register(()=>({name:"ROTO_frame_decals",afterRoot:async n=>{n.scene.traverse(e=>{if(e instanceof et)for(const t of Array.isArray(e.material)?e.material:[e.material])t.name!=="M7FrameText"&&t.name!=="M7canopyGoldDecals"&&t.name!=="CanopyDecals"||(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-1)})}}));async function eu(n,e){const t=`/ftr-ipad-9x4k2/FlighTR/${n.directory}`,i=await Zx(So(n,"/ftr-ipad-9x4k2/FlighTR/"),e);return ey().parseAsync(i,t)}class ty extends ha{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new wn;e.deleteAttribute("uv");const t=new ki({side:oi}),i=new ki,a=new Rh(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const s=new et(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const r=new Ch(e,i,6),o=new Ho;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const c=new et(e,Xn(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new et(e,Xn(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new et(e,Xn(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const h=new et(e,Xn(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const u=new et(e,Xn(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const m=new et(e,Xn(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Xn(n){return new Fh({color:0,emissive:16777215,emissiveIntensity:n})}const iy=["Body_Skids","Body_SkidPolymer","Body_MetallicSkidWhite","Body_PlasticWhite"];function ny(n){let e;for(const i of iy)if(e=n.getObjectByName(i),e)break;const t=[];return n.updateMatrixWorld(!0),e==null||e.traverse(i=>{if(!(i instanceof et))return;const a=i.geometry.getAttribute("position");for(let s=0;s<a.count;s++)t.push(n.worldToLocal(i.localToWorld(new Z().fromBufferAttribute(a,s))))}),t}function ay(n){if(n.length<2)return 0;const e=[...n].sort((s,r)=>s.x-r.x||s.y-r.y),t=[];for(const s of e){for(;t.length>1;){const r=t[t.length-2],o=t[t.length-1];if((o.x-r.x)*(s.y-r.y)-(o.y-r.y)*(s.x-r.x)>0)break;t.pop()}t.push(s)}let i=0,a=0;for(let s=1;s<t.length;s++){const r=t[s-1],o=t[s],c=o.x-r.x;c>i&&(i=c,a=-Math.atan2(o.y-r.y,c))}return a}function Nl(n){return(n==null?void 0:n.userData.rotationSign)===-1?-1:1}const bn={brightness:1.3,coverage:2.4,specularStrength:2,spanRoughness:.018,chordRoughness:.12,maxOpacity:.38},sy=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function _o(n){const e=sy(35,115,Math.abs(n));return{blade:1-e,blur:e}}class Ul extends ci{constructor(t,i=!1){const a=Yp();super({name:i?"Tail rotor exposure":"Main rotor exposure",transparent:!0,depthWrite:!1,side:bi,uniforms:{uRadius:{value:t},uBlend:{value:0},uSpeed:{value:0},uPhase:{value:0},uDetail:{value:1},uTail:{value:i?1:0},uSun:{value:new Z(0,-1,0)},uProfile:{value:a.texture},uSunColor:{value:new dt(1,1,1)},uSunIntensity:{value:1},uAmbient:{value:1}},vertexShader:`
        varying vec2 vRotor;
        varying vec3 vNormal;
        varying vec3 vWorldPosition;
        varying vec3 vRadial;
        uniform float uRadius;
        void main() {
          vRotor = position.xy / uRadius;
          vNormal = normalize(mat3(modelMatrix) * normal);
          vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
          vRadial = mat3(modelMatrix) * vec3(position.xy, 0.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float uBlend, uSpeed, uPhase, uDetail, uTail, uSunIntensity, uAmbient;
        uniform vec3 uSun, uSunColor;
        uniform sampler2D uProfile;
        varying vec2 vRotor;
        varying vec3 vNormal;
        varying vec3 vWorldPosition;
        varying vec3 vRadial;
        void main() {
          float radius = length(vRotor);
          float edge = max(fwidth(radius), 0.008);
          float coverage = smoothstep(0.10, 0.24, radius) * (1.0 - smoothstep(0.98-edge, 1.0, radius));
          float radial = mix(0.60, 1.0, smoothstep(0.2, 0.85, radius));
          float arc = 1.0;
          vec3 color = vec3(0.67, 0.70, 0.69);
          if (uDetail > 0.5) {
            float angle = atan(vRotor.y, vRotor.x);
            // Two-blade exposure integral: sinc suppresses strobing at high RPM.
            float exposure = max(0.01, abs(uSpeed) * 0.012);
            float modulation = sin(exposure) / exposure;
            arc = 1.0 + 0.50 * modulation * cos(2.0 * (angle + uPhase));
            float tip = smoothstep(0.85, 0.91, radius);
            color = mix(color, vec3(0.90, 0.91, 0.84), tip * 0.65);
            radial *= 1.0 + tip * 0.23;
          }
          if (uDetail > 1.5) {
            float sunlight = abs(dot(normalize(vNormal), -uSun));
            color *= 0.80 + 0.25 * sunlight;
          }
          float alpha = uBlend * coverage * radial * arc * mix(0.065, 0.085, uTail);
          if (uDetail > 2.5) {
            vec3 V = normalize(cameraPosition - vWorldPosition);
            vec3 N = normalize(vNormal);
            bool top = dot(N, V) >= 0.0;
            vec4 blade = texture2D(uProfile, vec2(clamp(radius, 0.0, 1.0), top ? 0.25 : 0.75));
            N *= top ? 1.0 : -1.0;
            vec3 L = normalize(-uSun);
            float nl = max(dot(N, L), 0.0), nv = max(dot(N, V), 0.035);
            // Glossy airfoil: smooth along its span, curved across its chord.
            // This anisotropic lobe produces moving arcs instead of a uniformly
            // glowing plate. No cubemap or per-frame reflection capture.
            vec3 T = vRadial / max(length(vRadial), 0.00001);
            vec3 B = cross(N, T), H = (L + V) / max(length(L + V), 0.00001);
            float ht = dot(H, T), hb = dot(H, B), hn = max(dot(H, N), 0.0);
            float footprint = max(fwidth(ht), fwidth(hb));
            // GGX uses squared perceptual roughness: a polished span with a
            // broader lobe across the airfoil's chord. Derivatives widen distant
            // highlights instead of letting a subpixel specular spike flicker.
            float span = sqrt(${bn.spanRoughness.toFixed(4)} * ${bn.spanRoughness.toFixed(4)} + footprint * footprint);
            float chord = sqrt(${bn.chordRoughness.toFixed(4)} * ${bn.chordRoughness.toFixed(4)} + footprint * footprint);
            float denominator = ht * ht / (span * span) + hb * hb / (chord * chord) + hn * hn;
            float distribution = 1.0 / max(3.14159265 * span * chord * denominator * denominator, 0.0001);
            float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
            float masking = nv / (nv * 0.82 + 0.18) * nl / max(nl * 0.82 + 0.18, 0.001);
            float specular = min(48.0, ${bn.specularStrength.toFixed(2)} * fresnel * distribution * masking / (4.0 * nv));
            color = blade.rgb * ${bn.brightness.toFixed(2)} * (0.22 + 0.30 * uAmbient + nl * uSunIntensity * 0.55)
              + uSunColor * uSunIntensity * specular;
            // Actual angular occupancy from the strip, with modest visibility
            // compensation for thin painted tips. Grazing Fresnel stays bounded.
            alpha = uBlend * blade.a * arc * (${bn.coverage.toFixed(2)} + 0.65 * pow(1.0 - nv, 3.0))
              * (1.0 - smoothstep(0.99-edge, 1.0, radius));
            alpha = min(alpha, ${bn.maxOpacity.toFixed(2)});
          }
          if (alpha < 0.001) discard;
          gl_FragColor = vec4(color, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});f(this,"profile");this.profile=a}setProfile(t){t!==this.profile&&(this.profile.texture.dispose(),this.profile=t,this.uniforms.uProfile.value=t.texture)}get profileInfo(){return{textured:this.profile.textured,coveredPixels:this.profile.coveredPixels,width:this.profile.texture.image.width}}dispose(){this.profile.texture.dispose(),super.dispose()}update(t,i,a,s,r,o=1){this.uniforms.uBlend.value=_o(t).blur,this.uniforms.uSpeed.value=t,this.uniforms.uPhase.value=i,this.uniforms.uDetail.value=a,this.uniforms.uSun.value.copy(s),r&&(this.uniforms.uSunColor.value.copy(r.color),this.uniforms.uSunIntensity.value=r.intensity),this.uniforms.uAmbient.value=o}}const ry=["iflight700"],oy="aircraft";function cy(n){var t;const e=(t=new URLSearchParams(n).get(oy))==null?void 0:t.trim().toLowerCase();return e==="iflight700"?"iflight-only":e==="all"?"all":"default"}function qo(n){if(n==="all")return wr;if(n==="iflight-only")return wr.filter(t=>t.manifest.id==="iflight700");const e=new Set(ry);return wr.filter(t=>!e.has(t.manifest.id))}const Mo=(n,e)=>n.find(t=>t.manifest.id===e||t.manifest.model.id===e);function ly(n,e,t){const i=n[0]??dn,a=e?n.find(r=>r.manifest.id===e):void 0;return(t?n.find(r=>r.manifest.id===t):void 0)??a??i}const Ol="rotorever.aircraft.selected.v1",dy=!1;function tu(n,e=!1){const t=e&&n.id==="zh-CN"?"中文":n.name;return`<img class="language-flag" src="/ftr-ipad-9x4k2/FlighTR/ui/flags/${n.flag}" width="24" height="24" alt="">${t}`}function hy(n,e){const t=document.createElement("div"),i=$a();t.className="sim-setting-card language-setting",t.innerHTML=`
    <div class="sim-setting-info">
      <span class="sim-setting-title"><strong id="settings-language-title">${p("language.title")}</strong><small>LANGUAGE</small></span>
      <span class="sim-setting-desc" id="settings-language-description">${p("language.description")}</span>
    </div>
    <div class="language-controls">
      <div id="settings-language" role="radiogroup" aria-labelledby="settings-language-title" aria-describedby="settings-language-description">
        ${Qd.map(c=>`<label lang="${c.id}">
          <input type="radio" class="visually-hidden" name="settings-language" value="${c.id}" ${c.id===i?"checked":""}>
          <span>${tu(c)}</span>
        </label>`).join("")}
      </div>
      <button type="button" class="sim-apply-reload" disabled>${p("language.apply")}</button>
      <span class="language-status" role="status" aria-live="polite"></span>
    </div>`;const a=t.querySelectorAll("input"),s=()=>{var c;return(c=t.querySelector("input:checked"))==null?void 0:c.value},r=t.querySelector("button"),o=t.querySelector('[role="status"]');t.onchange=()=>{r.disabled=s()===i,o.textContent=""},r.onclick=async()=>{const c=s();if(!(!eh(c)||c===i)){r.disabled=!0,a.forEach(l=>{l.disabled=!0}),o.textContent=p("language.loading");try{if(await th(c),!ih(e,c)){o.textContent=p("language.storage");return}window.location.reload()}catch{o.textContent=p("language.failed")}finally{r.disabled=s()===i,a.forEach(l=>{l.disabled=!1})}}},n.prepend(t)}const uy={id:"rotorever-club",name:"Roto 俱乐部飞场",groundY:0,pilot:{x:-6.363961030678926,y:1.8,z:6.363961030678929},lightRay:{x:-.40557978767263886,y:-.8191520442889918,z:-.4055797876726388},backgroundYaw:0,lighting:{backgroundIntensity:.72,sunColor:"#fffaf3",sunIntensity:2.45,skyColor:"#d3e1f3",groundColor:"#79865b",hemisphereIntensity:1,environmentIntensity:.8,shadowOpacity:.72}},fy={preview:{size:256,quality:75,files:[{file:"preview/right.webp",bytes:19926,sha256:"df74aca098ab1fd713fc4d396909a645af3fc058067cfde3c9807b001eff0348"},{file:"preview/left.webp",bytes:6674,sha256:"81086ed12040c67665f8c01f0f1c6d7f6c6eea4e699157c21db125ededaa4cf7"},{file:"preview/top.webp",bytes:6242,sha256:"ce33edcc25e7fcbdb11b2db1796fc4f5805bac9acb66ed841902344055ebc36d"},{file:"preview/bottom.webp",bytes:13372,sha256:"3d9b9f5fca2fe129aa2947f15cd181a635a869e28dd417276d3c13bc92caaede"},{file:"preview/front.webp",bytes:7856,sha256:"cdf8f937732e736af64c963f140a5eefb4c3a88020a867c56609335bab953a82"},{file:"preview/back.webp",bytes:6802,sha256:"c9b3dffe75be5e89605b10b2e8df45b1b49d86113f3c7d6df05b21cf7f6e5eb4"}],bytes:49116,gpuBytesRGBA8:1572864},low:{size:1024,quality:78,files:[{file:"low/right.webp",bytes:291206,sha256:"3fa5306b364478f4b1dc2ac4b00258e646e42565f2049fed18ce6308510d6377"},{file:"low/left.webp",bytes:133210,sha256:"6df249f31a5f9a5b9218c2a00ff0ef040b0a2a681f871cba5b9c92d339ff3e31"},{file:"low/top.webp",bytes:58424,sha256:"619fe338fa69a4c8c945899070b4b1bcd4038d64aa164c552b880392fc387131"},{file:"low/bottom.webp",bytes:161210,sha256:"925d8f01836e777326bf877c3d382e65eb73787b6e2b65464355f2beeb5a90ad"},{file:"low/front.webp",bytes:156390,sha256:"e21d834ce26f9338d599ef17a0e715e0587b4c73a4eee4ee71acb1d772d26021"},{file:"low/back.webp",bytes:146578,sha256:"9699cae290af5ac1397f1a1e2592f8fc4ad40b17a4597edd334ea62c4a726ca1"}],bytes:816396,gpuBytesRGBA8:25165824},standard:{size:2048,quality:82,files:[{file:"standard/right.webp",bytes:653368,sha256:"eef7a11b6b547c71521cf5ceb874f4f929a0727bb31400fe6f8ecd14f66889f7"},{file:"standard/left.webp",bytes:566830,sha256:"16fdf7c9ec1ed144afec324709825d3387f5658b13da8521a18e4e56009f495c"},{file:"standard/top.webp",bytes:149208,sha256:"5ff7f7b80ef328b5a07a8c78ef914f212b583df99e89d63973616e78483d16bc"},{file:"standard/bottom.webp",bytes:553950,sha256:"5567b0dc558d78090be3b620a86dadfc036b77df32a895bc587e4ef951faee53"},{file:"standard/front.webp",bytes:557612,sha256:"6b53d81af72c78c6e14e651ff994e9c22a1c327f476a260a3b7abcedcb9ffa68"},{file:"standard/back.webp",bytes:560372,sha256:"80af135763d2fdbebd0273287df910f637c4d498d48c0d7f56c36d007eb66ad1"}],bytes:2946414,gpuBytesRGBA8:100663296},ultra:{size:4096,quality:74,files:[{file:"ultra/right.webp",bytes:1146722,sha256:"768366f8709a7eab62fe6625d31a8d3634b896b97cffd984b0683fa43d7f70ea"},{file:"ultra/left.webp",bytes:1142006,sha256:"f82077f28a797bac33c41bd82ada6d1543e38fd252e7793d6836f59b7ab7b8b8"},{file:"ultra/top.webp",bytes:273470,sha256:"0554c27c1fbf2bb3c8863ba85eb7398ec933afd0d56b20f507b1e16c3c8b64e5"},{file:"ultra/bottom.webp",bytes:1109336,sha256:"dd9392c4ee6b8eeffe245564e8b795e58ffc6e25ea7b788acd6b2620e5c1eaa5"},{file:"ultra/front.webp",bytes:1138446,sha256:"b30aa5f51dcb09e8ed3baf0d8b65aa9f6074b40e82cee04706c51929d0ac4bbd"},{file:"ultra/back.webp",bytes:1145070,sha256:"367b2d7ce13a52ffddadc5747283a0351084d6259cde7f74216e98df6a88b7d3"}],bytes:5955050,gpuBytesRGBA8:402653184},reflection:{size:512,quality:90,files:[{file:"reflection/right.webp",bytes:74596,sha256:"93150b293f26acc261e38ba18c054528d670ffc9bcb7a926eb434f8ccc3ea47e"},{file:"reflection/left.webp",bytes:63222,sha256:"f31a24d86e82ce491446cf4c86250638246c608a713c18091c21e9c6f77b1dc5"},{file:"reflection/top.webp",bytes:33130,sha256:"5d47c7f269c03546d5342424327b387a49c05775134f3052a012014439b8716a"},{file:"reflection/bottom.webp",bytes:127762,sha256:"f8ede241953dca46778be51d48cb527554f1e0a72515ba48377fabbd55a11525"},{file:"reflection/front.webp",bytes:72960,sha256:"aee840575003de1beb5c561d7585c9637ac34d3e9c77d3abae36628e14d97ce9"},{file:"reflection/back.webp",bytes:65468,sha256:"96630e07a0274b0d877b47ffff173dfb3610eae23dcce965f2870861a033af78"}],bytes:436974,gpuBytesRGBA8:6291456}},py={file:"thumbnail.webp",width:1024,height:1024,bytes:291206,sha256:"3fa5306b364478f4b1dc2ac4b00258e646e42565f2049fed18ce6308510d6377",headingDegrees:179,pitchDegrees:3,hfovDegrees:66},Hn={field:uy,tiers:fy,thumbnail:py},my={id:"rotorever-runway",name:"横向跑道飞场",groundY:0,pilot:{x:-9,y:1.8,z:0},lightRay:{x:.4055797876726388,y:-.8191520442889918,z:.40557978767263886},backgroundYaw:0,lighting:{backgroundIntensity:.76,sunColor:"#fffaf3",sunIntensity:1.35,skyColor:"#d3e1f3",groundColor:"#808174",hemisphereIntensity:2,environmentIntensity:.4,shadowOpacity:.68}},gy={preview:{size:256,quality:75,files:[{file:"preview/right.webp",bytes:6456,sha256:"73441863fd0521597100905fafa9525e2dae1d3566cc237e9b3ad799d5da4250"},{file:"preview/left.webp",bytes:6944,sha256:"332f22a9c07a2e4cb0daf1b40c0ab0b3c477a4455ed407d2b762f5ccf06201eb"},{file:"preview/top.webp",bytes:9774,sha256:"b455a1f8bd70575767124ad1a5289a08bd25a6c9b4e77b3df7570fafec9a2b40"},{file:"preview/bottom.webp",bytes:7370,sha256:"2b8e11d774921ce65483f4c31f41b52813b60c7834e3e759f5c5ee9326679314"},{file:"preview/front.webp",bytes:16754,sha256:"8ba476fdc6157b69703af40e1f875d9d8e1d5fee23d8efd0ce72e349718e0287"},{file:"preview/back.webp",bytes:6146,sha256:"9669e180cb01fadb549d737416fa50ac5dcc1434309f0d355122e20681e8e2fe"}],bytes:43108,gpuBytesRGBA8:1572864},low:{size:1024,quality:78,files:[{file:"low/right.webp",bytes:105162,sha256:"07f093f9b90aa8807dee055f6a838e98c3918b962fb88d0bf606212db5430016"},{file:"low/left.webp",bytes:124578,sha256:"d8079021d4d35b025d9cdf4d8d9e9c451e2ee8e4615d550e3db820d2896a37da"},{file:"low/top.webp",bytes:98684,sha256:"ef5ccaa839282e4258fbe0ca06bfd1f2ff1d8f2e776ab142af34c44ef704134a"},{file:"low/bottom.webp",bytes:90808,sha256:"17735724eb900c7a30a392326dce4e6da0f3dc3e6699cb4e2adcbfb8c5236298"},{file:"low/front.webp",bytes:213368,sha256:"9e89ef9cc05c780c4181fd481f97ff6b796855b855dcaad145623515e7f37ca2"},{file:"low/back.webp",bytes:94556,sha256:"b681fd4ddfdd6d2a7555bf03e6735cf06c790b9847a7e41c965bf44d67f6236f"}],bytes:611224,gpuBytesRGBA8:25165824},standard:{size:2048,quality:82,files:[{file:"standard/right.webp",bytes:609054,sha256:"7ac61e1092e43fa799d4b371ae4e8bc7fc01e1ce8aea0ef6fd3f0687f6fc456c"},{file:"standard/left.webp",bytes:610340,sha256:"2191b3adda46a3fe9aa1d2cb85871bc2a692b59b7bfb95c1adfad700778ebb89"},{file:"standard/top.webp",bytes:248652,sha256:"98021b8f6791f2d0e701489ac998b46afbe82d05aa99ce924637d0a836d71bbb"},{file:"standard/bottom.webp",bytes:275328,sha256:"9b09e8ba946935ff50edc6215a8b5c48d2b385d9dbf14f746b36332998c60129"},{file:"standard/front.webp",bytes:449828,sha256:"faf2bafe0bae4c1a1a67ad6bcc0f698fc6698352321e019744afc004f0d351b6"},{file:"standard/back.webp",bytes:574512,sha256:"66f2c6bca53524e0a0782fd25a54e574f8613f8370b3a4d5f6a083d51754863d"}],bytes:2893310,gpuBytesRGBA8:100663296},ultra:{size:4096,quality:74,files:[{file:"ultra/right.webp",bytes:962264,sha256:"47bbd7b22472a775ff304916dfb14e2305124125e0a5cc390f60344807e73a5b"},{file:"ultra/left.webp",bytes:1248288,sha256:"2f24c04ca16ec9a6ce39b295bfc3888a6a17e0ede748b995e525cfbba1697d8e"},{file:"ultra/top.webp",bytes:451098,sha256:"a1291dd17ff54e6e3072862d685afba35e1a3f8d61843ea0e84a9761050fed2d"},{file:"ultra/bottom.webp",bytes:538464,sha256:"6c80cb1bf6de9018dd987a375c232c90658692951930a055796c77b40560ada9"},{file:"ultra/front.webp",bytes:1005870,sha256:"30a0fe30a0a46be1b741e8d5983360c6813399861b83492c183759bd1f638877"},{file:"ultra/back.webp",bytes:876170,sha256:"f71de82ac9e94077350defccbbf05f361f2a3f5e7bef8d4d220f6005f7392d4b"}],bytes:5020984,gpuBytesRGBA8:402653184},reflection:{size:512,quality:90,files:[{file:"reflection/right.webp",bytes:56828,sha256:"9a9e313975172fd1d668f2359ab603db36c4f1499f3989db450e3837c23298dc"},{file:"reflection/left.webp",bytes:58986,sha256:"5962c9a7cb38c235ab4acd0e8f20de8aaac5b45cde1d2e2b80bfedf8a1a1445d"},{file:"reflection/top.webp",bytes:54956,sha256:"f0f79cdae6e089e6806abf443d53e6d652a58deeebc152b45cba35126914dd84"},{file:"reflection/bottom.webp",bytes:76498,sha256:"1ff1be1be605dd851c6690a9995ac33ab54311b9226a9efdb974e0051c4a9396"},{file:"reflection/front.webp",bytes:59492,sha256:"fe1413823b31314a726206345fc61e1db9c65b30d997ba29cfd67312a1a28364"},{file:"reflection/back.webp",bytes:51550,sha256:"f3fe4c49a58cd67ba936564bc08ba9565a52cbfe20fd10cf84a3a7d156d67b4a"}],bytes:350230,gpuBytesRGBA8:6291456}},by={file:"thumbnail.webp",width:1024,height:1024,bytes:213368,sha256:"9e89ef9cc05c780c4181fd481f97ff6b796855b855dcaad145623515e7f37ca2",headingDegrees:93.5,pitchDegrees:3,hfovDegrees:56},Fr={field:my,tiers:gy,thumbnail:by},vy={id:"x5-meadow-20261206",name:"立交草场",groundY:0,pilot:{x:-9,y:1.65,z:0},lightRay:{x:.5713938048432696,y:-.8191520442889918,z:-.04999048033273031},backgroundYaw:0,lighting:{backgroundIntensity:.8,sunColor:"#fffaf0",sunIntensity:2.45,skyColor:"#d2eeff",groundColor:"#5f9668",hemisphereIntensity:1.65,environmentIntensity:.68,shadowOpacity:.7}},xy={preview:{size:256,quality:75,files:[{file:"preview/right.webp",bytes:6548,sha256:"483dc56dbccd45d82c147656abfbf500cf2a7f3e7a5b32727718db9d53c33d51"},{file:"preview/left.webp",bytes:6866,sha256:"2cc8d2b3a01589cbb9465c1b8bc08e7430b1619adc89794a240db8df934c340d"},{file:"preview/top.webp",bytes:2496,sha256:"3007d002509ea67dc4888701209438436102f3791ac5b6239972374b88891c19"},{file:"preview/bottom.webp",bytes:17278,sha256:"54cb19a361faa0dad38183ab4ae80f1232d0d2a6e9df364fe5ac70f50bf8d1bc"},{file:"preview/front.webp",bytes:6770,sha256:"be32ba9cca11fe452f5f47fd776bd853cf5f89a88c78645b6e470000f5a6bcbf"},{file:"preview/back.webp",bytes:7104,sha256:"b5bda54b96c794b92e19487e23f198e4829117d484b2dc8459fbe5826df41b04"}],bytes:47062,gpuBytesRGBA8:1572864},low:{size:1024,quality:78,files:[{file:"low/right.webp",bytes:152560,sha256:"8a5d92e2af349429706f460145e75616ce7754e6fc4755092c36e2e407472093"},{file:"low/left.webp",bytes:161454,sha256:"c20485cc6293afdf78af28cb5fcc0cacf13388bdfc5910ea41961feb6f412497"},{file:"low/top.webp",bytes:25146,sha256:"feb1ca3f08961afc697d325dfd2f4f3fa758e293a8d257356e8820137e78917f"},{file:"low/bottom.webp",bytes:149424,sha256:"d133492584b09fbdf4369aa6196a50b838755a723a825304b4de465d6b21d3be"},{file:"low/front.webp",bytes:153544,sha256:"77c9cb64f763141d728790958ef0583b6fa4e43bec2f5cf7c4b9afbfa0d2b174"},{file:"low/back.webp",bytes:166002,sha256:"515e6a03936085c9ad175b6032a5fbab053cef08e47b89fbd9a9627c5135c42b"}],bytes:808130,gpuBytesRGBA8:25165824},standard:{size:2048,quality:80,files:[{file:"standard/right.webp",bytes:549596,sha256:"846df9508b906d3b94a65f9217fa5b23da60180cfd8430cf4125c445503310fd"},{file:"standard/left.webp",bytes:555336,sha256:"4ad2ebb3fcfd0ec25cc74a45aacc069be003c958aa83080016e498cd6098bf5d"},{file:"standard/top.webp",bytes:62938,sha256:"2c74775452421909eaad3be43df98c5d97a32cdbfe68735413401f7cb1f00b56"},{file:"standard/bottom.webp",bytes:546416,sha256:"4103748a0e73c83ccc9f3b47759a37ca27864c6d484664858e6bd04dfafbef98"},{file:"standard/front.webp",bytes:558998,sha256:"841a9f8b86fa8a738f476e09b9ab030b8ace1cb8da6e0e32cbcdf72b658ca741"},{file:"standard/back.webp",bytes:560894,sha256:"61e270c912b2a6713f592fd048926442f7a3ccbe375adfc222dba0fb93bade05"}],bytes:2834178,gpuBytesRGBA8:100663296},ultra:{size:4096,quality:74,files:[{file:"ultra/right.webp",bytes:1132826,sha256:"df1197c15b712bcdcfa8c065c7c5215af321c839b084793af4a113c34f7bc565"},{file:"ultra/left.webp",bytes:1122804,sha256:"9df705791299138116b4a00e67ddc305a8d7a56414b08ae00956206f00da2f26"},{file:"ultra/top.webp",bytes:159156,sha256:"cd6975ce1cef2baa53b6ee7c1c6a25514e853c1784d72d02f344d0c38ff37fe1"},{file:"ultra/bottom.webp",bytes:1100824,sha256:"19f638576abaa0104d41456464cd046b6a34be42c336b876673c66fc30c28f29"},{file:"ultra/front.webp",bytes:1133658,sha256:"76d6097f050bf4b4b776ceee9c5cb09f6d89e189bca00ac80c4db2b37df42304"},{file:"ultra/back.webp",bytes:1133562,sha256:"4e7a4b461c34c1133e9a942e7f38db25a1e25f54e57253e94661c3e03568bb79"}],bytes:5782830,gpuBytesRGBA8:402653184},reflection:{size:512,quality:90,files:[{file:"reflection/right.webp",bytes:65662,sha256:"e1933b1fddfd997dbe6fbaa9587a583fe9f8f53f77197adfa41ab268543bdc23"},{file:"reflection/left.webp",bytes:65762,sha256:"833c7311177e901b435427089140e1e5f00f544cdcbd3b728b4386e6b8e77836"},{file:"reflection/top.webp",bytes:13232,sha256:"d903848be7f2fc19d4d4300844e6f7804d3b343052bae03847214e79ce2cbcb5"},{file:"reflection/bottom.webp",bytes:141796,sha256:"c0771cb7f3201acfe249fc1b732520106d4fce8e5eca0d56204dcb3ea81087e2"},{file:"reflection/front.webp",bytes:65198,sha256:"2a74a81e11e1bd21cb545c54aabc7cc41028278a2aa74be059e0421713c695e2"},{file:"reflection/back.webp",bytes:67244,sha256:"69bebf3df498ef471b40131f2619287e6be2dd532ca3e038372042c8250d04e3"}],bytes:418894,gpuBytesRGBA8:6291456}},yy={file:"thumbnail.webp",width:640,height:960,bytes:85260,sha256:"b1229851550be882f2abb68adc45289cd5f7038600bf2e06839c12680b6b1d7a",headingDegrees:90,pitchDegrees:5,hfovDegrees:42},Nr={field:vy,tiers:xy,thumbnail:yy},Sy={kind:"procedural",field:{id:"roto-meadow",name:p("m0120"),groundY:0,pilot:{x:-10,y:1.8,z:0},lightRay:{x:-.36,y:-.65,z:.67},backgroundYaw:0,lighting:{sunColor:"#fff0d6",sunIntensity:3.1,skyColor:"#c5ddeb",groundColor:"#6c6940",hemisphereIntensity:.65,environmentIntensity:.55,shadowOpacity:.72}},tag:p("m0121"),description:p("m0122"),thumbnail:{file:"ui/fields/meadow.webp",width:640,height:960,bytes:76004,sha256:"f2527ec6454dabeaa690561b054ae7e3a356f1245f54faff5bdc519577e1891f"},tiers:{preview:{size:0,bytes:0,files:[]},standard:{size:0,bytes:0,files:[]}}},an=(location.search.includes("demo=1")?[{field:{...Hn.field,name:p("field.club")},tiers:Hn.tiers,thumbnail:Hn.thumbnail,tag:p("m0123"),description:p("m0124")},{field:{...Fr.field,name:p("field.runway")},tiers:Fr.tiers,thumbnail:Fr.thumbnail,tag:p("m0125"),description:p("m0126")},Sy,{field:{...Nr.field,name:p("field.x5")},tiers:Nr.tiers,thumbnail:Nr.thumbnail,tag:p("m0129"),description:p("m0130")}].slice(0,1):[{field:{...Hn.field,name:p("field.club")},tiers:Hn.tiers,thumbnail:Hn.thumbnail,tag:p("m0123"),description:p("m0124")},{field:{...Fr.field,name:p("field.runway")},tiers:Fr.tiers,thumbnail:Fr.thumbnail,tag:p("m0125"),description:p("m0126")},Sy,{field:{...Nr.field,name:p("field.x5")},tiers:Nr.tiers,thumbnail:Nr.thumbnail,tag:p("m0129"),description:p("m0130")}]),Ft=an[0],Bl=n=>Object.values(n.tiers).flatMap(e=>e?e.files:[]),Ts=n=>Object.values(n.tiers).reduce((e,t)=>e+(t?t.bytes:0),0),ai=Object.freeze({...Hn.field,name:p("field.club"),pilot:Object.freeze(Hn.field.pilot),lightRay:Object.freeze(Hn.field.lightRay),lighting:Object.freeze(Hn.field.lighting)});function wy(n,e,t=Ft){const i=e.endsWith("/")?e:`${e}/`,a=t.tiers[n];if(!a)throw new Error(p("m0101"));return a.files.map(s=>`${i}environments/${t.field.id}/${s.file}`)}function _y(n,e){const t=e.endsWith("/")?e:`${e}/`;return n.kind==="procedural"?`${t}${n.thumbnail.file}`:`${t}environments/${n.field.id}/${n.thumbnail.file}?v=${n.thumbnail.sha256}`}const iu="roto.simulator.v1",nu=20,au=100,Eo=5,Wo=()=>({version:1,crashDamage:!0,quickReset:!1,simulationSpeed:100});function $o(n,e=100){if(typeof n!="number"||!Number.isFinite(n))return e;const t=Math.max(nu,Math.min(au,n));return Math.round(t/Eo)*Eo}function My(n){const e=Wo();if(!n||typeof n!="object"||Array.isArray(n))return e;const t=n;return typeof t.crashDamage=="boolean"&&(e.crashDamage=t.crashDamage),typeof t.quickReset=="boolean"&&(e.quickReset=t.quickReset),e.simulationSpeed=$o(t.simulationSpeed,e.simulationSpeed),e}function Ey(n){try{const e=n==null?void 0:n.getItem(iu);if(e)return My(JSON.parse(e))}catch{}return Wo()}function ds(n,e){try{if(!n)return!1;const t={version:1,crashDamage:!!e.crashDamage,quickReset:!!e.quickReset,simulationSpeed:$o(e.simulationSpeed)};return n.setItem(iu,JSON.stringify(t)),!0}catch{return!1}}function ua(n){var s;const e=Number(n.min)||0,t=Number(n.max)||100,i=Number(n.value)||0,a=t>e?(i-e)/(t-e)*100:0;(s=n.parentElement)==null||s.style.setProperty("--range-fill",`${Math.max(0,Math.min(100,a)).toFixed(2)}%`)}function Ty(n,e,t,i){n.innerHTML=`
    <div class="sim-settings-caption">
      <span>${p("m0401")} <small>${p("m0402")}</small></span>
      <button type="button" class="text-button sim-reset-btn" data-action="reset-sim">${p("m0026")}</button>
    </div>
    <div class="sim-settings-list">
      <label class="sim-setting-card" for="sim-crash-damage">
        <span class="sim-setting-info">
          <span class="sim-setting-title"><strong>${p("simulator.crashDamage")}</strong><small>CRASH DAMAGE</small></span>
          <span class="sim-setting-desc">${p("simulator.crashDamageDesc")}</span>
        </span>
        <input type="checkbox" id="sim-crash-damage" ${e.crashDamage?"checked":""}>
      </label>
      <label class="sim-setting-card" for="sim-quick-reset">
        <span class="sim-setting-info">
          <span class="sim-setting-title"><strong>${p("m0403")}</strong><small>FAST SPOOL-UP</small></span>
          <span class="sim-setting-desc">${p("m0404")}</span>
        </span>
        <input type="checkbox" id="sim-quick-reset" ${e.quickReset?"checked":""}>
      </label>
      <div class="sim-setting-card is-slider">
        <label class="sim-setting-info" for="sim-speed">
          <span class="sim-setting-title"><strong>${p("m0405")}</strong><small>SIM SPEED</small></span>
          <span class="sim-setting-desc">${p("m0406")}</span>
        </label>
        <div class="sim-slider-wrap">
          <div class="sim-range-box">
            <input type="range" id="sim-speed" min="${nu}" max="${au}" step="${Eo}" value="${e.simulationSpeed}" aria-label="${p("m0407")}">
          </div>
          <output for="sim-speed" id="sim-speed-value">${e.simulationSpeed}%</output>
        </div>
      </div>
    </div>`;const a=n.querySelector("#sim-crash-damage"),s=n.querySelector("#sim-quick-reset"),r=n.querySelector("#sim-speed"),o=n.querySelector("#sim-speed-value"),c=n.querySelector('[data-action="reset-sim"]'),l=()=>{a.checked=e.crashDamage,s.checked=e.quickReset,r.value=String(e.simulationSpeed),o.textContent=`${e.simulationSpeed}%`,o.classList.toggle("is-accent",e.simulationSpeed<100),ua(r)};l(),a.onchange=()=>{e.crashDamage=a.checked,ds(t,e),i==null||i(e)},s.onchange=()=>{e.quickReset=s.checked,ds(t,e),i==null||i(e)},r.oninput=()=>{e.simulationSpeed=$o(r.valueAsNumber),l(),ds(t,e),i==null||i(e)},c.onclick=()=>{Object.assign(e,Wo()),l(),ds(t,e),i==null||i(e)}}const su="roto.camera.v1",ru=["default","steady","custom"],Ay={default:p("m0076"),steady:p("m0077"),custom:p("m0078")},Ry={default:p("m0079"),steady:p("m0080"),custom:p("m0081")},Cy={default:{horizontalTime:0,verticalTime:.1,horizontalZone:0,verticalZone:0,horizontalLimit:0,verticalLimit:.35},steady:{horizontalTime:.12,verticalTime:.12,horizontalZone:.04,verticalZone:.03,horizontalLimit:.45,verticalLimit:.35}},Ja=()=>({version:2,mode:"default",fov:30,horizontalTolerance:50,verticalTolerance:50});function Un(n,e=50){return typeof n=="number"&&Number.isFinite(n)?Math.round(Math.max(0,Math.min(100,n))/5)*5:e}function Gl(n){if(n.mode!=="custom")return Cy[n.mode];const e=n.horizontalTolerance/50,t=n.verticalTolerance/50;return{horizontalTime:.12*e,verticalTime:.12*t,horizontalZone:.04*e,verticalZone:.03*t,horizontalLimit:e<=1?.45*e:.45+.15*(e-1),verticalLimit:t<=1?.35*t:.35+.1*(t-1)}}function Za(n){const e=Ja();if(!n||typeof n!="object"||Array.isArray(n))return e;const t=n;if(t.version===1){const i=Un(t.ease);(t.mode==="balanced"&&i!==50||t.mode==="steady")&&(e.mode="custom",e.horizontalTolerance=Un(i*(t.mode==="steady"?.22/.12:1)),e.verticalTolerance=Un(i*(t.mode==="steady"?.2/.12:1)))}else ru.includes(t.mode)&&(e.mode=t.mode),e.horizontalTolerance=Un(t.horizontalTolerance),e.verticalTolerance=Un(t.verticalTolerance);return typeof t.fov=="number"&&Number.isFinite(t.fov)&&(e.fov=Math.round(Math.max(20,Math.min(65,t.fov)))),e}function Py(n){try{return Za(JSON.parse((n==null?void 0:n.getItem(su))??"null"))}catch{return Ja()}}function Hl(n,e){try{return n?(n.setItem(su,JSON.stringify(Za(e))),!0):!1}catch{return!1}}function Ly(n,e,t,i){n.innerHTML=`
    <div class="sim-settings-caption"><span>${p("m0087")} <small>${p("m0088")}</small></span><button type="button" class="text-button sim-reset-btn" data-action="reset-camera">${p("m0026")}</button></div>
    <div class="sim-settings-list">
      <div class="sim-setting-card">
        <label class="sim-setting-info" for="camera-mode"><span class="sim-setting-title"><strong>${p("m0089")}</strong><small>TRACKING</small></span><span class="sim-setting-desc" id="camera-mode-description"></span></label>
        <select id="camera-mode" class="sim-select" aria-label="${p("m0090")}">${ru.map(h=>`<option value="${h}">${Ay[h]}</option>`).join("")}</select>
      </div>
      <div class="camera-custom-controls" role="group" aria-label="${p("m0091")}" hidden>
        ${["horizontal","vertical"].map(h=>{const u=h==="horizontal"?p("m0082"):p("m0083");return`<div class="sim-setting-card is-slider">
            <label class="sim-setting-info" for="camera-${h}"><span class="sim-setting-title"><strong>${u}</strong><small>${h.toUpperCase()}</small></span><span class="sim-setting-desc">${p("m0086",{v3:h==="horizontal"?p("m0084"):p("m0085")})}</span></label>
            <div class="sim-slider-wrap"><div class="sim-range-box"><input type="range" id="camera-${h}" min="0" max="100" step="5" aria-label="${u}"></div><output for="camera-${h}" id="camera-${h}-value"></output></div>
          </div>`}).join("")}
      </div>
      <div class="sim-setting-card is-slider">
        <label class="sim-setting-info" for="camera-fov"><span class="sim-setting-title"><strong>${p("m0092")}</strong><small>FIELD OF VIEW</small></span><span class="sim-setting-desc">${p("m0093")}</span></label>
        <div class="sim-slider-wrap"><div class="sim-range-box"><input type="range" id="camera-fov" min="20" max="65" step="1" aria-label="${p("m0094")}"></div><output for="camera-fov" id="camera-fov-value"></output></div>
      </div>
    </div>`;const a=n.querySelector("#camera-mode"),s=n.querySelector("#camera-fov"),r=n.querySelector("#camera-horizontal"),o=n.querySelector("#camera-vertical"),c=n.querySelector(".camera-custom-controls"),l=()=>{a.value=e.mode,s.value=String(e.fov),n.querySelector("#camera-mode-description").textContent=Ry[e.mode],n.querySelector("#camera-fov-value").textContent=`${e.fov}°`,ua(s),c.hidden=e.mode!=="custom";for(const[h,u,m]of[["horizontal",r,e.horizontalTolerance],["vertical",o,e.verticalTolerance]])u.value=String(m),u.disabled=c.hidden,n.querySelector(`#camera-${h}-value`).textContent=`${m}%`,ua(u)},d=()=>{l(),Hl(t,e),i(e)};a.onchange=()=>{e.mode=Za({mode:a.value}).mode,d()},s.oninput=()=>{e.fov=Za({fov:s.valueAsNumber}).fov,d()},r.oninput=()=>{e.horizontalTolerance=Un(r.valueAsNumber),d()},o.oninput=()=>{e.verticalTolerance=Un(o.valueAsNumber),d()},n.querySelector('[data-action="reset-camera"]').onclick=()=>{Object.assign(e,Ja()),l(),Hl(t,e),i(e,!0)},l()}const Dy=ai.pilot,hs=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ra=(n,e,t)=>Math.max(e-t,Math.min(e+t,n)),ea=Math.PI/180,Oi={nearSpeed:45*ea,returnSpeed:300*ea,nearAcceleration:180*ea,returnAcceleration:1200*ea,nearTime:.3,returnTime:.12,pitchTime:.1};function Ur(n,e,t,i,a){if(!a)return t;if(i<=0)return n;const s=(t-e)/i;return t-s*a+(n-e+s*a)*Math.exp(-i/a)}class ky{constructor(e=Ja()){f(this,"camera",new ln(30,1,.05,800));f(this,"target",new Z);f(this,"elevation",null);f(this,"previousElevation",0);f(this,"azimuth",0);f(this,"previousAzimuth",0);f(this,"bearing",0);f(this,"overhead",!1);f(this,"returning",!1);f(this,"yawVelocity",0);f(this,"previousRelative",new Z);f(this,"hasPreviousRelative",!1);f(this,"eye",Dy);f(this,"settings",Ja());f(this,"trackingProfile",Gl(this.settings));this.configure(e)}configure(e){const t=Za(e);t.fov!==this.settings.fov&&(this.camera.fov=t.fov,this.camera.updateProjectionMatrix()),this.settings=t,this.trackingProfile=Gl(t),this.elevation!==null&&(this.previousAzimuth=this.azimuth,this.previousElevation=this.elevation)}setPilot(e){this.eye=e,this.reset()}get trackingState(){return this.overhead?"overhead":this.returning?"returning":"tracking"}track(e,t=1/60){const i=this.eye;this.camera.position.set(i.x,i.y,i.z),this.camera.up.set(0,1,0);const a=e.x-i.x,s=e.y-i.y,r=e.z-i.z,o=Math.hypot(a,r);if(!Number.isFinite(o+s)||Math.hypot(o,s)<1e-6)return;o>1e-6&&(this.bearing=Math.atan2(a,-r));const c=Math.atan2(s,o),l=this.trackingProfile,d=Math.tan(this.camera.fov*Math.PI/360),h=d*this.camera.aspect,u=this.azimuth+hs(this.bearing-this.azimuth),m=Number.isFinite(t)?Math.max(0,Math.min(t,.05)):0,v=Math.atan(d*Math.min(1,this.camera.aspect)),_=Math.min(14*ea,v*.7),g=Math.min(22*ea,v*1.05),b=Math.atan2(o,s);let E=!1;if(this.hasPreviousRelative&&s>0&&this.previousRelative.y>0&&t>0&&t<=.25){const y=this.previousRelative,S=a-y.x,A=r-y.z,w=Math.max(0,Math.min(1,-(y.x*S+y.z*A)/Math.max(1e-12,S*S+A*A)));E=Math.atan2(Math.hypot(y.x+S*w,y.z+A*w),y.y+(s-y.y)*w)<_}if(this.previousRelative.set(a,s,r),this.hasPreviousRelative=!0,b<(this.overhead?g:_)||E?(!this.overhead&&!this.returning&&(this.yawVelocity=0),this.overhead=!0,this.returning=!1):this.overhead&&(this.overhead=!1,this.returning=!0),this.elevation===null)this.azimuth=u,this.elevation=Math.min(Math.PI/2-.001,c),this.previousAzimuth=this.azimuth,this.previousElevation=this.elevation;else if(this.overhead||this.returning){this.followOverheadHeading(m,Math.min(1,b/Math.max(g,1e-6)));const y=Math.min(Math.PI/2-.001,c);this.elevation=Ur(this.elevation,this.previousElevation,y,m,Oi.pitchTime),this.previousElevation=y,this.previousAzimuth=this.azimuth,this.returning&&Math.abs(hs(this.bearing-this.azimuth))<.003&&Math.abs(this.yawVelocity)<.03&&Math.abs(this.elevation-c)<.003&&(this.returning=!1)}else if(!Number.isFinite(t)||t>.25)this.azimuth=this.previousAzimuth=u,this.elevation=this.previousElevation=c;else{const y=this.azimuth+hs(this.previousAzimuth-this.azimuth),S=Ra(y,u,Math.atan(l.horizontalZone*h)),A=Ra(this.previousElevation,c,Math.atan(l.verticalZone*d));this.azimuth=Ur(this.azimuth,y,S,t,l.horizontalTime),this.elevation=Ur(this.elevation,this.previousElevation,A,t,l.verticalTime),this.previousAzimuth=S,this.previousElevation=A,this.azimuth=Ra(this.azimuth,u,Math.atan(l.horizontalLimit*h)),this.elevation=Ra(this.elevation,c,Math.atan(l.verticalLimit*d))}const x=Math.max(1e-8,Math.cos(this.elevation));this.target.set(i.x+Math.sin(this.azimuth)*x,i.y+Math.sin(this.elevation),i.z-Math.cos(this.azimuth)*x),this.camera.lookAt(this.target)}followOverheadHeading(e,t){const i=t*t,a=Oi.nearSpeed+(Oi.returnSpeed-Oi.nearSpeed)*i,s=Oi.nearAcceleration+(Oi.returnAcceleration-Oi.nearAcceleration)*i,r=Oi.nearTime+(Oi.returnTime-Oi.nearTime)*i,o=Math.max(1,Math.ceil(e*120)),c=e/o;for(let l=0;l<o;l++){let d=hs(this.bearing-this.azimuth);Math.abs(d)>Math.PI-.2&&d*this.yawVelocity<0&&Math.abs(this.yawVelocity)>.01&&(d-=Math.sign(d)*2*Math.PI);const h=Math.sign(d)*Math.min(a,Math.abs(d)/r,Math.sqrt(2*s*Math.abs(d)));this.yawVelocity=Ra(h,this.yawVelocity,s*c);const u=this.yawVelocity*c;Math.sign(u)===Math.sign(d)&&Math.abs(u)>Math.abs(d)?(this.azimuth+=d,this.yawVelocity=0):this.azimuth+=u}}clearTracking(){this.elevation=null,this.overhead=this.returning=this.hasPreviousRelative=!1,this.yawVelocity=0}snap(e){this.clearTracking(),this.track(e,0)}zoom(e){this.camera.fov=Math.max(20,Math.min(65,this.camera.fov+e)),this.camera.updateProjectionMatrix()}reset(){this.clearTracking(),this.camera.fov=this.settings.fov,this.camera.updateProjectionMatrix()}}const zl=new Z(0,1,0);class Iy{constructor(){f(this,"origin",new Zt);f(this,"forward",new Z);f(this,"camera",new ln(70,1,.05,800));f(this,"viewer",new ln);f(this,"focalPixels",0);f(this,"align",!0);this.origin.add(this.camera)}recenter(){this.align=!0}track(e,t,i){const{position:a,orientation:s}=e,{origin:r,viewer:o}=this;if(o.quaternion.set(s.x,s.y,s.z,s.w),o.position.set(a.x,a.y,a.z),this.align){const c=this.forward.set(0,0,-1).applyQuaternion(o.quaternion);c.x*c.x+c.z*c.z<1e-6&&c.set(1,0,0).applyQuaternion(o.quaternion).crossVectors(zl,c);const l=Math.atan2(-t.x,-t.z)-Math.atan2(c.x,c.z);r.quaternion.setFromAxisAngle(zl,l),r.position.copy(o.position).applyQuaternion(r.quaternion).negate(),r.position.x+=t.x,r.position.y=i??t.y-a.y,r.position.z+=t.z,r.updateMatrixWorld(!0),this.align=!1}o.position.applyMatrix4(r.matrixWorld),o.quaternion.premultiply(r.quaternion),o.updateMatrixWorld()}update(e,t,i,a,s){this.track(t,i,s),this.camera.far=a,e.updateCamera(this.camera),this.viewer.projectionMatrix.copy(this.camera.projectionMatrix);const r=e.getCamera().cameras[0];this.focalPixels=r.viewport.w*r.projectionMatrix.elements[5]*.5}}class ou{constructor(){f(this,"caster")}get mesh(){return this.caster}setAircraft(e,t,i,a=!0){this.caster&&(t.remove(this.caster),this.caster.geometry.dispose(),this.caster.material.dispose()),t.updateWorldMatrix(!0,!0);const s=t.matrixWorld.clone().invert(),r=[];e.traverse(l=>{if(!(l instanceof et))return;const d=/^(MainBlade|TailBlade|Hauptrotorblatt|Heckrotorbla)/.test(l.name);if(l.receiveShadow=i.selfShadow&&!d,l.castShadow=!1,d)return;if((Array.isArray(l.material)?l.material:[l.material]).some(v=>v.alphaTest>0)){l.castShadow=a;return}const u=!i.selfShadow&&l.userData.qualityShadowGeometry instanceof ni?l.userData.qualityShadowGeometry:l.geometry,m=new ni;m.setAttribute("position",u.getAttribute("position").clone()),u.index&&m.setIndex(u.index.clone()),m.applyMatrix4(new zt().multiplyMatrices(s,l.matrixWorld)),r.push(m.index?m.toNonIndexed():m),m.index&&m.dispose()});const o=mx(r);if(r.forEach(l=>l.dispose()),!o)return;const c=new et(o,new Di({colorWrite:!1,depthWrite:!1}));c.name="Batched aircraft shadow",c.castShadow=a,c.frustumCulled=!1,t.add(c),this.caster=c}dispose(){this.caster&&(this.caster.removeFromParent(),this.caster.geometry.dispose(),this.caster.material.dispose(),this.caster=void 0)}}const Fy="rotorever-fields-v1";class Ny{constructor(e,t={}){f(this,"openCache");f(this,"fetchAsset");f(this,"downloads",new Map);f(this,"offlineRead");f(this,"offlineSave");f(this,"base");this.base=e,this.openCache=t.openCache??(()=>caches.open(Fy)),this.fetchAsset=t.fetch??((...i)=>fetch(...i)),this.offlineRead=t.offlineRead??zo,this.offlineSave=t.offlineSave??Ih}key(e,t){return`${this.base.endsWith("/")?this.base:`${this.base}/`}environments/${e.field.id}/${t.file}?v=${t.sha256}`}async cached(e,t,i){var o;const a=this.key(t,i),s=await this.offlineRead(a);if(s.managed)return{managed:!0,blob:await((o=s.response)==null?void 0:o.blob())};const r=await(e==null?void 0:e.match(a));if(r){const c=await r.arrayBuffer(),l=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",c)),d=>d.toString(16).padStart(2,"0")).join("");if(r.ok&&c.byteLength===i.bytes&&l===i.sha256)return{managed:!1,blob:new Blob([c],{type:"image/webp"})};await(e==null?void 0:e.delete(a))}return{managed:!1,blob:void 0}}async isCached(e){if(e.kind==="procedural")return!0;try{const t=await this.openCache().catch(()=>{});return(await Promise.all([...e.tiers.preview.files,...e.tiers.standard.files].map(a=>this.cached(t,e,a)))).every(a=>!!a.blob)}catch{return!1}}async asset(e,t,i,a){let s;try{s=await this.openCache()}catch{if(s=void 0,a)throw new Error(p("m0095"))}const r=await this.cached(s,e,t);if(r.blob)return r.blob;if(!i)throw new Error(p("m0096"));let o;try{o=await this.fetchAsset(this.key(e,t))}catch{throw new Error(p("m0097"))}if(!o.ok)throw new Error(p("m0097"));const c=await o.arrayBuffer(),l=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",c)),h=>h.toString(16).padStart(2,"0")).join("");if(c.byteLength!==t.bytes||l!==t.sha256)throw new Error(p("m0098"));const d=new Blob([c],{type:"image/webp"});if(r.managed){if(!await this.offlineSave(this.key(e,t),new Response(d))&&a)throw new Error(p("m0099"))}else if(s)try{await s.put(this.key(e,t),new Response(d))}catch{if(a)throw new Error(p("m0099"))}return d}download(e,t=()=>{}){if(e.kind==="procedural")return t(0,0),Promise.resolve();es();const i=this.downloads.get(e.field.id);if(i)return i;const s=(async()=>{const r=Bl(e);let o=0,c=0;t(0,Ts(e));const d=(await Promise.allSettled(Array.from({length:3},async()=>{for(;o<r.length;){const h=r[o++];await this.asset(e,h,!0,!0),c+=h.bytes,t(c,Ts(e))}}))).find(h=>h.status==="rejected");if((d==null?void 0:d.status)==="rejected")throw d.reason;if(!await this.isCached(e))throw new Error(p("m0100"))})().finally(()=>this.downloads.delete(e.field.id));return this.downloads.set(e.field.id,s),s}async prune(e){var t;try{const i=await this.openCache();if(!i.keys)return 0;const a=((t=globalThis.location)==null?void 0:t.href)??"http://local/",s=new URL(`${this.base.endsWith("/")?this.base:`${this.base}/`}environments/`,a).href,r=l=>{const d=new URL(l,a);return d.pathname+d.search},o=new Set(e.flatMap(l=>Bl(l).map(d=>r(this.key(l,d)))));let c=0;for(const l of await i.keys())new URL(l.url,a).href.startsWith(s)&&!o.has(r(l.url))&&await i.delete(l)&&c++;return c}catch{return 0}}source(e,t){const i=Ts(e);let a=0;return async s=>{const r=e.tiers[s];if(!r)throw new Error(p("m0101"));const c=(await Promise.all(r.files.map(async l=>{const d=await this.asset(e,l,e===Ft,!1);return a+=l.bytes,t==null||t(Math.min(a,i),i),d}))).map(l=>URL.createObjectURL(l));return{urls:c,release:()=>c.forEach(l=>URL.revokeObjectURL(l))}}}}function Uy(n,e){return async t=>({urls:wy(t,e,n),release(){}})}function Oy(){const t=new ga(2048,2048,32,32),i=t.getAttribute("position");for(let a=0;a<i.count;a++){const s=i.getX(a),r=i.getY(a);Math.abs(s)===1024&&i.setX(a,Math.sign(s)*5e4),Math.abs(r)===1024&&i.setY(a,Math.sign(r)*5e4)}return t.rotateX(-Math.PI/2),t}class By extends et{constructor(){super(new wn(1,1,1),new ci({name:"VR projected panorama",side:oi,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{panorama:{value:null},intensity:{value:1},cubeAxes:{value:new gt},sourceEye:{value:new Z},groundY:{value:0}},vertexShader:`
        varying vec3 vRay;
        void main() {
          vRay = position;
          vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
          gl_Position = clip.xyww;
        }
      `,fragmentShader:`
        uniform samplerCube panorama;
        uniform float intensity;
        uniform mat3 cubeAxes;
        uniform vec3 sourceEye;
        uniform float groundY;
        varying vec3 vRay;
        void main() {
          vec3 ray = normalize(vRay);
          // Ground hit = eye + ray * t. Sample from the original capture
          // point to that hit, scaled by 1/t so the horizon stays finite.
          float invT = max(-ray.y, 0.0) / max(cameraPosition.y - groundY, 0.01);
          // Full stereo through the launch area. Keep distant trees and sky fixed.
          float weight = smoothstep(1.0 / 60.0, 1.0 / 18.0, invT);
          vec3 lookup = ray + (cameraPosition - sourceEye) * (invT * weight);
          gl_FragColor = textureCube(panorama, cubeAxes * lookup);
          gl_FragColor.rgb *= intensity;
          #include <colorspace_fragment>
        }
      `})),this.name="VR projected panorama",this.frustumCulled=!1,this.renderOrder=-101,this.visible=!1}configure(e,t){const i=this.material.uniforms;i.panorama.value=t,i.intensity.value=e.lighting.backgroundIntensity??1,i.sourceEye.value.copy(e.pilot),i.groundY.value=e.groundY,i.cubeAxes.value.setFromMatrix4(new zt().makeRotationY(-e.backgroundYaw)).premultiply(new gt().set(-1,0,0,0,1,0,0,0,1))}dispose(){this.geometry.dispose(),this.material.dispose()}}const To=["low","medium","high","ultra"],Vl={low:p("m0314"),medium:p("m0315"),high:p("m0316"),ultra:p("m0317")},Wt={low:{resolutionScale:75,maxPixels:21e5,panorama:"low",shadowSize:512,selfShadow:!1,contactHardening:!1,anisotropy:2,environmentSize:256,material:0,rotor:0,bloom:!1},medium:{resolutionScale:100,maxPixels:37e5,panorama:"standard",shadowSize:1024,selfShadow:!1,contactHardening:!1,anisotropy:4,environmentSize:256,material:1,rotor:1,bloom:!1},high:{resolutionScale:100,maxPixels:83e5,panorama:"standard",shadowSize:2048,selfShadow:!0,contactHardening:!1,anisotropy:8,environmentSize:512,material:2,rotor:2,bloom:!1},ultra:{resolutionScale:125,maxPixels:13e6,panorama:"ultra",shadowSize:2048,selfShadow:!0,contactHardening:!0,anisotropy:16,environmentSize:512,material:3,rotor:3,bloom:!0}},Us=n=>To.includes(n);function Gy(n,e,t,i){return Math.max(0,n)*Math.max(1,i)/(Math.max(.01,e)*Math.tan(t*Math.PI/360))}const Hy=`
float getShadow(sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity,
    float shadowBias, float shadowRadius, vec4 shadowCoord) {
  vec3 q = shadowCoord.xyz / shadowCoord.w;
  q.z += shadowBias;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  vec2 texel = 1.0 / shadowMapSize;
  float blockers = 0.0, depthSum = 0.0;
  // Fixed light-space pattern avoids screen-space noise crawling as the view turns.
  for (int i = 0; i < 12; i++) {
    float a = float(i) * 2.39996323;
    vec2 d = vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / 12.0);
    float z = texture2D(shadowMap, q.xy + d * texel * max(2.0, shadowRadius)).r;
    if (z < q.z) { depthSum += z; blockers += 1.0; }
  }
  if (blockers < 0.5) return 1.0;
  float separation = max(0.0, q.z - depthSum / blockers) * uShadowDepthRange;
  // Sun angular radius, scaled to the 3.2 m orthographic shadow window.
  float radius = clamp(separation * 0.00465 / 3.2 * shadowMapSize.x, 0.8, 28.0);
  float light = 0.0;
  for (int i = 0; i < 24; i++) {
    float a = float(i) * 2.39996323;
    vec2 d = vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / 24.0);
    float z = texture2D(shadowMap, q.xy + d * texel * radius).r;
    light += step(q.z, z);
  }
  return mix(1.0, light / 24.0, shadowIntensity);
}
`;function cu(){var r;const n=ct.shadowmap_pars_fragment,t=((r=[...n.matchAll(/float\s+getShadow\s*\(\s*sampler2D\s+shadowMap/g)].at(-1))==null?void 0:r.index)??-1;if(t<0)throw new Error("Unsupported shadow shader version");let a=n.indexOf("{",t)+1,s=1;for(;a<n.length&&s;a++)n[a]==="{"&&s++,n[a]==="}"&&s--;if(s)throw new Error("Incomplete shadow shader");return`uniform float uShadowDepthRange;
`+n.slice(0,t)+Hy+n.slice(a)}class ql{constructor(e,t,i=Wt.medium){f(this,"sun",new Va(ai.lighting.sunColor,ai.lighting.sunIntensity));f(this,"quality","loading");f(this,"texture");f(this,"panorama",new By);f(this,"group",new Zt);f(this,"aircraftShadow",new ou);f(this,"receiverMaterial",new Jp({color:527378,opacity:ai.lighting.shadowOpacity,depthWrite:!1}));f(this,"scene");f(this,"renderer");f(this,"generation",0);f(this,"active",Ft);f(this,"sunRay",new Z(ai.lightRay.x,ai.lightRay.y,ai.lightRay.z).normalize());f(this,"hemisphere",new Nh);f(this,"environment");f(this,"ground",[]);f(this,"profile");f(this,"requestedMap",Ft);f(this,"source");f(this,"shadowDepthRange",{value:40});f(this,"environmentSize",0);this.profile=i,this.scene=e,this.renderer=t,e.fog=null,e.background=new dt(11125980),e.backgroundRotation.y=ai.backgroundYaw,e.environmentRotation.y=ai.backgroundYaw,this.group.name="Panoramic field",this.group.add(this.hemisphere,this.sun,this.sun.target,this.panorama),e.add(this.group),t.shadowMap.enabled=!0,t.shadowMap.type=zn,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);const a=this.sun.shadow.camera;a.left=a.bottom=-1.6,a.right=a.top=1.6,a.near=.1,a.far=40,this.sun.shadow.bias=-15e-6,this.sun.shadow.normalBias=.001,this.sun.shadow.radius=1.5;const s=Oy(),r=new et(s,new Di({colorWrite:!1}));r.name="Photofield ground depth",r.position.y=ai.groundY,r.renderOrder=-100,r.frustumCulled=!1;const o=new et(s,this.receiverMaterial);o.name="Photofield ground shadow",o.position.y=ai.groundY,o.receiveShadow=!0,o.frustumCulled=!1,this.group.add(r,o),this.ground=[r,o],this.configure(Ft),this.configureQuality()}get lightingDirection(){return this.sunRay}get ambientIntensity(){return this.hemisphere.intensity}get currentProfile(){return this.profile}configure(e){this.active=e;const{field:t}=e,{lighting:i}=t;this.sunRay.set(t.lightRay.x,t.lightRay.y,t.lightRay.z).normalize(),this.sun.color.set(i.sunColor),this.sun.intensity=i.sunIntensity,this.hemisphere.color.set(i.skyColor),this.hemisphere.groundColor.set(i.groundColor),this.hemisphere.intensity=i.hemisphereIntensity,this.receiverMaterial.opacity=i.shadowOpacity,this.ground.forEach(a=>{a.position.set(t.pilot.x,t.groundY,t.pilot.z)}),this.scene.backgroundRotation.y=this.scene.environmentRotation.y=t.backgroundYaw,this.scene.backgroundIntensity=i.backgroundIntensity??1,this.scene.environmentIntensity=i.environmentIntensity}configureQuality(){var i,a;const e=this.profile,t=Math.min(e.shadowSize,((i=this.renderer.capabilities)==null?void 0:i.maxTextureSize)??e.shadowSize);this.renderer.shadowMap.type=e.contactHardening?Uh:zn,(this.sun.shadow.mapSize.x!==t||this.sun.shadow.map)&&((a=this.sun.shadow.map)==null||a.dispose(),this.sun.shadow.map=null,this.sun.shadow.mapSize.set(t,t)),this.sun.shadow.needsUpdate=!0,this.receiverMaterial.onBeforeCompile=s=>{this.profile.contactHardening&&(s.uniforms.uShadowDepthRange=this.shadowDepthRange,s.fragmentShader=s.fragmentShader.replace("#include <shadowmap_pars_fragment>",cu()))},this.receiverMaterial.customProgramCacheKey=()=>`field-shadow-${this.profile.contactHardening}`,this.receiverMaterial.needsUpdate=!0}async setQuality(e){if(e===this.profile)return;const t=e.panorama!==this.profile.panorama||e.environmentSize!==this.profile.environmentSize;this.profile=e,this.configureQuality(),t&&this.source&&await this.load(this.requestedMap,this.source)}async load(e=Ft,t=Uy(e,"/ftr-ipad-9x4k2/FlighTR/")){var d;this.requestedMap=e,this.source=t;const i=++this.generation,a=this.profile;let s=!!(this.texture&&this.active.field.id===e.field.id);const r=async h=>{const u=await t(h);let m;try{m=await new Zp().loadAsync(u.urls)}finally{u.release()}if(i!==this.generation){m.dispose();return}return m.name=`${e.field.name} ${h}`,m.colorSpace=_i,m.generateMipmaps=!1,m.minFilter=$t,m},o=(h,u)=>{const m=new Go(h.images.map(v=>{const _=document.createElement("canvas");_.width=_.height=u;const g=_.getContext("2d");if(!g)throw new Error(p("m0698"));return g.drawImage(v,0,0,u,u),_}));return m.colorSpace=_i,m.generateMipmaps=!1,m.minFilter=$t,m.needsUpdate=!0,m},c=h=>{var m,v;const u=new Ns(this.renderer);try{const _=u.fromCubemap(h);this.scene.environment=_.texture,(m=this.environment)==null||m.dispose(),this.environment=_,this.environmentSize=((v=h.images[0])==null?void 0:v.width)??0}finally{u.dispose()}},l=(h,u)=>{var v;s||(this.configure(e),this.scene.environment=null,(v=this.environment)==null||v.dispose(),this.environment=void 0,this.environmentSize=0);const m=this.texture;this.texture=h,this.quality=u,this.panorama.configure(e.field,h),this.syncBackground(),s=!0,m==null||m.dispose()};try{const h=await r("preview");if(h){const u=s;try{u||l(h,"preview"),c(h)}finally{u&&h.dispose()}}}catch{}if(i!==this.generation)return"superseded";await new Promise(h=>requestAnimationFrame(()=>h()));try{const u=a.panorama==="ultra"&&!!e.tiers.ultra&&(((d=this.renderer.capabilities)==null?void 0:d.maxTextureSize)??4096)>=4096?"ultra":a.panorama==="ultra"?"standard":a.panorama;let m=u,v;try{v=await r(u)}catch(_){if(u==="ultra")v=await r("standard"),m="standard";else if(u==="low"){const g=await r("standard");if(g)try{v=o(g,1024)}finally{g.dispose()}}else throw _}if(v&&(l(v,m),!this.environment)){const _=o(v,256);try{c(_)}finally{_.dispose()}}}catch(h){this.texture||(this.quality="unavailable"),console.warn("Field texture unavailable; retaining the available background.",h)}if(i!==this.generation)return"superseded";if(s&&a.environmentSize===512)try{const h=await r("reflection");if(h)try{c(h)}finally{h.dispose()}}catch{}return i!==this.generation?"superseded":s?this.quality:"unavailable"}setAircraft(e,t){this.aircraftShadow.setAircraft(e,t,this.profile)}syncBackground(){var e;this.texture&&(this.panorama.visible=!!((e=this.renderer.xr)!=null&&e.isPresenting),this.scene.background=this.panorama.visible?null:this.texture)}update(e,t=!1){this.syncBackground(),this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(this.sunRay,-10);const i=Math.max(0,e.y-this.active.field.groundY),a=14+i/-this.sunRay.y,s=t?2.6:1.6,r=s*2,o=this.sun.shadow.camera;o.right!==s&&(o.left=o.bottom=-s,o.right=o.top=s),o.far=Math.max(30,a),o.updateProjectionMatrix(),this.shadowDepthRange.value=o.far-o.near,this.sun.shadow.radius=Math.min(28,1.2+i*this.sun.shadow.mapSize.x*.00465/(r*-this.sunRay.y))}attachTo(e){var t;this.scene=e,e.add(this.group),e.fog=null,this.texture?this.syncBackground():e.background=new dt(11125980),e.environment=((t=this.environment)==null?void 0:t.texture)??null,this.configure(this.active)}dispose(){var e,t;++this.generation,this.group.removeFromParent(),this.aircraftShadow.dispose(),this.panorama.dispose(),(e=this.texture)==null||e.dispose(),(t=this.environment)==null||t.dispose(),this.sun.shadow.dispose(),this.ground[0].geometry.dispose(),this.ground.forEach(i=>i.material.dispose()),this.group.clear()}}const zy=new zt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Vy=`
uniform mat4 uHeroShadowMatrix;
uniform vec4 uHeroShadowParams;
varying vec4 vHeroShadowCoord;
`,qy=`
#include <shadowmap_vertex>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  vHeroShadowCoord = uHeroShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uHeroShadowParams.z, 0.0 ) );
#else
  vHeroShadowCoord = vec4( 0.0 );
#endif
`,Wy=`
uniform sampler2D uHeroShadowMap;
uniform vec4 uHeroShadowParams;
uniform float uHeroShadowSpan;
varying vec4 vHeroShadowCoord;
float sampleHeroShadow( vec4 coord ) {
  if ( uHeroShadowParams.w < 0.5 ) return 1.0;
  vec3 q = coord.xyz / coord.w;
  if ( q.x <= 0.002 || q.x >= 0.998 || q.y <= 0.002 || q.y >= 0.998 || q.z <= 0.0 || q.z >= 1.0 ) return 1.0;
  float zRef = q.z - 0.00032;
  float texel = uHeroShadowParams.x;
  // Fast 8-tap blocker search keeps >95% of sunlit pixels cheap and gives height-aware softness.
  float blockers = 0.0, depthSum = 0.0;
  for ( int i = 0; i < 8; i ++ ) {
    float a = float( i ) * 2.39996323;
    vec2 d = vec2( cos( a ), sin( a ) ) * sqrt( ( float( i ) + 0.5 ) / 8.0 );
    float z = texture2D( uHeroShadowMap, q.xy + d * texel * 5.0 ).r;
    if ( z < zRef ) { depthSum += z; blockers += 1.0; }
  }
  if ( blockers < 0.5 ) return 1.0;
  float sep = max( 0.0, zRef - depthSum / blockers ) * uHeroShadowParams.y;
  float radius = clamp( ( 0.0025 + sep * 0.010 ) / max( uHeroShadowSpan, 1.0 ) / texel, 1.15, 16.0 );
  float lit = 0.0;
  for ( int i = 0; i < 16; i ++ ) {
    float a = float( i ) * 2.39996323;
    vec2 d = vec2( cos( a ), sin( a ) ) * sqrt( ( float( i ) + 0.5 ) / 16.0 );
    float z = texture2D( uHeroShadowMap, q.xy + d * texel * radius ).r;
    lit += step( zRef, z );
  }
  float edge = min( min( q.x, 1.0 - q.x ), min( q.y, 1.0 - q.y ) );
  float fade = smoothstep( 0.002, 0.045, edge );
  return mix( 1.0, lit / 16.0, fade );
}
`;let us;function $y(){if(us)return us;const n=ct.lights_fragment_begin,e="vDirectionalShadowCoord[ i ] ) : 1.0;";if(!n.includes(e))throw new Error("Unsupported Three.js directional shadow chunk");return us=n.replace(e,`${e}
		directLight.color *= ( directLight.visible && receiveShadow ) ? sampleHeroShadow( vHeroShadowCoord ) : 1.0;`),us}function Xy(n){return n instanceof ki||n instanceof Fh||n instanceof Qp}class jy{constructor(){f(this,"camera",new Qa(-1.9,1.9,1.9,-1.9,.5,45));f(this,"scene",new ha);f(this,"debrisScene",new ha);f(this,"depthMaterial",new Di({colorWrite:!1,depthWrite:!0}));f(this,"fallbackTexture");f(this,"target");f(this,"size",0);f(this,"caster");f(this,"proxy");f(this,"enabled",!1);f(this,"attached",new WeakSet);f(this,"lightRight",new Z);f(this,"lightUp",new Z);f(this,"snapped",new Z);f(this,"shadowMatrix",{value:new zt});f(this,"shadowMap");f(this,"shadowParams",{value:new ti(1/2048,44.5,.004,0)});f(this,"shadowSpan",{value:3.8});this.fallbackTexture=new ch(new Uint8Array([255,255,255,255]),1,1),this.fallbackTexture.needsUpdate=!0,this.shadowMap={value:this.fallbackTexture},this.debrisScene.overrideMaterial=this.depthMaterial,this.debrisScene.matrixWorldAutoUpdate=!1}setEnabled(e){this.enabled=e,e||(this.shadowParams.value.w=0,this.releaseTarget())}setCaster(e){if(this.caster=e,this.proxy&&(this.scene.remove(this.proxy),this.proxy=void 0),e){const t=new et(e.geometry,this.depthMaterial);t.matrixAutoUpdate=!1,t.frustumCulled=!1,this.scene.add(t),this.proxy=t}}ensureTarget(e,t){var r;const i=Math.min(e,((r=t.capabilities)==null?void 0:r.maxTextureSize)??e);if(this.target&&this.size===i)return;this.releaseTarget();const a=new Xa(i,i,Mn);a.format=Vn,a.minFilter=Li,a.magFilter=Li,a.generateMipmaps=!1,a.name="Hero aircraft shadow depth";const s=new ii(i,i,{depthTexture:a,depthBuffer:!0,stencilBuffer:!1});s.texture.generateMipmaps=!1,s.texture.name="Hero aircraft shadow target",this.target=s,this.size=i,this.shadowMap.value=a,this.shadowParams.value.x=1/i}releaseTarget(){var e;this.target&&(this.shadowMap.value=this.fallbackTexture,(e=this.target.depthTexture)==null||e.dispose(),this.target.dispose(),this.target=void 0,this.size=0)}attach(e){e.traverse(t=>{const i=t.material;if(i)for(const a of Array.isArray(i)?i:[i]){if(this.attached.has(a)||!Xy(a))continue;this.attached.add(a);const s=a.onBeforeCompile,r=a.customProgramCacheKey();a.onBeforeCompile=(o,c)=>{s.call(a,o,c),o.uniforms.uHeroShadowMatrix=this.shadowMatrix,o.uniforms.uHeroShadowMap=this.shadowMap,o.uniforms.uHeroShadowParams=this.shadowParams,o.uniforms.uHeroShadowSpan=this.shadowSpan,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${Vy}`).replace("#include <shadowmap_vertex>",qy),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Wy}`).replace("#include <lights_fragment_begin>",$y())},a.customProgramCacheKey=()=>`${r}|hero-shadow-v1`,a.needsUpdate=!0}})}render(e,t,i,a,s,r,o){const c=!!(o&&o.visible);if(!this.enabled||!c&&(!this.caster||!this.proxy||!t.visible)){this.shadowParams.value.w=0;return}if(this.ensureTarget(r,e),!this.target)return;const l=c?Math.max(2.8,s*3.8):Math.max(1.8,s*2.4),d=l*2,h=20,u=Math.max(45,h+Math.max(0,i.y)/Math.max(.15,-a.y)+14);this.camera.left=-l,this.camera.right=l,this.camera.top=l,this.camera.bottom=-l,this.camera.near=.5,this.camera.far=u,this.camera.updateProjectionMatrix(),this.camera.position.copy(i).addScaledVector(a,-h),this.camera.up.set(0,1,0),this.camera.lookAt(i),this.camera.updateMatrixWorld(!0);const m=d/this.size;this.lightRight.setFromMatrixColumn(this.camera.matrixWorld,0),this.lightUp.setFromMatrixColumn(this.camera.matrixWorld,1);const v=i.dot(this.lightRight),_=i.dot(this.lightUp);this.snapped.copy(i).addScaledVector(this.lightRight,Math.round(v/m)*m-v).addScaledVector(this.lightUp,Math.round(_/m)*m-_),this.camera.position.copy(this.snapped).addScaledVector(a,-h),this.camera.lookAt(this.snapped),this.camera.updateMatrixWorld(!0),c?o.updateMatrixWorld(!0):(t.updateMatrixWorld(!0),this.proxy.matrix.copy(this.caster.matrixWorld),this.proxy.matrixWorld.copy(this.caster.matrixWorld));const g=e.getRenderTarget(),b=e.xr.enabled,E=e.shadowMap.autoUpdate,T=e.autoClear;e.shadowMap.autoUpdate=!1,e.autoClear=!1,e.setRenderTarget(this.target),e.clearDepth();try{if(e.xr.enabled=!1,c){this.debrisScene.children.push(o);try{e.render(this.debrisScene,this.camera)}finally{this.debrisScene.children.length=0}}else e.render(this.scene,this.camera)}finally{e.xr.enabled=b,e.setRenderTarget(g),e.shadowMap.autoUpdate=E,e.autoClear=T}this.shadowMatrix.value.multiplyMatrices(zy,this.camera.projectionMatrix).multiply(this.camera.matrixWorldInverse),this.shadowSpan.value=d,this.shadowParams.value.set(1/this.size,u-this.camera.near,.004,1)}dispose(){this.setEnabled(!1),this.setCaster(void 0),this.depthMaterial.dispose(),this.fallbackTexture.dispose()}}const Ky=`
uniform float uFieldLook;
vec3 fieldColourGrade(vec3 colour){
  float luma=dot(colour,vec3(.2126,.7152,.0722));
  vec3 result=mix(vec3(luma),colour,.88);
  result=(result-.18)*1.07+.18;
  // Fade the split tone into the black point so dark metal retains neutral detail.
  float shadows=smoothstep(0.0,.08,luma)*(1.0-smoothstep(.10,.45,luma));
  float highlights=smoothstep(.40,.92,luma);
  result+=vec3(-.004,.001,.006)*shadows+vec3(.012,.005,-.006)*highlights;
  return mix(colour,clamp(result,0.0,1.0),uFieldLook);
}
`;class Yy{constructor(){f(this,"amount",{value:1});f(this,"materials",new WeakSet)}attach(e){e.traverse(t=>{const i=t.material;if(i)for(const a of Array.isArray(i)?i:[i]){if(this.materials.has(a)||!a.toneMapped)continue;this.materials.add(a);const s=a.onBeforeCompile,r=a.customProgramCacheKey();a.onBeforeCompile=(o,c)=>{s.call(a,o,c),o.uniforms.uFieldLook=this.amount,o.fragmentShader=Ky+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <tonemapping_fragment>",`
            #include <tonemapping_fragment>
            // HDR bloom capture/PMREM must retain scene-linear radiance.
            #ifdef TONE_MAPPING
              if(uFieldLook>0.0)gl_FragColor.rgb=fieldColourGrade(gl_FragColor.rgb);
            #endif
          `)},a.customProgramCacheKey=()=>`${r}|field-look-v1`,a.needsUpdate=!0}})}setEnabled(e){this.amount.value=e?1:0}}const yn=Object.freeze({radius:480,pilot:{x:-10,y:1.8,z:0},pad:{halfX:3.8,halfZ:5.6,top:.12},house:{x:-30,z:-6,halfX:4.6,halfZ:6.5,roof:5.2}});function $M(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Wl(n,e,t){const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}function lu(n,e){const t=Math.hypot(n,e);return Wl(95,270,t)*(3.5+3.4*Math.sin(n*.017+.8)*Math.cos(e*.013)+1.8*Math.sin(e*.031+n*.009))+Wl(300,620,t)*(12+11*Math.sin(n*.009)*Math.cos(e*.011+.9))}function Jy(n,e){const t=Math.max(0,Math.min(1,(n+25)/16));return Math.hypot(n-(-25+t*16),e-(-6+t*6))}function XM(n,e){const t=yn.house;return!(Math.abs(n)<yn.pad.halfX+.13&&Math.abs(e)<yn.pad.halfZ+.13)&&!(n>t.x-t.halfX-.7&&n<t.x+t.halfX+2.8&&Math.abs(e-t.z)<t.halfZ+.7)&&Jy(n,e)>1.15}function Zy(n,e){const t=yn.house;return n>t.x+t.halfX&&n<t.x+t.halfX+2.8&&Math.abs(e-t.z)<6.45||Math.abs(n)<yn.pad.halfX&&Math.abs(e)<yn.pad.halfZ?yn.pad.top:lu(n,e)}const Pi=yn.house,fs=4.95,Or=6.9,$l=5.11,Xl=1.25*1.1,Qy=(()=>{const n=[];for(const e of[-1,1])for(let t=0;t<3;t++){const i=Pi.x+Pi.halfX+1.8+t*.65,a=Pi.z+e*(Pi.halfZ+2.25+t*2.5),s=lu(i,a),r=a-e*(.94*Xl);n.push({cx:i,cz:(a+r)*.5,hx:.12,hz:Math.abs(a-r)*.5+.08,minY:s+.05,maxY:s+4.3*Xl})}return n})(),eS={heightAt(n,e){return Math.abs(n-Pi.x)<fs&&Math.abs(e-Pi.z)<Or?$l:Zy(n,e)},intersects(n,e,t){const i=t.tailArm+t.rotor.radius+2;if(n.x>Pi.x+fs+6+i||n.x<Pi.x-fs-i||Math.abs(n.z-Pi.z)>Or+16+i||n.y>6.2+i)return!1;const a=t.centerOfMass,s=t.geometry,r=Ye(n,Ze(e,ge(-a.x,-a.y,-a.z))),o=Ye(n,Ze(e,ge(-a.x,s.headHeight-a.y,-a.z))),c=Ze(e,ge(0,1,0)),l=s.mainRadius,d=ge(l*Math.sqrt(Math.max(0,1-c.x**2)),l*Math.sqrt(Math.max(0,1-c.y**2))+.008,l*Math.sqrt(Math.max(0,1-c.z**2))),h=Ye(n,Ze(e,ge(-s.tailArm-a.x,s.tailHeight-a.y,s.tailOffsetZ-a.z))),u=ge(s.tailRadius,s.tailRadius,s.tailRadius),m=ge(.16,.1,.1),v=(_,g,b,E,T,x)=>{const y=(S,A)=>Math.abs(S.x-_)<b+A.x&&Math.abs(S.z-g)<E+A.z&&S.y-A.y<x&&S.y+A.y>T;return y(r,m)||y(o,d)||y(h,u)};if(v(Pi.x,Pi.z,fs,Or,.25,$l))return!0;for(const _ of Qy)if(v(_.cx,_.cz,_.hx,_.hz,_.minY,_.maxY))return!0;return!1}};function Ao(n){return n.kind==="procedural"?eS:{heightAt:()=>n.field.groundY}}const tS=1.225,iS=.018;class nS{constructor(){f(this,"force",new Z);f(this,"target",new Z);f(this,"position",new Z);f(this,"direction",new Z(0,-1,0));f(this,"velocity",new Z);f(this,"radius",0);f(this,"source",{position:this.position,direction:this.direction,velocity:this.velocity,rotorRadius:.7,strength:0,jetSpeed:0})}reset(){this.force.set(0,0,0),this.velocity.set(0,0,0),this.radius=0,this.source.strength=0,this.source.jetSpeed=0}update(e,t,i,a,s){if(!Number.isFinite(e.thrust+e.discPitch+e.discRoll+e.rotorSpeed+a+s)||a<=0||s<0)return this.reset(),null;(a!==this.radius||i.distanceToSquared(this.position)>Math.max(12,a*16)**2)&&this.reset(),this.radius=a,this.position.copy(i),this.source.rotorRadius=a;const r=e.velocity;r&&Number.isFinite(r.x+r.y+r.z)?this.velocity.set(r.x,r.y,r.z):this.velocity.set(0,0,0),s>0&&(this.target.set(Math.sin(e.discPitch),1,Math.sin(e.discRoll)).normalize().applyQuaternion(t).multiplyScalar(e.thrust*Math.min(1,Math.max(0,e.rotorSpeed/100))),this.force.lerp(this.target,1-Math.exp(-s/iS)));const o=this.force.length();o>1e-6?this.direction.copy(this.force).divideScalar(-o):this.direction.set(0,-1,0);const c=Math.PI*a*a,l=2*o/c;return this.source.strength=1-Math.exp(-l/16),this.source.jetSpeed=1.45*Math.sqrt(Math.max(0,2*o/(tS*c))),this.source.strength>.001?this.source:null}}const jl=n=>n==="ultra"?"high":n,aS=n=>n==="low"?1024:2048,sS={low:1e6,medium:165e4,high:24e5,ultra:24e5};class rS{constructor(e,t,i){f(this,"active");f(this,"meadow");f(this,"map",Ft);f(this,"terrain",Ao(Ft));f(this,"revision",0);f(this,"aircraftShadow",new ou);f(this,"heroShadow",new jy);f(this,"look",new Yy);f(this,"hub",new Z);f(this,"wash",new nS);f(this,"shadowDepthRange",{value:40});this.scene=e,this.renderer=t,this.detail=i,this.active=new ql(e,t,Wt[i]),this.look.setEnabled(!1),this.heroShadow.setEnabled(!1)}get procedural(){return!!this.meadow}get sun(){return this.active.sun}get lightingDirection(){return this.active.lightingDirection}get ambientIntensity(){return this.active.ambientIntensity}get environmentSize(){return this.meadow?128:this.active.environmentSize}get quality(){return this.meadow?"procedural":this.active.quality}get maxPixels(){return this.meadow?sS[this.detail]:Wt[this.detail].maxPixels}get bloomExclusion(){var e;return(e=this.meadow)==null?void 0:e.grass.group}get grassBlades(){var e;return((e=this.meadow)==null?void 0:e.grass.count)??0}get rotorWash(){var e;return((e=this.meadow)==null?void 0:e.grass.washState)??null}get grassCutStats(){return this.meadow?{...this.meadow.grass.cutStats,clippings:this.meadow.clippings.activeCount}:null}get pilot(){return this.map.field.pilot}heightAt(e,t){return this.terrain.heightAt(e,t)}configureRenderer(){this.renderer.shadowMap.type=!this.meadow&&Wt[this.detail].contactHardening?Uh:zn,this.renderer.toneMappingExposure=this.meadow?.93:1.05,this.look.setEnabled(!!this.meadow),this.heroShadow.setEnabled(!!this.meadow)}async load(e=Ft,t){const i=++this.revision;if(this.meadow&&e.field.id===this.map.field.id)return this.configureRenderer(),"procedural";const a=new ha;let s;try{let r;if(e.kind==="procedural"){const{ProceduralField:o}=await Sf(async()=>{const{ProceduralField:c}=await import("./environment-qRYj6tNz.js");return{ProceduralField:c}},__vite__mapDeps([0,1,2,3]));if(i!==this.revision)return"superseded";s=new o(a,this.renderer,jl(this.detail)),r="procedural"}else{const o=new ql(a,this.renderer,Wt[this.detail]);if(s=o,r=await o.load(e,t),r==="unavailable"||r==="superseded")return s.dispose(),this.configureRenderer(),r;await o.setQuality(Wt[this.detail])}return i!==this.revision?(s.dispose(),this.configureRenderer(),"superseded"):(this.heroShadow.setCaster(void 0),this.heroShadow.setEnabled(!1),this.aircraftShadow.dispose(),this.active.dispose(),this.scene.environment=null,this.scene.background=null,this.scene.fog=null,s.attachTo(this.scene),this.active=s,this.map=e,this.terrain=Ao(e),this.meadow=e.kind==="procedural"?s:void 0,this.wash.reset(),this.configureRenderer(),this.refreshLook(),r)}catch(r){return s==null||s.dispose(),this.configureRenderer(),console.warn("Field could not load; retaining the current scene.",r),"unavailable"}}async setQuality(e){this.detail=e,this.meadow?this.meadow.setQuality(jl(e)):await this.active.setQuality(Wt[e]),this.configureRenderer(),this.refreshLook()}setAircraft(e,t){this.meadow?(this.aircraftShadow.setAircraft(e,t,Wt[this.detail],!1),this.heroShadow.setCaster(this.aircraftShadow.mesh)):(this.heroShadow.setCaster(void 0),this.active.setAircraft(e,t)),this.refreshLook()}refreshLook(){this.meadow&&(this.look.attach(this.scene),this.heroShadow.attach(this.scene))}resetRotorWash(){var e,t;this.wash.reset(),(e=this.meadow)==null||e.resetRotorWash(),(t=this.meadow)==null||t.resetCutContinuity()}observeGrassCut(e,t,i,a){return this.meadow?this.meadow.observeGrassCut(e,t,i,a):0}clearGrassCuts(){var e;(e=this.meadow)==null||e.clearGrassCuts()}update(e,t,i,a,s,r,o,c){var l,d;if(this.meadow){this.hub.copy(r).applyQuaternion(s.quaternion).add(e),this.meadow.setRotorWash(this.wash.update(a,s.quaternion,this.hub,o,Math.max(0,i))),this.meadow.flushGrassCuts(this.renderer);const h=((l=a.windWorld)==null?void 0:l.x)??0,u=((d=a.windWorld)==null?void 0:d.z)??0;this.meadow.update(t,Math.max(0,i),!0,h,u),this.heroShadow.render(this.renderer,s,e,this.meadow.lightingDirection,o,aS(this.detail),c),this.shadowDepthRange.value=this.sun.shadow.camera.far-this.sun.shadow.camera.near}else this.active.update(e,!!(c!=null&&c.visible)),this.shadowDepthRange.value=this.active.shadowDepthRange.value}dispose(){++this.revision,this.heroShadow.dispose(),this.aircraftShadow.dispose(),this.active.dispose()}}const nr=()=>({gravity:9.80665,density:1.225,ground:{stiffness:11e3,damping:210,friction:.85},solver:{radialStations:12,azimuthStations:8}}),oS="rotorever.system-physics.v2";function du(n){const e=n,t=(i,a,s)=>typeof i=="number"&&Number.isFinite(i)&&i>=a&&i<=s;return!!(e&&e.ground&&e.solver)&&t(e.gravity,0,30)&&t(e.density,.1,3)&&t(e.ground.stiffness,100,3e4)&&t(e.ground.damping,0,500)&&t(e.ground.friction,0,2)&&Number.isInteger(e.solver.radialStations)&&t(e.solver.radialStations,4,32)&&Number.isInteger(e.solver.azimuthStations)&&t(e.solver.azimuthStations,4,32)}function cS(n){try{const e=JSON.parse((n==null?void 0:n.getItem(oS))??"null");if(du(e))return structuredClone(e)}catch{}return nr()}function Os(n,e=nr()){if(!du(e))throw new Error(p("m0627"));const t=em(n).performance,i=structuredClone(e),a=t.geometry,s=t.centerOfMass;return{...t,gravity:i.gravity,density:i.density,ground:i.ground,rotor:{...t.rotor,...i.solver,radius:a.mainRadius,maxPitch:Ct(n.tuning.pitch)},headHeight:a.headHeight-s.y,tailArm:a.tailArm+s.x,tailHeight:a.tailHeight-s.y,tailRadius:a.tailRadius}}const Tn=Os(dn),hu=1195.859898818923,Kl=Array.from({length:8},(n,e)=>{const t=(e+.5)*2*Math.PI/8;return{sin:Math.sin(t),cos:Math.cos(t)}});function lS(n,e,t){const i=e*Math.abs(n),a=.9*t;return Math.sign(n)*(i<=a?i:a+(t-a)*Math.tanh((i-a)/(t-a)))}function Br(n,e,t,i,a,s){const r=a.rotor,o=(r.radius-r.root)/r.radialStations,c=s?r.collectiveGain/hu:1,l=i.y+t;let d=0,h=0,u=0,m=0;for(let v=0;v<r.radialStations;v++){const _=r.root+(v+.5)*o;for(let g=0;g<r.azimuthStations;g++){const b=(g+.5)*2*Math.PI/r.azimuthStations,E=r.azimuthStations===8?Kl[g].sin:Math.sin(b),T=r.azimuthStations===8?Kl[g].cos:Math.cos(b),x=n*_-i.x*E+i.z*T,y=x*x+l*l,S=Math.atan2(l,x),A=e-S,w=Math.atan2(Math.sin(A),Math.cos(A)),R=Math.abs(w),P=z(r.liftSlope*w,-r.liftLimit,r.liftLimit),I=z((R-.22)/.22,0,1),N=c*(s?lS(w,r.liftSlope,r.liftLimit):P*(1-I)+1.1*Math.sin(2*w)*I),O=r.profileDrag+.018*N*N+(s?0:1.25*Math.sin(w)**2),L=1-.25*(_/r.radius)**8,B=.5*a.density*y*r.chord*o*r.blades/r.azimuthStations,q=B*N*L,$=B*O,ne=q*Math.sin(S)+$*Math.cos(S);d+=q*Math.cos(S)-$*Math.sin(S),h+=_*ne,u+=ne*E,m-=ne*T}}return{thrust:d,torque:h,dragX:u,dragZ:m}}function dS(n=Tn){const e=n.rotor,t=2100*Math.PI/30,i=Math.max(e.inertia/Math.max(e.blades,1),1e-5),a=.86*e.liftSlope,s=Math.max(0,e.radius**4-e.root**4),r=z(n.density*a*e.chord*s/i,1.5,16),o=z(n.hubStiffness/(i*t*t),0,1.2),c=z(o/(r/8),0,.85),l=Math.atan(c);return{lockNumber:r,nu2Minus1:o,stiffnessRatio:c,phaseAdvance:l}}function hS(n,e,t,i=Tn){const a=Math.max(n,40),s=a*i.rotor.radius,r=i.rotor.blades*i.rotor.chord/(Math.PI*i.rotor.radius),o=Math.max(Math.hypot(e/s,t/s),.01),c=i.rotor.liftSlope*i.rotor.collectiveGain/hu;return .849/(a*(4*o+.25*c*r))}function uu(n,e,t,i,a=Tn){const s=Math.max(0,n);if(s<=5)return Br(s,e,t,i,a,!1);const r=Br(s,e,t,i,a,!0);if(s>=40)return r;const o=z((s-5)/35,0,1),c=o*o*(3-2*o),l=Br(s,e,t,i,a,!1);return{thrust:l.thrust*(1-c)+r.thrust*c,torque:l.torque*(1-c)+r.torque*c,dragX:l.dragX*(1-c)+r.dragX*c,dragZ:l.dragZ*(1-c)+r.dragZ*c}}function Ro(n,e,t,i,a=Tn){const{thrust:s,torque:r}=uu(n,e,t,i,a);return{thrust:s,torque:r}}function Yl(n,e,t,i,a){const s=n*n,r=s*n;return(2*r-3*s+1)*e+(r-2*s+n)*t+(-2*r+3*s)*i+(r-s)*a}function uS(n){if(n>=0)return-.5*n+Math.sqrt(.25*n*n+1);const e=-.72,t=1.18;if(n>=e){const a=-e;return Yl((n-e)/a,t,0,1,-.5*a)}const i=-2.15;if(n>i){const a=Math.sqrt(.25*i*i-1),s=-.5*i-a,r=-.5-.25*i/a,o=e-i;return Yl((n-i)/o,s,r*o,t,0)}return-.5*n-Math.sqrt(.25*n*n-1)}function fu(n,e,t=Tn){const i=Math.PI*t.rotor.radius**2,a=Math.sqrt(Math.abs(n)/(2*t.density*i));if(!(a>1e-9))return 0;const s=Math.sign(n),o=e.y*s/a,c=Math.hypot(e.x,e.z)/a,l=uS(o);if(c<1e-6)return l*a*s;const d=z(-o/.8,0,1),h=.65*d*d*(3-2*d);let u=1/Math.sqrt(c*c+1);for(let v=0;v<14;v++){const _=Math.sqrt(c*c+(o+u)**2+h*h+1e-6);u=.6*u+.4/_}const m=o>=0?1:1-1/(1+(c/1)**2);return(l*(1-m)+u*m)*a*s}function pu(n,e,t){const i=1.55*e;if(!(e>0&&n<i&&t>0))return 0;const a=Math.max(0,n),s=z(1-a/i,0,1),r=s*s*(3-2*s),o=Math.max(a,.55*e),c=(e/(4*o))**2,l=z(1-a/(.22*e),0,1),d=l*l*(3-2*l),h=.14*d*d;return z(t,0,1)*(r*c+h)}function fS(n,e,t){return 1-1.1*pu(n,e,t)}function pS(n,e,t){return 1+1.1*pu(n,e,t)}function mS(n,e,t,i,a,s,r=1){const o=e*t<0?Math.min(Math.abs(e),Math.abs(t)):0,c=e*t<0?Math.abs(e-t):0,l=z((o-3.6)/1.8,0,1)*z((c-7)/4.5,0,1)*z(r,0,1),d=Math.exp(-((i/4.2)**2)),h=l*d/.028,u=1/.35+i/Math.max(.55*a,.35),m=h/u;return z(m+(n-m)*Math.exp(-u*s),0,1)}function Jl(n,e,t=Tn){const i={x:0,y:0,z:0},a=fu(e,i,t);let s=0,r=t.rotor.maxPitch;for(let c=0;c<45;c++){const l=(s+r)/2;Ro(n,l,a,i,t).thrust<e?s=l:r=l}const o=(s+r)/2;return{pitch:o,inflow:a,...Ro(n,o,a,i,t)}}function ar(n,e){const t=z(n,-1,1),i=z(e,0,1);return t*(1-i+i*t*t)}function gS(n,e,t,i){const a=z(n,-1,1),s=Math.abs(a),r=z(i,0,.95),o=Math.max(0,t),c=z(e,0,o),l=s*((1-r)*s+r*s**5);return a*c+Math.sign(a)*(o-c)*l}const bS=()=>({cyclic:300,yaw:560,expo:.3});function vS(n,e,t,i="cubic",a=e*.45){return i==="actual"?Ct(gS(n,a,e,t)):Ct(e)*ar(n,t)}function As(n,e,t){const i=t==="yaw"?e.yaw:t==="pitch"?e.pitchMax??e.cyclic:e.cyclic,a=t==="yaw"?e.yawExpo:t==="pitch"?e.pitchExpo:e.expo,s=e.curve??"cubic",r=t==="yaw"?e.centerYaw??280:e.centerCyclic??200;return vS(n,i,a??e.expo,s,r)}const mu=n=>n.tailReferenceRPM*Math.PI/30,Xo=(n,e,t)=>{const i=z((t-n)/(e-n),0,1);return i*i*(3-2*i)},fa=(n,e)=>Math.max(0,n)*e.tailRatio;function sn(n,e,t=1){return e.tailMaxForce*e.density/1.225*(fa(n,e)/mu(e))**2*z(t,0,1)}function Zl(n,e,t,i=1){const a=sn(n,t,i),s=Math.max(fa(n,t)*t.tailRadius,25),r=Math.max(0,e/s-.18),o=Math.max(0,-e/s-.18),c=z(1-2.4*r,.62,1),l=z(1-2.4*o,.62,1);return{min:-a*l,max:a*c}}function xS(n,e,t,i){const a=Xo(20,34,Math.abs(n))*Math.exp(-((t/1.8)**2));if(a<=0)return 0;const s=.16*Math.PI*i.tailRadius**2;return-.5*i.density*s*2.2*a*Math.abs(n)*e}function Ql(n,e){const t=Xo(2.4,5.8,Math.abs(n));if(t<=0)return 0;const i=.55*e.tailRadius*e.tailArm*1.05,a=e.tailArm*n;return-.5*e.density*i*.94*t*a*Math.abs(a)*e.tailArm}function zi(n,e,t,i=1,a=0){const s=Math.PI*t.tailRadius**2,r=fa(e,t),o=r*t.tailRadius,c=z(i,0,1),l=sn(e,t,1),d=l>1e-6?z(-n/l,0,c):0,h=Math.abs(n),u=h>1e-9?Math.sqrt(h/(2*t.density*s)):0,m=h>1e-9?Math.sign(n)*a:0,v=Math.abs(m)<=.6?0:m-Math.sign(m)*.6,_=v>=0?.5*v+Math.sqrt(.25*v*v+u*u):u*(1-.3*z(-v/Math.max(2*u,1),0,1)),g=h*_/t.tailEfficiency,b=Math.max(.5*t.density*s*o*o,1),E=z(-n/b/.085,0,c),T=n<0&&o>25?c*z((-a/o-.018)/.22,0,1)*Xo(.04,.26,E):0,x=.5*t.density*s*o**3*.024*(1.15*d**2+.35*d**4+1.5*T**2+2*T*E);return(g+t.tailProfilePower*t.density/1.225*(r/mu(t))**3+x)/Math.max(e,20)}const ed=Array.from({length:8},(n,e)=>Math.cos(e*Math.PI/4));function yS(n,e,t,i,a){const s=1/Math.max(i,40),r=a.rotor.maxCyclicPitch/Math.max(a.rotor.maxDiscTilt,1e-4),o=a.rotor.cyclicTrackingGain*s,c=n*r+t.x*o,l=e*r-t.z*o,d=Math.abs(t.y)*Math.hypot(t.x,t.z)*s*.65;return Math.min(a.rotor.maxCyclicPitch,Math.hypot(c,l,d))}function gu(n,e,t,i,a,s){const r=Math.atan2(i+a,Math.max(n*.75*s.rotor.radius,1));let o=0;for(const c of ed){const l=e+t*c-r,d=z((Math.abs(l)-s.rotor.stallAngle)/s.rotor.stallWidth,0,1);o+=d*d*(3-2*d)}return o/ed.length}function SS(n,e,t,i,a,s,r,o,c,l,d,h=0,u=0,m){const v=d.rotor,_=gu(e,t,i,a,s,d),g=mi(c,_,_>c?v.separationAttack:v.separationRecovery,l),E=z((e-40)/40,0,1)*v.maneuverLoadScale,T=z(h,0,1),x=m===void 0?g:mi(m,_,_>m?.036:v.separationRecovery,l),y=(1-E*v.stallLiftLoss*z(x,0,1))*(1-.03*E*T),S=1-E*v.stallCyclicLoss*g,A=n.thrust*y,w=Math.atan2(a+s,Math.max(e*.75*v.radius,1)),R=z(v.liftSlope*(t-w),-v.liftLimit,v.liftLimit),P=Math.abs(o.y)/Math.max(e,40),I=Math.hypot(o.x,o.z),N=P*(.026+.022*Math.min(I/3.5,2))*(.3+R**2)*.5*(v.liftSlope*i)**2,L=(.02+.011*R**2)*.5*(v.liftSlope*i)**2+N+v.stallDrag*g+.01*z(u,0,1),B=v.blades*d.density*v.chord*(v.radius**4-v.root**4)/8*e**2,q=E*B*L,$=d.hubStiffness*(e/(2100*Math.PI/30))**2*S,ne=d.headHeight*A*r.z+$*Math.asin(z(r.z/r.y,-1,1)),k=-d.headHeight*A*r.x-$*Math.asin(z(r.x/r.y,-1,1)),re=E*Math.max(0,ne*o.x+k*o.z)/Math.max(e,40),ae=n.torque+(A-n.thrust)*(a+s)/Math.max(e,1)+q+re;return{thrust:A,torque:ae,separation:g,liftSeparation:x,liftEfficiency:y,cyclicEfficiency:S,dragTorque:q,workTorque:re}}const wS=11e3,_S=210,MS=.65,td=(n,e,t)=>{const i=z((t-n)/(e-n),0,1);return i*i*(3-2*i)};function jo(n,e,t,i,a){if(Ze(e,ge(0,1,0)).y<=.7)return t;const r=Ye(n,Ze(e,ge(-a.x,-i.skidHeight-a.y,-a.z))),o=Ze(e,ge(1,0,0)).y,c=r.y+i.skidHalfLength*o,l=r.y-i.skidHalfLength*o,d=z(t-Math.max(c,l),0,.15);return t-d}function ES(n,e,t,i,a,s,r,o,c,l){const d={crashed:!1,scrapeIntensity:0,mainScrape:0,mainSteepness:0,mainStrikeRate:0,tailScrape:0,tailDamageFloor:0,tailDamageRate:0,scrapeTorque:0,force:ge(),moment:ge()};if(r<=20)return d;const h=ts(t),u=Ze(t,ge(0,1,0)),m=Ze(t,ge(0,0,1)),v=c.geometry,_=c.centerOfMass,g=v.mainRadius;let b=ge(),E=ge(),T=0,x=0,y=0,S=0,A=0,w=0,R=0;const P=Math.hypot(u.x,u.z),I=a.y-g*P;if(l){const Re=P>1e-4?g*u.y/P:0;o=l(a.x+u.x*Re,a.z+u.z*Re)}const N=td(-.65,-.92,u.y),O=.048*N,L=o+O-I,B=o-I,$=z(.085*g,.035,.068)+.03*N;if(L>0){const Re=td(.08,.28,P);let Q=ge(0,I-a.y,0);if(P>1e-4&&Re>0){const ve=1/P;Q=ge(u.x*u.y*ve*g*Re,I-a.y,u.z*u.y*ve*g*Re)}const Y=Ye(a,Q),we=Ze(h,Ye(Y,St(n,-1))),Ie=ge(-_.x,v.headHeight-_.y,-_.z),be=Ye(e,Ze(t,Jt(i,Ie))),Ve=-be.y,tt=u.y<-.5?a.y<o-.03:a.y<o+.04;if(B>$||B>.015&&Ve>4||tt)return{...d,crashed:!0,scrapeIntensity:1,mainScrape:1,mainSteepness:z(P,0,1)};const qe=$+O,Ke=z(L/Math.max(qe,.02),0,1),nt=z((r-20)/140,0,1);T=Math.max(T,Ke*nt),x=z(P,0,1),y=Math.max(0,B)/$*r/(2*Math.PI);const $e=c.mass/5.35,Je=z(L,0,O)*320*$e,Qe=Math.max(0,B)*(950+6500*Math.max(0,B))*$e,fe=(O>0&&B<=0?22:48)*$e*Math.max(0,Ve),ce=z(Je+Qe+fe,0,.25*c.mass*c.gravity),ee=Math.hypot(be.x,be.z),F=ee>1e-4?Math.min(ce*.25,ee*10*$e*Ke):0,Ae=ge(ee>1e-4?-be.x/ee*F:0,ce,ee>1e-4?-be.z/ee*F:0);if(b=Ye(b,Ae),Re>0){const ve=ge(0,Math.min(ce*.1,14*$e)*Re,0);E=Ye(E,Jt(we,Ze(h,ve)))}A+=Ke*(.28*c.motor.maxTorque)*z(r/180,0,1.3)}const ne=ge(-v.tailArm-_.x,v.tailHeight-_.y,v.tailOffsetZ-_.z),k=Ye(n,Ze(t,ne)),re=Math.sqrt(Math.max(0,1-m.y*m.y)),ae=k.y-v.tailRadius*re,me=l?l(k.x,k.z):o,le=jo(n,t,me,v,_),ze=le-ae;if(ze>0||k.y<=le){const Q=-Ye(e,Ze(t,Jt(i,ne))).y,Y=Math.max(0,ze)/v.tailRadius,we=1-50/120;w=k.y<=le||Y>=.5?1:Y<=.05?.15*Y/.05:Y<=.25?.15+(we-.15)*(Y-.05)/.2:we+(1-we)*(Y-.25)/.25,R=.1*Y**2*fa(r,c)/(2*Math.PI);const Ie=z(ze/Math.max(.06,v.tailRadius*.45),0,1);S=Math.max(S,Ie*z((r-20)/140,0,1));const be=z(ze*480*(c.mass/5.35)+Math.max(0,Q)*18*(c.mass/5.35),0,.1*c.mass*c.gravity),Ve=ge(0,be,0);b=Ye(b,Ve),E=Ye(E,Jt(ne,Ze(h,Ve))),A+=Ie*(.06*c.motor.maxTorque)*z(r/180,0,1.2)}return{crashed:!1,scrapeIntensity:z(Math.max(T,.75*S),0,1),mainScrape:z(T,0,1),mainSteepness:x,mainStrikeRate:y,tailScrape:z(S,0,1),tailDamageFloor:w,tailDamageRate:R,scrapeTorque:A,force:b,moment:E}}function TS(n,e,t,i,a=.35){const s=n.rotorSpeed>25,r=si(n.velocity)>2.5;if(!s&&!r)return!1;const o=i,c=t.y+.15;if(Math.hypot(n.position.x-t.x,n.position.z-t.z)<=a+.1&&n.position.y>=o-.1&&n.position.y<=c+.1)return!0;if(!s)return!1;const d=e.centerOfMass,h=e.geometry,u=h.mainRadius,m=Ye(n.position,Ze(n.attitude,ge(-d.x,h.headHeight-d.y,-d.z))),v=Ze(n.attitude,ge(0,1,0)),_=Math.max(0,1-v.y*v.y),g=Math.sqrt(_),b=m.y-u*g,E=m.y+u*g;if(E<o-.06||b>c+.06)return!1;if(g<.001)return Math.hypot(m.x-t.x,m.z-t.z)<=a+u;const T=Math.max(o,b),x=Math.min(c,E);if(T>x)return!1;const y=1/_,S=-v.z/g,A=v.x/g,w=P=>{const I=P-m.y,N=u*u-I*I*y;if(N<0)return!1;const O=Math.sqrt(N),L=-v.y*I*y,B=m.x+v.x*L,q=m.z+v.z*L,$=z((t.x-B)*S+(t.z-q)*A,-O,O),ne=B+S*$,k=q+A*$;return Math.hypot(ne-t.x,k-t.z)<=a},R=[T,x,z(m.y,T,x)];if(Math.abs(v.y)>1e-4){const P=m.y-((t.x-m.x)*v.x+(t.z-m.z)*v.z)/v.y;R.push(z(P,T,x))}return R.some(w)}function AS(n,e,t,i,a,s,r,o=wS,c=_S){let l={...n},d={...e};const h=ts(t),u=1/a,m=Ze(h,ge(0,1,0)),v=Math.max(o,100)/2200,_=z(.04/v,.004,.08),g=24e3*v*v*v,b=160*v*v,E=i.map(T=>{const x=Jt(T.local,m),y=ge(x.x/s.x,x.y/s.y,x.z/s.z),S=Ze(t,Jt(y,T.local)).y,A=u+S,w=T.height<0,R=w?-T.height:0,P=Math.max(0,R-_),I=R*o+P*P*g,N=o+2*P*g,L=c+P*b+N*r,B=L>1e-9?w?I/L:-T.height/r:0,q=L>1e-9?1/(r*L):0;return{...T,wy:y,invEffMass:A,bias:B,cfm:q,active:L>1e-9,impulse:0}});for(let T=0;T<12;T++)for(const x of E){if(!x.active)continue;const y=l.y+Ze(t,Jt(d,x.local)).y,S=(x.bias-y-x.cfm*x.impulse)/(x.invEffMass+x.cfm),A=Math.max(0,x.impulse+S),w=A-x.impulse;w!==0&&(x.impulse=A,l.y+=w*u,d=Ye(d,St(x.wy,w)))}return{velocity:l,rates:d,impulses:E.map(T=>T.impulse)}}function RS(n,e,t,i,a,s,r=MS){let o={...n},c={...e};const l=ts(t),d=1/a,h=i.map(u=>{const m=y=>{const S=Jt(u.local,Ze(l,y));return ge(S.x/s.x,S.y/s.y,S.z/s.z)},v=m(ge(1,0,0)),_=m(ge(0,0,1)),g=Ze(t,Jt(v,u.local)),b=Ze(t,Jt(_,u.local)),E=d+g.x,T=d+b.z,x=b.x;return{...u,wx:v,wz:_,xx:E,zz:T,xz:x,determinant:E*T-x*x,limit:Math.max(0,r*u.normalImpulse),x:0,z:0}});for(let u=0;u<12;u++)for(const m of h){const v=Ye(o,Ze(t,Jt(c,m.local)));let _=m.x+(-m.zz*v.x+m.xz*v.z)/m.determinant,g=m.z+(m.xz*v.x-m.xx*v.z)/m.determinant;const b=Math.hypot(_,g);b>m.limit&&(_*=m.limit/b,g*=m.limit/b);const E=_-m.x,T=g-m.z;o.x+=E*d,o.z+=T*d,c=Ye(c,Ye(St(m.wx,E),St(m.wz,T))),m.x=_,m.z=g}return{velocity:o,rates:c,impulses:h.map(u=>ge(u.x,0,u.z))}}const CS=1195.859898818923;function Gr(n,e,t=!1){const i=z(n,10,100),a=t?z(e.rotor.inertia/.045,1,2.8):1,s=t?Math.max(i/50,1.35*a):i/50,r=z((i-10)/80,0,1.06),o=t?1:.16+.84*r*r,c=e.motor.kp*(i/50)*(t?2.2*a:1),l=e.motor.ki*(i/50)*(t?a:z(.62+.38*r,.62,1.05)),d=t?0:.2*z((88-i)/38,0,1);return{clamped:i,strength:s,ffScale:o,kp:c,ki:l,maxSag:d}}function Hr(n,e,t,i,a,s,r,o,c){if(!(n>1))return r;const l=c.rotor,d=Math.PI*l.radius**2,h=l.collectiveGain/CS,u=.98*l.liftSlope*h,m=Math.max(0,l.radius**3-l.root**3),v=Math.max(0,l.radius**4-l.root**4),_=sn(n,c),g=.125*c.density*l.blades*l.chord*v*l.profileDrag*n**2,b=-Math.min(_,Math.abs((g+r)/Math.max(c.tailArm,.2))),E=zi(b,n,c,1,0),T=r+g+c.motor.friction+E,x=Math.abs(e),y=1/6*c.density*l.blades*l.chord*m*u*n**2,S=2*c.density*d,A=Math.max(.75*n*l.radius,20),w=y/A,R=x>1e-6&&S>1e-6?(-w+Math.sqrt(w*w+4*S*y*x))/(2*S):0,P=S*R*R,I=z(l.liftSlope*Math.max(0,x-R/A),0,l.liftLimit),N=h*I,O=Math.max(0,Math.sign(e)*t),L=y*x*Math.min(O*.025,.35)/Math.max(n,20),B=P*R/Math.max(n,20)+.125*c.density*l.blades*l.chord*v*(l.profileDrag+.018*N*N)*n**2+L,q=Math.sqrt(Math.max(0,i)),$=l.maxCyclicPitch/Math.max(l.maxDiscTilt,1e-4),ne=z((o-.78)/.22,0,1),k=Math.min(l.maxCyclicPitch,Math.hypot(q*(.58+.42*ne)*$,ne*.65*a*l.cyclicTrackingGain/Math.max(n,40))),ae=(c.hubStiffness*(n/(2100*Math.PI/30))**2+c.headHeight*P)*q*Math.max(0,a)/Math.max(n,40),me=.125*c.density*l.blades*l.chord*v*n**2*(.02+.011*I*I)*.5*(l.liftSlope*k)**2+.95*ae,le=Math.abs((B+r+.5*me)/Math.max(c.tailArm,.2)),ze=Math.max(0,s)*.1*_,Xe=-Math.min(_,le+.25*ze),Re=zi(Xe,n,c,1,0),Q=r+B+me+c.motor.friction+Re;return T+o*Math.max(0,Q-T)}const PS=()=>({collective:0,roll:0,pitch:0,yaw:0,motor:!1,targetRPM:2100,assist:!1,wind:0,rates:bS(),fbl:am()});class LS{constructor(e=Tn){f(this,"params");f(this,"state");f(this,"terrain",{heightAt:()=>ai.groundY});f(this,"rateIntegral",ge());f(this,"governorIntegral",0);f(this,"governorSetpoint",0);f(this,"crashSpoolElapsed",null);f(this,"servoRoll",0);f(this,"servoPitch",0);f(this,"lastRates",ge());f(this,"lastTarget",ge());f(this,"filteredDerivative",ge());f(this,"filteredCorotatedDerivative",ge());f(this,"filteredBoost",ge());f(this,"relaxTarget",ge());f(this,"tailPitch",0);f(this,"tailPrecompPitch",0);f(this,"inflowWorld",ge());f(this,"lastScalarInflow",0);f(this,"hasInflowWorld",!1);f(this,"sustainedSeparation",0);f(this,"liftSeparation",0);f(this,"mainRotorStrikeExposure",0);f(this,"wakeInflow",0);f(this,"wakeAxial",0);f(this,"batterySag",0);this.params=structuredClone(e),this.reset()}setTerrain(e){this.terrain=e}reset(){this.state={position:ge(0,this.terrain.heightAt(0,0)+this.params.geometry.skidHeight+this.params.centerOfMass.y-this.params.mass*this.params.gravity/(4*this.params.ground.stiffness),0),velocity:ge(),attitude:tm(),rates:ge(),rotorSpeed:0,rotorPhase:0,tailPhase:0,inflow:0,collective:0,swashRoll:0,swashPitch:0,discRoll:0,discPitch:0,tailForce:0,tailAxialSpeed:0,cyclicPitch:0,rotorSeparation:0,maneuverTorque:0,wakeTurbulence:0,rotorChoke:0,bladeScrape:0,bladeScrapeSteepness:0,tailScrape:0,skidImpact:0,tailDamage:0,motorTorque:0,mainRotorTorque:0,thrust:0,aerodynamicTorque:0,acceleration:ge(),thrustWorld:ge(),windWorld:ge(),rateTarget:ge(),pid:{roll:_r(),pitch:_r(),yaw:_r()},time:0,grounded:!0,crashed:!1},this.rateIntegral=ge(),this.governorIntegral=0,this.governorSetpoint=0,this.crashSpoolElapsed=null,this.servoRoll=0,this.servoPitch=0,this.tailPitch=0,this.tailPrecompPitch=0,this.inflowWorld=ge(),this.lastScalarInflow=0,this.hasInflowWorld=!1,this.sustainedSeparation=0,this.liftSeparation=0,this.mainRotorStrikeExposure=0,this.wakeInflow=0,this.wakeAxial=0,this.batterySag=0,this.resetController()}resetAfterCrash(e=!1){this.reset(),e&&(this.crashSpoolElapsed=0)}resetController(){this.rateIntegral=ge(),this.lastRates={...this.state.rates},this.lastTarget={...this.state.rateTarget},this.relaxTarget={...this.state.rateTarget},this.filteredDerivative=ge(),this.filteredCorotatedDerivative=ge(),this.filteredBoost=ge()}spinUp(e=2100,t){this.reset();const i=this.state,a=this.params,s=Mr(e,a.motor.rpmRange)*Math.PI/30;if(!(s>0))return;const r=Ro(s,0,0,ge(),a),o=sn(s,a),c=Zl(s,0,a),l=z(-r.torque/a.tailArm,c.min,c.max),d=a.motor.friction,h=Gr(t??a.motor.torquePercent,a),u=h.strength*Math.min(a.motor.maxTorque,a.motor.maxPower/Math.max(s,30)),m=z(r.torque+d+zi(l,s,a),0,u);i.rotorSpeed=s,i.thrust=0,i.aerodynamicTorque=r.torque,i.mainRotorTorque=m-zi(l,s,a)-d,i.tailForce=l,i.motorTorque=m,this.tailPitch=this.tailPrecompPitch=o>1e-6?z(l/o,-1,1):0,this.hasInflowWorld=!0,this.governorSetpoint=s;const v=a.motor.loadFeedforward*Hr(s,0,0,0,0,0,0,h.ffScale,a);this.governorIntegral=h.ki>1e-9?z((m-v)/h.ki,-u/h.ki,u/h.ki):0}hover(e=2100){this.reset();const t=this.state,i=this.params,a=Mr(e,i.motor.rpmRange)*Math.PI/30,s=i.mass*i.gravity;let r=0,o=Jl(a,s,i),c=o.torque;for(let m=0;m<20;m++)o=Jl(a,Math.sqrt(Math.max(1,s*s-r*r)),i),c=o.torque+i.motor.friction+zi(r,a,i),r=z(-o.torque/i.tailArm,-sn(a,i),sn(a,i));const l=Math.atan2(-r,o.thrust);t.position.y=this.terrain.heightAt(0,0)+1.5,t.attitude=im(ge(1,0,0),l),t.rotorSpeed=a,t.collective=o.pitch,t.inflow=o.inflow,t.thrust=o.thrust,t.aerodynamicTorque=o.torque,t.motorTorque=c,t.mainRotorTorque=o.torque,t.tailForce=r,t.grounded=!1;const d=sn(a,i);this.tailPitch=this.tailPrecompPitch=d>1e-6?r/d:0,t.thrustWorld=Ze(t.attitude,ge(0,t.thrust,0)),this.inflowWorld=St(Ze(t.attitude,ge(0,1,0)),-t.inflow),this.lastScalarInflow=t.inflow,this.wakeInflow=t.inflow,this.hasInflowWorld=!0,this.governorSetpoint=a;const h=Gr(i.motor.torquePercent,i),u=i.motor.loadFeedforward*Hr(a,o.pitch,0,0,0,0,0,h.ffScale,i);return this.governorIntegral=(c-u)/h.ki,o.pitch/i.rotor.maxPitch}step(e,t){if(!(e>0&&e<=.01))throw new Error("Physics step must be in (0, 0.01] seconds.");const i=Math.ceil(e/.002),a=e/i;for(let s=0;s<i&&!this.state.crashed;s++)this.integrateStep(a,t)}integrateStep(e,t){var hc,uc;const i=this.state,a=this.params;if(i.crashed)return;if((uc=(hc=this.terrain).intersects)!=null&&uc.call(hc,i.position,i.attitude,a)){i.crashed=!0;return}i.time+=e;const s=ts(i.attitude);if(t.windWorld)i.windWorld=ge(Number.isFinite(t.windWorld.x)?t.windWorld.x:0,Number.isFinite(t.windWorld.y)?t.windWorld.y:0,Number.isFinite(t.windWorld.z)?t.windWorld.z:0);else{const pe=Math.max(0,t.wind);i.windWorld=ge(pe*.15*Math.sin(i.time*.67),0,pe*(1+.12*Math.sin(i.time*.39)))}const r=Ze(s,Ye(i.velocity,St(i.windWorld,-1))),o=i.rotorSpeed/(2100*Math.PI/30),c=Ye(i.position,Ze(i.attitude,ge(-a.centerOfMass.x,a.headHeight,-a.centerOfMass.z))),l=ES(i.position,i.velocity,i.attitude,i.rates,c,Ze(i.attitude,ge(0,1,0)),i.rotorSpeed,this.terrain.heightAt(c.x,c.z),a,this.terrain.heightAt);if(i.bladeScrape=l.mainScrape,i.bladeScrapeSteepness=l.mainSteepness,i.tailScrape=l.tailScrape,this.mainRotorStrikeExposure=l.mainStrikeRate>0?this.mainRotorStrikeExposure+l.mainStrikeRate*e:Math.max(0,this.mainRotorStrikeExposure-28*e),i.tailDamage=z(Math.max(i.tailDamage,l.tailDamageFloor)+l.tailDamageRate*e,0,1),l.crashed||this.mainRotorStrikeExposure>=7){i.crashed=!0;return}const d=1-i.tailDamage,h=sn(i.rotorSpeed,a,d),u=r.z+a.tailArm*i.rates.y,m=a.tailArm*i.rates.y+r.z/(1+(Math.hypot(r.x,r.y)/6)**2);i.tailAxialSpeed=m;const v=Zl(i.rotorSpeed,u,a,d);i.tailDamage>0&&(i.tailForce=h>1e-6?z(this.tailPitch*h,v.min,v.max):0);const _=Ze(s,ge(0,1,0)),g=Math.atan2(-_.z,_.y),b=Math.atan2(_.x,Math.hypot(_.y,_.z)),E=a.mass*a.gravity,T=Math.atan2(-i.tailForce,Math.sqrt(Math.max(1,E*E-i.tailForce*i.tailForce))),x=(t.rates.pitchMax??t.rates.cyclic)*Math.PI/180,y=t.rates.cyclic*Math.PI/180,S=i.rateTarget=ge(t.assist?z((t.roll*a.controls.maxAssistTilt+T-g)*4,-y,y):As(t.roll,t.rates,"cyclic"),-As(t.yaw,t.rates,"yaw"),t.assist?z((-t.pitch*a.controls.maxAssistTilt-b)*4,-x,x):-As(t.pitch,t.rates,"pitch")),A=Ye(S,St(i.rates,-1)),w=ge(a.inertia.x*i.rates.x,a.inertia.y*i.rates.y,a.inertia.z*i.rates.z),R=Jt(i.rates,w),P=ge(),I=Math.max(.1,a.hubStiffness*o**2+a.headHeight*i.thrust),N=t.fbl,O=i.rates.y*e,L=z(1-Math.abs(S.y-this.relaxTarget.y)/(35*Math.PI/180),0,1),B={errorRotation:N.errorRotation,errorRotationGain:N.errorRotationGain*L};this.rateIntegral=nm(this.rateIntegral,O,N),this.relaxTarget=tl(this.relaxTarget,O,B);const q=tl(this.lastRates,O,B),$=ge((i.rates.x-q.x)/e,(i.rates.y-this.lastRates.y)/e,(i.rates.z-q.z)/e),ne=ge(),k={x:Er("roll",N.roll),y:Er("yaw",N.yaw),z:Er("pitch",N.pitch)};for(const[pe,Et]of[["x","roll"],["y","yaw"],["z","pitch"]]){const ot=k[pe],Bt=i.pid[Et];this.filteredDerivative[pe]=mi(this.filteredDerivative[pe],(i.rates[pe]-this.lastRates[pe])/e,1/(2*Math.PI*N.dCutoff),e),this.filteredCorotatedDerivative[pe]=mi(this.filteredCorotatedDerivative[pe],$[pe],1/(2*Math.PI*N.dCutoff),e),this.filteredBoost[pe]=mi(this.filteredBoost[pe],(S[pe]-this.lastTarget[pe])/e,1/(2*Math.PI*N.bCutoff),e),this.relaxTarget[pe]=mi(this.relaxTarget[pe],S[pe],1/(2*Math.PI*N.relaxCutoff),e),this.lastRates[pe]=i.rates[pe],this.lastTarget[pe]=S[pe],Bt.p=a.inertia[pe]*ot.p*A[pe],Bt.d=-a.inertia[pe]*ot.d*this.filteredDerivative[pe],Bt.ff=ot.steadyFf*a.angularDamping[pe]*S[pe]+(pe==="y"?-Ql(S.y,a):0)+a.inertia[pe]*ot.boost*this.filteredBoost[pe],ne[pe]=Bt.p+Bt.d+Bt.ff+R[pe]}const re=(ne.x+a.inertia.x*k.x.i*this.rateIntegral.x)/I+i.rates.x*a.rotor.flapRateTime,ae=-(ne.z+a.inertia.z*k.z.i*this.rateIntegral.z)/I-i.rates.z*a.rotor.flapRateTime,me=Math.hypot(re,ae);for(const[pe,Et]of[["x","roll"],["y","yaw"],["z","pitch"]]){const ot=N[Et],Bt=k[pe],Yt=i.pid[Et],Wn=ne[pe]+a.inertia[pe]*Bt.i*this.rateIntegral[pe],Pn=pe==="y"?Math.abs(Wn-i.mainRotorTorque)<h*a.tailArm:me<a.rotor.maxDiscTilt,wa=pe==="y"?(Wn-i.mainRotorTorque)*A.y<0:pe==="x"?re*A.x<0:-ae*A.z<0;if(!i.grounded&&o>.3){const _a=(pe==="y"?0:L)*z((Math.abs(i.rates.y)-4.2)/2.2,0,1),ff=(14+66*_a)*Math.PI/180,pf=14+86*_a,mf=z(1-Math.abs(S[pe]-this.relaxTarget[pe])/ff,0,1),gf=z(1-Math.abs(this.filteredCorotatedDerivative[pe])/pf,0,1),bf=mf*gf;if(Pn||wa){const vf=A[pe]*this.rateIntegral[pe]<0?1:bf;this.rateIntegral[pe]=z(this.rateIntegral[pe]+A[pe]*e*vf,-il,il)}}else this.rateIntegral[pe]=0;ot.i===0&&(this.rateIntegral[pe]=0),Yt.i=a.inertia[pe]*Bt.i*this.rateIntegral[pe],P[pe]=ne[pe]+Yt.i}const le=z((i.rotorSpeed-40)/40,0,1),ze=dS(a),Xe=le*ze.stiffnessRatio,Re=Xe-le*i.rates.y*a.rotor.discTime,Q=P.x/I+i.rates.x*a.rotor.flapRateTime,Y=-P.z/I-i.rates.z*a.rotor.flapRateTime,we=Math.hypot(Q,Y),Ie=we>=a.rotor.maxDiscTilt;i.pid.roll.saturated=Ie&&Math.abs(Q)>1e-6,i.pid.pitch.saturated=Ie&&Math.abs(Y)>1e-6;const be=Ie?a.rotor.maxDiscTilt/we:1,Ve=Q*be,tt=Y*be,qe=tt-Re*Ve,Ke=Re*tt+Ve,nt=(pe,Et,ot=a.controls.servoSpeed)=>pe+z(Et-pe,-ot*e,ot*e),$e=i.collective;i.collective=nt(i.collective,ar(t.collective,t.rates.collectiveExpo??0)*a.rotor.maxPitch,a.controls.collectiveSpeed);const Je=(i.collective-$e)/e,Qe=Ke-this.servoRoll,fe=qe-this.servoPitch,ce=Math.hypot(Qe,fe),ee=a.controls.servoSpeed*Math.hypot(1,Re)*e,F=ce>ee?ee/ce:1;this.servoRoll+=Qe*F,this.servoPitch+=fe*F,i.swashRoll=this.servoRoll,i.swashPitch=this.servoPitch;const Ae=2*Math.PI/Math.max(i.rotorSpeed,40),ve=le*i.rotorSeparation,D=ve>this.sustainedSeparation?8:2;this.sustainedSeparation=mi(this.sustainedSeparation,ve,D*Ae,e);const M=z((this.sustainedSeparation-.275)/.215,0,1),H=M*M*(3-2*M)*le*z(a.rotor.maneuverLoadScale*a.rotor.stallCyclicLoss/.85,0,1);i.rotorChoke=H;const V=1-.88*H,J=le*z(ze.lockNumber/16,.15,.6)*a.rotor.flapRateTime*.35,se=this.servoPitch*V+i.rates.x*J,he=this.servoRoll*V+i.rates.z*J,X=Xe-i.rates.y*a.rotor.discTime,te=1+X*X,ue=(se+X*he)/te+i.rates.z*a.rotor.flapRateTime,De=(-X*se+he)/te-i.rates.x*a.rotor.flapRateTime,_e=Math.exp(-e/a.rotor.discTime),xe=-i.rates.y*e,He=Math.cos(xe),Ce=Math.sin(xe),je=i.discPitch-ue,U=i.discRoll-De;i.discPitch=ue+_e*(He*je+Ce*U),i.discRoll=De+_e*(-Ce*je+He*U);const ye=ge(Math.sin(i.discPitch),1,Math.sin(i.discRoll)),oe=St(ye,1/si(ye)),Se=Ze(i.attitude,oe);!this.hasInflowWorld||Math.abs(i.inflow-this.lastScalarInflow)>1e-9?(this.inflowWorld=St(Se,-i.inflow),this.hasInflowWorld=!0):i.inflow=-nn(Se,this.inflowWorld);const Me=nn(r,oe),de=ge(Math.sqrt(Math.max(0,nn(r,r)-Me*Me)),Me,0),Fe=i.rotorSpeed>1?Math.max(0,i.rotorSpeed-i.rates.y):i.rotorSpeed,Ue=uu(Fe,i.collective,i.inflow,de,a),ht=1/(1+Re*Re),We=(this.servoPitch+Re*this.servoRoll)*ht,Ht=(-Re*this.servoPitch+this.servoRoll)*ht;i.cyclicPitch=yS(Ht,We,i.rates,Fe,a);const xt=SS(Ue,Fe,i.collective,i.cyclicPitch,Me,i.inflow,oe,i.rates,i.rotorSeparation,e,a,i.wakeTurbulence,H,this.liftSeparation);this.liftSeparation=xt.liftSeparation,i.rotorSeparation=xt.separation,i.maneuverTorque=xt.dragTorque+xt.workTorque;const An=St(Se,xt.thrust),xi=Math.abs(xt.thrust)>1e-6?z(An.y/Math.abs(xt.thrust),0,1):0,hn=this.terrain.heightAt(c.x,c.z),Mt=xt.thrust*pS(c.y-hn,a.rotor.radius,xi),Rn=fS(c.y-hn,a.rotor.radius,xi),un=St(oe,Mt),ie=St(Se,Mt),Oe=Math.PI*a.rotor.radius**2,ut=Math.sqrt(a.mass*a.gravity/Math.max(2*a.density*Oe,.05)),ft=a.rotor.axialCushion>0?Math.max(4*a.rotor.inflowTime,.12)/(1+(de.x+.85*Math.abs(Me))/Math.max(1.6*ut,3)):0;this.wakeAxial=ft>0?mi(this.wakeAxial,Me,ft,e):Me;const hi=fu(Mt,ge(de.x,this.wakeAxial,0),a)*Rn,yi=Se.y**2*Math.exp(-((Math.hypot(i.rates.x,i.rates.z)/2)**2));this.wakeInflow=mi(this.wakeInflow,i.inflow,a.rotor.inflowTime,e);const va=Math.hypot(de.x,.4*Me);i.wakeTurbulence=mS(i.wakeTurbulence,hi,this.wakeInflow,va,a.rotor.radius,e,yi);const Pt=hS(Fe,de.x,de.y+i.inflow,a);for(const pe of["x","y","z"])this.inflowWorld[pe]=mi(this.inflowWorld[pe],-Se[pe]*hi,Pt,e);if(Math.hypot(i.rates.x,i.rates.z)<2.5){const pe=nn(Se,this.inflowWorld),Et=Math.exp(-e/.018);for(const ot of["x","y","z"]){const Bt=Se[ot]*pe;this.inflowWorld[ot]=Bt+(this.inflowWorld[ot]-Bt)*Et}}i.inflow=-nn(Se,this.inflowWorld),this.lastScalarInflow=i.inflow,i.thrust=Mt,xt.torque+=l.scrapeTorque,i.aerodynamicTorque=xt.torque;const Ut=i.rotorSpeed,Fi=i.rates.y,fn=ge(0,0,xS(r.x,r.z,si(i.rates),a)),Cn=Math.max(Fe*a.rotor.radius,40),ji=z((Ut-40)/40,0,1),ui=Ye(r,St(oe,-Me)),Ni=si(ui),C=Ni>1e-6?St(ui,Ue.dragX/Ni):ge(),G=.5*.018*(a.rotor.liftSlope*i.cyclicPitch)**2+.5*a.rotor.stallDrag*i.rotorSeparation,K=.25*a.density*a.rotor.blades*a.rotor.chord*Math.max(0,a.rotor.radius**2-a.rotor.root**2)*Fe*G,j=St(ui,-ji*a.rotor.maneuverLoadScale*K),W=St(ui,-.13*ji*Math.abs(Mt)/Cn),Te=Ye(Ye(C,j),W),Le=Math.max(1.15*ut,2),Ee=(Ni/Le)**2,Ne=1/((1+Ee)*Math.sqrt(1+Ee)),Be=.165*ji*a.density*Oe*ut*Ne,it=Math.max(1.8*ut,3),st=it*Math.tanh(Me/it),Ge=Math.exp(-((Math.hypot(i.rates.x,i.rates.z)/3.2)**2)),yt=Rn*Rn,Nt=-a.rotor.axialCushion*ji*Ge*yt*a.density*Oe*ut*Ne*st,at=Ye(Ye(Te,St(ui,-Be)),St(oe,Nt));for(const pe of["x","y","z"])at[pe]+=a.bodyDragScale*(-.5*a.density*a.dragArea[pe]*r[pe]*Math.abs(r[pe])-.02*r[pe]);const bt=Math.hypot(r.x,r.z),Rt=z((bt-18)/16,0,1),_di=Rt*Rt*(3-2*Rt),_ui=bt/Cn,_mt=Math.min(_ui,.85),_Lt=_ui>1e-6?_mt/_ui:0,_fi=r.x/Cn*_Lt,_wt=r.z/Cn*_Lt,_Si=(Me+i.inflow)/Cn,_ki=Math.max(0,a.hubStiffness*o**2*xt.cyclicEfficiency+a.headHeight*i.thrust),_Kn=.28*_di*ji*2*(4/3*i.collective-_Si)/Math.max(.5,1-.5*_mt*_mt),Ot=_ki*_Kn;let rt=Ye(Ye(Jt(ge(-a.centerOfMass.x,a.headHeight,-a.centerOfMass.z),un),Jt(ge(-a.tailArm,a.tailHeight,0),fn)),ge(a.hubStiffness*i.discRoll*o**2*xt.cyclicEfficiency-Ot*_wt,Ql(i.rates.y,a),-a.hubStiffness*i.discPitch*o**2*xt.cyclicEfficiency+Ot*_fi));for(const pe of["x","y","z"]){const Et=pe==="y"?0:a.rotor.stallDamping*H;rt[pe]-=(a.angularDamping[pe]+Et)*i.rates[pe]}const ei=ge(a.inertia.x*i.rates.x,a.inertia.y*i.rates.y,a.inertia.z*i.rates.z),Kt=Jt(i.rates,ei),fi=Mr(t.targetRPM,a.motor.rpmRange),Ei=z(Ut/(a.motor.startupEndRPM*Math.PI/30),0,1);let mt=2100*Math.PI/30/a.motor.spoolTime*(a.motor.startupRateFraction+(1-a.motor.startupRateFraction)*Ei**2);const Lt=this.governorSetpoint;t.motor||(this.crashSpoolElapsed=null);const Ti=this.crashSpoolElapsed!==null;let wt=0;this.crashSpoolElapsed!==null?(this.crashSpoolElapsed=Math.min(1.5,this.crashSpoolElapsed+e),wt=this.crashSpoolElapsed/1.5,this.governorSetpoint=fi*Math.PI/30*wt**2*(3-2*wt),mt=Math.max(mt,Math.abs(this.governorSetpoint-Lt)/e),this.crashSpoolElapsed>=1.5&&(this.crashSpoolElapsed=null)):this.governorSetpoint=t.motor?Math.min(fi*Math.PI/30,this.governorSetpoint+mt*e):0;const Ai=t.motor?a.rotor.inertia*Math.max(0,(this.governorSetpoint-Lt)/e):0,pi=Gr(t.governorStrength??a.motor.torquePercent,a,Ti),ns=Ti?Ai*(1+.22*(1-wt)):Ai,lf=pi.clamped,rr=pi.strength,or=pi.kp,pn=pi.ki,mn=this.governorSetpoint-Ut,xa=t.motor&&lf>=100;if(!t.motor||xa)this.batterySag=mi(this.batterySag,0,.45,e);else{const pe=Math.max(rr*a.motor.maxPower,1),Et=i.motorTorque*Math.max(Ut,30)/pe,ot=pi.maxSag*z((Et-.45)/.5,0,1);this.batterySag=mi(this.batterySag,ot,ot>this.batterySag?.26:.45,e)}const Ki=(xa?1:1-this.batterySag)*rr*Math.min(a.motor.maxTorque,a.motor.maxPower/Math.max(Ut,30)),cr=1-Math.exp(-e/a.tailResponseTime),rc=pe=>h>1e-6?-pe/(a.tailArm*h):0,oc=pe=>{if(h<=1e-6)return 0;const Et=rc(pe),ot=(Et-this.tailPrecompPitch)*(1-cr)/cr;return Et+ot+P.y/(a.tailArm*h)},as=pe=>{if(h<=1e-6)return 0;const Et=h*(this.tailPitch+(z(oc(pe),-1,1)-this.tailPitch)*cr);return z(Et,v.min,v.max)},ya=Ut>0?a.motor.friction:0,df=Ht*Ht+We*We,hf=Math.hypot(S.x,S.z),lr=a.motor.loadFeedforward*Hr(Ut,i.collective,Je,df,hf,t.yaw,ns,pi.ffScale,a),cc=Ut+z(mn,-mt*e,mt*e);if(xa){const pe=(cc-Ut)/e,Et=rt.y+l.moment.y-Kt.y;let ot=Et/(a.inertia.y+a.rotor.inertia);for(let Bt=0;Bt<24;Bt++){const Yt=xt.torque+a.rotor.inertia*(pe-ot),Wn=as(Yt);ot=(Et+xt.torque+a.rotor.inertia*pe+a.tailArm*Wn)/(a.inertia.y+a.rotor.inertia)}i.mainRotorTorque=xt.torque+a.rotor.inertia*(pe-ot),i.tailForce=as(i.mainRotorTorque),i.motorTorque=i.mainRotorTorque+ya+zi(i.tailForce,Ut,a,d,m),this.governorIntegral=z((i.motorTorque-lr-or*mn)/pn,-Ki/pn,Ki/pn),i.rotorSpeed=cc}else{const pe=lr+or*mn+pn*this.governorIntegral;if(t.motor&&(pe>0&&pe<Ki||pe>=Ki&&mn<0||pe<=0&&mn>0)){const Yt=mn<0&&this.governorIntegral>.06*(Ki/Math.max(pn,1e-6))?2.5:1;this.governorIntegral=z(this.governorIntegral+mn*Yt*e,-Ki/pn,Ki/pn)}t.motor||(this.governorIntegral=0);const Et=a.motor.responseTime/(t.motor?rr:1);i.motorTorque=mi(i.motorTorque,t.motor?z(lr+or*mn+pn*this.governorIntegral,0,Ki):0,Et,e),i.motorTorque=z(i.motorTorque,0,Ki);let ot=i.motorTorque-zi(i.tailForce,Ut,a,d,m)-ya;for(let Yt=0;Yt<12;Yt++)ot=i.motorTorque-zi(as(ot),Ut,a,d,m)-ya;i.tailForce=as(ot);const Bt=zi(i.tailForce,Ut,a,d,m);i.mainRotorTorque=i.motorTorque-Bt-ya}i.pid.yaw.saturated=h>1e-6?Math.abs(oc(i.mainRotorTorque))>=1||i.tailForce<=v.min+1e-6||i.tailForce>=v.max-1e-6:Math.abs(P.y-i.mainRotorTorque)>1e-6,this.tailPrecompPitch=rc(i.mainRotorTorque),this.tailPitch=h>1e-6?z(i.tailForce/h,-1,1):0;const lc=ge(0,0,i.tailForce);let dr=Ye(Ze(i.attitude,Ye(Ye(Ye(un,lc),fn),at)),ge(0,-a.mass*a.gravity,0)),hr=Ye(rt,Ye(Jt(ge(-a.tailArm,a.tailHeight,0),lc),ge(0,i.mainRotorTorque,0)));dr=Ye(dr,l.force),hr=Ye(hr,l.moment),i.thrustWorld=ie,i.acceleration=St(dr,1/a.mass);let Yi=Ye(i.velocity,St(i.acceleration,e));const ur=Ye(hr,St(Kt,-1));let Ri=Ye(i.rates,ge(ur.x/a.inertia.x*e,ur.y/a.inertia.y*e,ur.z/a.inertia.z*e));const uf=i.grounded;i.grounded=!1;let fr=1/0,ss=0,rs=1/0,dc=0;const qn=[],Sa=a.geometry;for(const pe of[-Sa.skidHalfLength,Sa.skidHalfLength])for(const Et of[-Sa.skidHalfWidth,Sa.skidHalfWidth]){const ot=ge(pe-a.centerOfMass.x,-Sa.skidHeight-a.centerOfMass.y,Et-a.centerOfMass.z),Bt=Ze(i.attitude,ot),Yt=i.position.y+Bt.y-this.terrain.heightAt(i.position.x+Bt.x,i.position.z+Bt.z);fr=Math.min(fr,Yt);const Wn=Ye(i.velocity,Ze(i.attitude,Jt(i.rates,ot))),Pn=Ye(Yi,Ze(i.attitude,Jt(Ri,ot)));if(Yt>=0&&Yt+Pn.y*e>=0)continue;const wa=Yt<0?Math.min(Wn.y,Pn.y):Pn.y;if(wa<-6||_.y<.42||Yt<-.2){const _a=Yt>0&&Pn.y<-1e-6?z(Yt/(-Pn.y*e),0,1):0;_a<rs&&(rs=_a,dc=-wa);continue}qn.push({local:ot,height:Yt}),ss=Math.max(ss,-wa)}if(rs<=1){const pe=rs*e;pe>0&&(i.velocity=Yi,i.position=Ye(i.position,St(Yi,pe)),i.attitude=fo(i.attitude,St(Ye(i.rates,Ri),.5),pe),i.rates=Ri,i.rotorPhase=(i.rotorPhase+i.rotorSpeed*pe)%(Math.PI*2),i.tailPhase=(i.tailPhase+fa(i.rotorSpeed,a)*pe)%(Math.PI*2)),i.skidImpact=Math.max(i.skidImpact,z((dc-.35)/3.8,0,1)),i.grounded=!0,i.crashed=!0;return}if(qn.length){const pe=AS(Yi,Ri,i.attitude,qn,a.mass,a.inertia,e,a.ground.stiffness,a.ground.damping);Yi=pe.velocity,Ri=pe.rates;const Et=[];for(let ot=0;ot<qn.length;ot++)(qn[ot].height<0||pe.impulses[ot]>0)&&(i.grounded=!0),pe.impulses[ot]>0&&Et.push({local:qn[ot].local,normalImpulse:pe.impulses[ot]});if(Et.length){const ot=RS(Yi,Ri,i.attitude,Et,a.mass,a.inertia,a.ground.friction);Yi=ot.velocity,Ri=ot.rates}i.acceleration=St(Ye(Yi,St(i.velocity,-1)),1/e),xa&&(i.mainRotorTorque=xt.torque+a.rotor.inertia*(i.rotorSpeed-Ri.y-(Ut-Fi))/e,i.motorTorque=i.mainRotorTorque+ya+zi(i.tailForce,Ut,a,d,m))}if(i.grounded&&(!uf||ss>.7)){const pe=z((ss-.35)/3.8,0,1);i.skidImpact=Math.max(i.skidImpact*Math.exp(-e/.06),pe)}else i.skidImpact*=Math.exp(-e/.06),i.skidImpact<1e-4&&(i.skidImpact=0);if(!xa)if(Ut<=0&&i.motorTorque<=0&&Math.abs(xt.torque)<=a.motor.friction)i.rotorSpeed=0;else{const pe=Ut-Fi+(i.mainRotorTorque-xt.torque)/a.rotor.inertia*e;i.rotorSpeed=Math.max(0,pe+Ri.y)}i.rotorPhase=(i.rotorPhase+i.rotorSpeed*e)%(Math.PI*2),i.tailPhase=(i.tailPhase+fa(i.rotorSpeed,a)*e)%(Math.PI*2),i.velocity=Yi,i.position=Ye(i.position,St(i.velocity,e)),i.attitude=fo(i.attitude,St(Ye(i.rates,Ri),.5),e),i.rates=Ri,(!Number.isFinite(si(i.position)+si(i.rates))||si(i.rates)>150||fr<-.2)&&(i.crashed=!0)}}function DS(n,e,t){const i=n.grounded||n.crashed||!(e>0)?0:Math.min(e,.008);if(t.position.x=n.position.x+n.velocity.x*i,t.position.y=n.position.y+n.velocity.y*i,t.position.z=n.position.z+n.velocity.z*i,i>0){const a=fo(n.attitude,n.rates,i);t.attitude.x=a.x,t.attitude.y=a.y,t.attitude.z=a.z,t.attitude.w=a.w}else t.attitude.x=n.attitude.x,t.attitude.y=n.attitude.y,t.attitude.z=n.attitude.z,t.attitude.w=n.attitude.w;return t}class kS{constructor(){f(this,"dt",1/250);f(this,"accumulator",0);f(this,"droppedTime",0)}advance(e,t){const i=z(e,0,.1);this.droppedTime+=Math.max(0,e-i),this.accumulator+=i;let a=0;for(;this.accumulator+1e-10>=this.dt&&a<25;)t(this.dt),this.accumulator=Math.max(0,this.accumulator-this.dt),a++;return this.accumulator/this.dt}reset(){this.accumulator=0,this.droppedTime=0}}const bu="roto.graphics.v1",vu=50,xu=125,Co=5,IS=[0,30,60,90,120,144],Ko=()=>({version:2,preset:"medium",detail:"medium",resolutionScale:100,antialias:!0,fpsLimit:0});function Yo(n,e=100){if(typeof n!="number"||!Number.isFinite(n))return e;const t=Math.max(vu,Math.min(xu,n));return Math.round(t/Co)*Co}function yu(n){return typeof n=="number"&&IS.includes(n)}function Su(n){const e=Ko();if(!n||typeof n!="object"||Array.isArray(n))return e;const t=n;if(t.version===2?(e.detail=Us(t.detail)?t.detail:"medium",e.preset=Us(t.preset)?t.preset:"custom"):e.preset="custom",e.resolutionScale=Yo(t.resolutionScale,e.resolutionScale),typeof t.antialias=="boolean"&&(e.antialias=t.antialias),yu(t.fpsLimit)&&(e.fpsLimit=t.fpsLimit),e.preset!=="custom"){const i=Wt[e.preset];(e.detail!==e.preset||e.resolutionScale!==i.resolutionScale||!e.antialias)&&(e.preset="custom")}return e}function FS(n){try{const e=n==null?void 0:n.getItem(bu);if(e)return Su(JSON.parse(e))}catch{}return Ko()}function Ca(n,e){try{if(!n)return!1;const t=Su(e);return n.setItem(bu,JSON.stringify(t)),!0}catch{return!1}}function NS(n,e,t=8192,i=1920,a=1080,s=0){const r=Number.isFinite(e)&&e>0?Math.min(e,2):1,o=Yo(n)/100,c=Math.max(.5,r*o),l=Number.isFinite(i)?Math.max(1,i):1,d=Number.isFinite(a)?Math.max(1,a):1,h=Math.max(1,t)/Math.max(l,d),u=Number.isFinite(s)&&s>0?Math.sqrt(s/(l*d)):1/0;return Math.min(c,h,u)}function US(n,e){Object.assign(n,{preset:e,detail:e,resolutionScale:Wt[e].resolutionScale,antialias:!0})}function OS(){let n=-1/0;return{shouldRender(e,t){if(t<=0)return n=-1/0,!0;const i=1e3/t;return e<n-1.5?!1:(n=n===-1/0||e-n>i?e+i:n+i,!0)},reset(){n=-1/0}}}function BS(n,e,t,i){const a=[{value:0,label:p("m0318")},{value:144,label:"144 FPS"},{value:120,label:"120 FPS"},{value:90,label:"90 FPS"},{value:60,label:"60 FPS"},{value:30,label:p("m0319")}];n.innerHTML=`
    <div class="sim-settings-caption">
      <span>${p("m0320")} <small data-graphics="res-badge"></small></span>
      <button type="button" class="text-button sim-reset-btn" data-action="reset-graphics">${p("m0026")}</button>
    </div>
    <div class="sim-settings-list">
      <div class="sim-setting-card">
        <label class="sim-setting-info" for="gfx-preset">
          <span class="sim-setting-title"><strong>${p("m0321")}</strong><small>QUALITY</small></span>
          <span class="sim-setting-desc">${p("m0322")}</span>
        </label>
        <select id="gfx-preset" class="sim-select" aria-label="${p("m0321")}">
          ${To.map(b=>`<option value="${b}">${Vl[b]}</option>`).join("")}
          <option value="custom">${p("m0078")}</option>
        </select>
      </div>
      <div class="sim-setting-card">
        <label class="sim-setting-info" for="gfx-detail">
          <span class="sim-setting-title"><strong>${p("m0323")}</strong><small>DETAIL</small></span>
          <span class="sim-setting-desc" data-graphics="detail-description"></span>
        </label>
        <select id="gfx-detail" class="sim-select" aria-label="${p("m0323")}">${To.map(b=>`<option value="${b}">${Vl[b]}</option>`).join("")}</select>
      </div>
      <div class="sim-setting-card is-slider">
        <label class="sim-setting-info" for="gfx-resolution">
          <span class="sim-setting-title"><strong>${p("m0324")}</strong><small>RESOLUTION</small></span>
          <span class="sim-setting-desc">${p("m0325")}</span>
        </label>
        <div class="sim-slider-wrap">
          <div class="sim-range-box">
            <input type="range" id="gfx-resolution" min="${vu}" max="${xu}" step="${Co}" value="${e.resolutionScale}" aria-label="${p("m0326")}">
          </div>
          <output for="gfx-resolution" id="gfx-resolution-value">${e.resolutionScale}%</output>
        </div>
      </div>

      <div class="sim-setting-card">
        <label class="sim-setting-info" for="gfx-antialias">
          <span class="sim-setting-title"><strong>${p("m0327")}</strong><small>MSAA</small></span>
          <span class="sim-setting-desc">${p("m0328")}</span>
        </label>
        <div class="sim-inline-controls">
          <button type="button" class="sim-apply-reload" data-action="reload-aa" hidden>${p("m0329")}</button>
          <input type="checkbox" id="gfx-antialias" ${e.antialias?"checked":""}>
        </div>
      </div>

      <div class="sim-setting-card">
        <label class="sim-setting-info" for="gfx-fps-limit">
          <span class="sim-setting-title"><strong>${p("m0330")}</strong><small>MAX FPS</small></span>
          <span class="sim-setting-desc">${p("m0331")}</span>
        </label>
        <select id="gfx-fps-limit" class="sim-select" aria-label="${p("m0330")}">
          ${a.map(b=>`<option value="${b.value}"${e.fpsLimit===b.value?" selected":""}>${b.label}</option>`).join("")}
        </select>
      </div>
    </div>`;const s=n.querySelector("#gfx-resolution"),r=n.querySelector("#gfx-resolution-value"),o=n.querySelector('[data-graphics="res-badge"]'),c=n.querySelector("#gfx-antialias"),l=n.querySelector('[data-action="reload-aa"]'),d=n.querySelector("#gfx-fps-limit"),h=n.querySelector('[data-action="reset-graphics"]'),u=n.querySelector("#gfx-preset"),m=n.querySelector("#gfx-detail"),v=()=>{var x;const{width:b,height:E}=i.readBufferSize();o.textContent=b>0&&E>0?p("m0332",{v0:b,v1:E}):"";const T=Wt[e.detail];n.querySelector('[data-graphics="detail-description"]').textContent=(x=i.isProceduralField)!=null&&x.call(i)?p("m0334",{v0:e.detail==="low"?"1024":"2048",v1:e.detail==="low"?"":p("m0333")}):p("m0337",{v0:T.panorama==="low"?"1024":"2048",v1:T.shadowSize,v2:T.selfShadow?p("m0335"):"",v3:T.anisotropy,v4:T.bloom?p("m0336"):""})},_=()=>{u.value=e.preset,m.value=e.detail,s.value=String(e.resolutionScale),r.textContent=`${e.resolutionScale}%`,r.classList.toggle("is-accent",e.resolutionScale!==100),ua(s),c.checked=e.antialias,l.hidden=e.antialias===i.initialAntialias,d.value=String(e.fpsLimit),v()};_();const g=()=>{Ca(t,e),i.onChange(e),_()};return u.onchange=()=>{Us(u.value)?US(e,u.value):e.preset="custom",g()},m.onchange=()=>{Us(m.value)&&(e.detail=m.value),e.preset="custom",g()},s.oninput=()=>{e.resolutionScale=Yo(s.valueAsNumber),e.preset="custom",Ca(t,e),i.onChange(e),_()},c.onchange=()=>{e.antialias=c.checked,e.preset="custom",Ca(t,e),i.onChange(e),_()},l.onclick=()=>i.onReloadForAntialias(),d.onchange=()=>{const b=Number(d.value);e.fpsLimit=yu(b)?b:0,Ca(t,e),i.onChange(e),_()},h.onclick=()=>{Object.assign(e,Ko()),Ca(t,e),i.onChange(e),_()},{refreshResolutionBadge:v}}function GS(n){return/rubber|belt|riemen/i.test(n)?"rubber":/canopy|fuselage|tailtubepaint/i.test(n)?"paint":/carbon|composite/i.test(n)?"carbon":/plastic|polymer/i.test(n)?"plastic":/metal|steel|brass|aluminum|fastener/i.test(n)?"metal":"other"}class id{constructor(e,t){f(this,"mainBladeFade",{value:1});f(this,"tailBladeFade",{value:1});f(this,"originals",new Map);f(this,"variants",new Map);f(this,"level");f(this,"depthRange");this.depthRange=t,e.traverse(i=>{i instanceof et&&this.originals.set(i,i.material)})}setQuality(e,t){if(this.level===e)return;this.level=e;const i=Wt[e];for(const[a,s]of this.originals){const r=/^(MainBlade|Hauptrotorblatt)/.test(a.name)?"main":/^(TailBlade|Heckrotorbla)/.test(a.name)?"tail":"body";a.geometry.hasAttribute("bakedAO")||a.geometry.setAttribute("bakedAO",new Oh(new Uint8Array(a.geometry.getAttribute("position").count).fill(255),1,!0));const o=c=>{const l=`${c.uuid}-${r}-${e}`;let d=this.variants.get(l);d||(d=this.makeMaterial(c,r,e),this.variants.set(l,d));for(const h of Object.values(d))if(h instanceof da){const u=Math.min(i.anisotropy,t);h.anisotropy!==u&&(h.anisotropy=u,h.needsUpdate=!0)}return d};a.material=Array.isArray(s)?s.map(o):o(s)}}makeMaterial(e,t,i){const a=Wt[i],s=GS(e.name);let r=e.clone();if(e instanceof ki){if(a.material===3&&s==="paint"&&!(e instanceof Mi)){r.dispose();const u=new Mi;ki.prototype.copy.call(u,e),u.clearcoat=.5,u.clearcoatRoughness=.24,r=u}const h=r;s==="metal"&&(h.roughness=Math.max(.23,h.roughness)),s==="plastic"&&(h.metalness=Math.min(.08,h.metalness),h.roughness=Math.max(.34,h.roughness)),s==="carbon"&&(h.metalness=0,h.roughness=Math.max(.4,h.roughness)),s==="paint"&&(h.metalness=Math.min(.12,h.metalness),h.roughness=Math.min(.45,Math.max(.3,h.roughness))),s==="rubber"&&(h.metalness=0,h.roughness=.85)}const o=t==="tail"?this.tailBladeFade:this.mainBladeFade,c=r instanceof ki,l=c&&t==="body"&&a.material>=1,d=c&&t==="body"&&a.material>=2&&["carbon","metal","plastic","paint"].includes(s);return r.onBeforeCompile=h=>{if(a.contactHardening&&(h.uniforms.uShadowDepthRange=this.depthRange,h.fragmentShader=h.fragmentShader.replace("#include <shadowmap_pars_fragment>",cu())),l&&(h.vertexShader=`attribute float bakedAO;
varying float vBakedAO;
`+h.vertexShader,h.vertexShader=h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBakedAO = bakedAO;`),h.fragmentShader=`varying float vBakedAO;
`+h.fragmentShader,h.fragmentShader=h.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
          float localAO = mix(1.0, clamp(vBakedAO, 0.3, 1.0), 0.35);
          reflectedLight.indirectDiffuse *= localAO;
          reflectedLight.indirectSpecular *= mix(1.0, localAO, material.roughness);
          #ifdef USE_CLEARCOAT
            clearcoatSpecularIndirect *= mix(1.0, localAO, clearcoatRoughness);
          #endif
        `)),d){h.vertexShader=`varying vec3 vSurfacePosition;
`+h.vertexShader,h.vertexShader=h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSurfacePosition = position;`),h.fragmentShader=`varying vec3 vSurfacePosition;
`+h.fragmentShader;const u=s==="carbon"?2100:5100,m=s==="carbon"?25e-6:6e-6;h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          vec3 detailP = vSurfacePosition * ${u.toFixed(1)};
          float detailFootprint = max(length(dFdx(detailP)), length(dFdy(detailP)));
          float detailFade = 1.0 - smoothstep(0.7, 2.5, detailFootprint);
          float detailWave = sin(detailP.x + detailP.y) * sin(detailP.z - detailP.y);
          roughnessFactor = clamp(roughnessFactor + detailWave * detailFade * 0.035, 0.1, 1.0);
          float detailHeight = detailWave * detailFade * ${m.toFixed(6)};
        `),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
          vec3 rx = cross(sy, normal), ry = cross(normal, sx);
          float determinant = dot(sx, rx) * faceDirection;
          vec3 gradient = sign(determinant) * (dFdx(detailHeight) * rx + dFdy(detailHeight) * ry);
          normal = normalize(max(abs(determinant), 1e-12) * normal - gradient);
        `)}t!=="body"&&(h.uniforms.uBladeFade=o,h.fragmentShader=`uniform float uBladeFade;
`+h.fragmentShader,h.fragmentShader=h.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
          // Ordered coverage keeps solid blades depth-correct during the handoff.
          vec2 cell = mod(floor(gl_FragCoord.xy), 4.0);
          float threshold = mod(cell.x * 2.0 + cell.y * 3.0, 4.0) / 4.0 + mod(cell.y, 2.0) / 8.0;
          if (uBladeFade <= threshold) discard;
        `))},r.customProgramCacheKey=()=>`aircraft-quality-v1-${i}-${t}-${s}`,r}refresh(e){const t=this.level;for(const[i,a]of this.originals)i.material=a;for(const i of this.variants.values())i.dispose();this.variants.clear(),this.level=void 0,t&&this.setQuality(t,e)}dispose(){for(const[e,t]of this.originals)e.material=t;for(const e of this.variants.values())e.dispose();this.variants.clear(),this.originals.clear()}}const HS=1,zS="goblin-raw700",VS="goblin-raw700-v2",qS="c535df2ed9e82d5afe931624e410c10a42682f5738cf381c9fe227a5624e683f",WS="HELI-X11/resources/models/helicopter/Goblin_RAW_700",$S="R01",XS=[{file:"RAWfuselage2.webp",bytes:72670,sha256:"f10416f253511c4d000a24439b99f27709af65764c8aa2f06b42185fa046c7fd",width:1024,height:1024,mimeType:"image/webp"},{file:"RAWfuselage7.webp",bytes:119460,sha256:"6f061a6506eb2f857ab715a3e6e6f7895f725e26a9e340714a4bf7fc8579f046",width:1024,height:1024,mimeType:"image/webp"},{file:"RAWfuselage9.webp",bytes:102376,sha256:"cdb086acbe470d1a8008d9452e8373b6c6ecfd2c7d0fc5018c5b488ca11f943e",width:1024,height:1024,mimeType:"image/webp"},{file:"RAWfuselage10.webp",bytes:100892,sha256:"7afbf1d5e42df154aeef766547a6de4d426d57638296810c1ff1b3b67dd61038",width:1024,height:1024,mimeType:"image/webp"}],jS=[{id:"R01",label:"黄色",updatesRotors:!1,materials:[{material:"FuselageRaw",baseColor:"RAWfuselage1.png"}]},{id:"R02",label:"红色",updatesRotors:!1,materials:[{material:"FuselageRaw",baseColor:"RAWfuselage2.webp"}]},{id:"R07",label:"新橙色",updatesRotors:!1,materials:[{material:"FuselageRaw",baseColor:"RAWfuselage7.webp"}]},{id:"R09",label:"绿白",updatesRotors:!1,materials:[{material:"FuselageRaw",baseColor:"RAWfuselage9.webp"}]},{id:"R10",label:"粉白",updatesRotors:!1,materials:[{material:"FuselageRaw",baseColor:"RAWfuselage10.webp"}]}],KS={schemaVersion:HS,aircraftId:zS,modelId:VS,modelSha256:qS,source:WS,defaultLiveryId:$S,textures:XS,liveries:jS},YS=1,JS="omphobby-m7",ZS="omphobby-m7-v1",QS="06a4f0de3670c0f2289433b292c0e3328c3fc220882c98ba74cea8e1303cc54b",ew="HELI-X11/resources/models/helicopter/OMP_M7",tw="M01",iw=[{file:"M7canopy2.webp",bytes:101524,sha256:"ff3f87d0fff728aa3f5c8be2417514612ed99e009b6ea1878e4fe88e447b8647",width:1024,height:1024,mimeType:"image/webp"},{file:"M7canopy3.webp",bytes:94028,sha256:"8ef94d3126c128913519696d00eeb73a9249bc218c4cbd7176ea8b60b4f69287",width:1024,height:1024,mimeType:"image/webp"},{file:"M7canopy4.webp",bytes:96834,sha256:"01082561fead0ad088059ac92c2dffc895ee63d09266ca02d24e83d15ec9286f",width:1024,height:1024,mimeType:"image/webp"}],nw=[{id:"M01",label:"Topaz Gold 金色",updatesRotors:!1,materials:[{material:"M7canopyGold",baseColor:"M7canopy1.png"},{material:"M7canopyGoldDecals",baseColor:"M7canopy1.png"}]},{id:"M02",label:"Sunset Orange 橙色",updatesRotors:!1,materials:[{material:"M7canopyGold",baseColor:"M7canopy2.webp",surface:{metalness:0,roughness:.25,clearMetallicRoughnessMaps:!0}},{material:"M7canopyGoldDecals",baseColor:"M7canopy2.webp",surface:{metalness:0,roughness:.25,clearMetallicRoughnessMaps:!0}}]},{id:"M03",label:"Lime Yellow 黄色",updatesRotors:!1,materials:[{material:"M7canopyGold",baseColor:"M7canopy3.webp",surface:{metalness:0,roughness:.25,clearMetallicRoughnessMaps:!0}},{material:"M7canopyGoldDecals",baseColor:"M7canopy3.webp",surface:{metalness:0,roughness:.25,clearMetallicRoughnessMaps:!0}}]},{id:"M04",label:"Tropical Pink 粉色",updatesRotors:!1,materials:[{material:"M7canopyGold",baseColor:"M7canopy4.webp",surface:{metalness:0,roughness:.25,clearMetallicRoughnessMaps:!0}},{material:"M7canopyGoldDecals",baseColor:"M7canopy4.webp",surface:{metalness:0,roughness:.25,clearMetallicRoughnessMaps:!0}}]}],aw={schemaVersion:YS,aircraftId:JS,modelId:ZS,modelSha256:QS,source:ew,defaultLiveryId:tw,textures:iw,liveries:nw},sw=1,rw="omphobby-m4",ow="omphobby-m4-v1",cw="238ef13c042f9eb19cee0905257b58d3d94b43c75ad92e77bb7dfeb50802519d",lw="HELI-X11/resources/models/helicopter/OMP_M4",dw="M44",hw=[],uw=[{id:"M44",label:"红色",updatesRotors:!1,materials:[{material:"Canopy",baseColor:"M4canopy4.png"},{material:"CanopyDecals",baseColor:"M4canopy4.png"}]}],fw={schemaVersion:sw,aircraftId:rw,modelId:ow,modelSha256:cw,source:lw,defaultLiveryId:dw,textures:hw,liveries:uw},pw=1,mw="goosky-rs7-ultra",gw="goosky-rs7-ultra-v1",bw="db23738793e13e7fd1d1a82080473fa7e5449e3360c5d1531eb5a1bc582f9b6e",vw="HELI-X11/resources/models/helicopter/Goosky_RS7_Ultra",xw="G01",yw=[{file:"CanopyPink.webp",bytes:104004,sha256:"6cfb8e3da4383a0e6c104622113761d268f3d6cbb981b306a03ce00513cb6f63",width:2048,height:586,mimeType:"image/webp"},{file:"logoPink.webp",bytes:25212,sha256:"5380069d0c201b08845ce01ee240b723a6223c6d4c270b02d74faac0a8455439",width:632,height:512,mimeType:"image/webp"},{file:"TailFinPink.webp",bytes:4156,sha256:"187c58521884900f601dfa1e23707fa0a521dd7e75d23c844d10c1a5d5fe24c6",width:256,height:512,mimeType:"image/webp"},{file:"701Pink.webp",bytes:189714,sha256:"e04929acd47b9b0aad481793368148fa7ea2b6fbe14cdbcecb2e5915d9396dd8",width:2048,height:512,mimeType:"image/webp"},{file:"TailPink.webp",bytes:180486,sha256:"3e5a3ecd4a130b9a99dd45e38094f33c624a2cf246988eddac8efe07eb358c4e",width:2048,height:971,mimeType:"image/webp"},{file:"CanopyPurple.webp",bytes:95152,sha256:"5064446a46f7a33392b12ff9571a48409d00b40c56c30034d3ffb0f042f4ac2d",width:2048,height:586,mimeType:"image/webp"},{file:"logoPurple.webp",bytes:20248,sha256:"96746fa0d9cb8241ef468f7d82b9e5ecfcbf443d6ff3d1cb6cc82100796e6018",width:632,height:512,mimeType:"image/webp"},{file:"TailFinPurple.webp",bytes:4036,sha256:"39e63619a68e683d441bfd8c6958f11dfedcb53a87b2b75a26b51e3b555a87fd",width:256,height:512,mimeType:"image/webp"},{file:"701Purple.webp",bytes:184162,sha256:"8958b667c932df96ab184c452b52c0daf6f8939575dd9ca61315b97a7e9effd9",width:2048,height:512,mimeType:"image/webp"},{file:"TailPurple.webp",bytes:313432,sha256:"e6b4d99c12538e4586db50988c9e2cb6de7061f91b5c410f31ad9a4e31748eaa",width:2048,height:971,mimeType:"image/webp"},{file:"CanopyGreen.webp",bytes:93714,sha256:"922ba0a9fd3afcfc3832de3f3078441845ee742163eb08c28606973dcbbb9ef1",width:2048,height:586,mimeType:"image/webp"},{file:"logoGreen.webp",bytes:15222,sha256:"2d46632d8eee61c0dfa601abb1d6c7e5e82dc9a5b19a99ec17b1f0c3c4443f2c",width:632,height:512,mimeType:"image/webp"},{file:"TailFinGreen.webp",bytes:3364,sha256:"4c8901ddbea09a36dcc7516b2f7551c77e68ffca834cfce252cb6aecd9aed9b8",width:256,height:512,mimeType:"image/webp"},{file:"701Green.webp",bytes:212550,sha256:"087c32b6d8a10999614da4cfd191f69365369a4af1008556db38c91d3a8da670",width:2048,height:512,mimeType:"image/webp"},{file:"TailGreen.webp",bytes:320378,sha256:"438f3cb5b427b7f33dd50fc42ee87725d6899e1e645d51e5e7ba040dfdd28d9b",width:2048,height:971,mimeType:"image/webp"}],Sw=[{id:"G01",label:"红色",updatesRotors:!0,materials:[{material:"Canopy",baseColor:"CanopyRed.png"},{material:"Logo",baseColor:"logoRed.png"},{material:"TailFin",baseColor:"TailFinRed.png"},{material:"Blade",baseColor:"701Red.png"},{material:"Tailblade",baseColor:"TailRed.jpg"}]},{id:"G02",label:"粉色",updatesRotors:!0,materials:[{material:"Canopy",baseColor:"CanopyPink.webp"},{material:"Logo",baseColor:"logoPink.webp"},{material:"TailFin",baseColor:"TailFinPink.webp"},{material:"Blade",baseColor:"701Pink.webp"},{material:"Tailblade",baseColor:"TailPink.webp"}]},{id:"G03",label:"紫色",updatesRotors:!0,materials:[{material:"Canopy",baseColor:"CanopyPurple.webp"},{material:"Logo",baseColor:"logoPurple.webp"},{material:"TailFin",baseColor:"TailFinPurple.webp"},{material:"Blade",baseColor:"701Purple.webp"},{material:"Tailblade",baseColor:"TailPurple.webp"}]},{id:"G04",label:"绿色",updatesRotors:!0,materials:[{material:"Canopy",baseColor:"CanopyGreen.webp"},{material:"Logo",baseColor:"logoGreen.webp"},{material:"TailFin",baseColor:"TailFinGreen.webp"},{material:"Blade",baseColor:"701Green.webp"},{material:"Tailblade",baseColor:"TailGreen.webp"}]}],ww={schemaVersion:pw,aircraftId:mw,modelId:gw,modelSha256:bw,source:vw,defaultLiveryId:xw,textures:yw,liveries:Sw},_w=1,Mw="xlpower-specter-v2",Ew="xlpower-specter-v2-v1",Tw="e81ce35f9a1b3fadceca461b9bb7bb1286db4b0f7c456ab310fa030bce0a6ff2",Aw="HELI-X11/resources/models/helicopter/SpecterV2",Rw="S04",Cw=[{file:"Specter_V2_WC.webp",bytes:229556,sha256:"6c6d992afb208d04676e3866d458c8a416fe34d38104799dd730f9336a92cf09",width:2048,height:2048,mimeType:"image/webp"}],Pw=[{id:"S04",label:"Ultimate 紫白",updatesRotors:!1,materials:[{material:"CanopyUltimate",baseColor:"Specter_V2_Ultimate.jpg"}]},{id:"S05",label:"WC",updatesRotors:!1,materials:[{material:"CanopyUltimate",baseColor:"Specter_V2_WC.webp"}]}],Lw={schemaVersion:_w,aircraftId:Mw,modelId:Ew,modelSha256:Tw,source:Aw,defaultLiveryId:Rw,textures:Cw,liveries:Pw},_STR700_x_=1,_STR700_y_="xlpower-stratos700",_STR700_S_="xlpower-stratos700-sculta-v1",_STR700_w_="ddb40e2f1f14f39bff2bb21b7c5edc8b190f3c931b72fe308683c768cd6ef376",_STR700___="assets/aircraft/stratos700/liveries (pure vector SVG parameterized palettes)",_STR700_M_="ST01",_STR700_E_=[{file:"Stratos700_Canopy_OfficialPurple.webp",bytes:150926,sha256:"5aa653ee7d5e3c43f738e13ad73d0198118d8a12adf6739bce28542f8b1331df",width:2048,height:2048,mimeType:"image/webp"},{file:"Stratos700_Canopy_ElectricBlue.webp",bytes:151912,sha256:"f511d73694608b4809721a8296511ec487b3c1e1baebb588dd2829f731dd8831",width:2048,height:2048,mimeType:"image/webp"}],_STR700_T_=[{id:"ST01",label:"Crimson Red 红黑白",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"Stratos700_Canopy"}]},{id:"ST02",label:"Official Purple 官配紫",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"Stratos700_Canopy_OfficialPurple.webp"}]},{id:"ST03",label:"Electric Blue 蓝黑白",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"Stratos700_Canopy_ElectricBlue.webp"}]}],_STR700_R_={schemaVersion:_STR700_x_,aircraftId:_STR700_y_,modelId:_STR700_S_,modelSha256:_STR700_w_,source:_STR700___,defaultLiveryId:_STR700_M_,textures:_STR700_E_,liveries:_STR700_T_},_M7R_Uw=1,_M7R_Ow="omphobby-m7r",_M7R_Bw="omphobby-m7r-sculta-v1",_M7R_Gw="660393be9ca808bfc813bc1a48bbebb3c39d3c39ffeaccf7b08010a23eb8d681",_M7R_zw="assets/aircraft/m7r/liveries (pure vector SVG parameterized palettes)",_M7R_Hw="M7R1",_M7R_Vw=[{file:"M7R_Canopy_CosmicOrange.webp",bytes:191380,sha256:"1d63cb4ebe6ac19f081f08d3ee5e981a6dae15865c05100f2e17dbe04e7f7e4d",width:2048,height:2048,mimeType:"image/webp"},{file:"M7R_TailFin_CosmicOrange.webp",bytes:60732,sha256:"55d64aec7356744569c2b66de3110e028da885c11cbd74180400a5bd3c1e7fad",width:1024,height:1024,mimeType:"image/webp"},{file:"M7R_Canopy_SolarYellow.webp",bytes:196686,sha256:"9238b59238b4f9a69e9b6ee5db5a2c63bf493886c6347b22dd60048ad6e9e744",width:2048,height:2048,mimeType:"image/webp"},{file:"M7R_TailFin_SolarYellow.webp",bytes:53868,sha256:"f5ee88c929cff92b48f5e4dc970ac059f4bffed35cb7474113f31c20ec4d54f8",width:1024,height:1024,mimeType:"image/webp"},{file:"M7R_Canopy_AuroraGreen.webp",bytes:174828,sha256:"a62ac571399396781e0d1ae700768f67e7812405ea9c1910ceaa4e4c2e19580f",width:2048,height:2048,mimeType:"image/webp"},{file:"M7R_TailFin_AuroraGreen.webp",bytes:54358,sha256:"cf7bfd0ff0ef4f2270c89455c0adce364fe28988c0d63eafc990cb1e943988bf",width:1024,height:1024,mimeType:"image/webp"}],_M7R_qw=[{id:"M7R1",label:"Nebula Pink 星云粉",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"M7R_Canopy"},{material:"TailFinPaint",baseColor:"M7R_TailFin"}]},{id:"M7R2",label:"Cosmic Orange 烈焰橙",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"M7R_Canopy_CosmicOrange.webp"},{material:"TailFinPaint",baseColor:"M7R_TailFin_CosmicOrange.webp"}]},{id:"M7R3",label:"Solar Yellow 耀阳黄",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"M7R_Canopy_SolarYellow.webp"},{material:"TailFinPaint",baseColor:"M7R_TailFin_SolarYellow.webp"}]},{id:"M7R4",label:"Aurora Green 极光绿",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"M7R_Canopy_AuroraGreen.webp"},{material:"TailFinPaint",baseColor:"M7R_TailFin_AuroraGreen.webp"}]}],_M7R_Ww={schemaVersion:_M7R_Uw,aircraftId:_M7R_Ow,modelId:_M7R_Bw,modelSha256:_M7R_Gw,source:_M7R_zw,defaultLiveryId:_M7R_Hw,textures:_M7R_Vw,liveries:_M7R_qw},_RS7V4_t_=1,_RS7V4_i_="goosky-rs7-ultra",_RS7V4_n_="goosky-rs7-ultra-sculta-v4",_RS7V4_a_="446e75933c975cf6c2847ddfdbb8d043a096359366fe7713f55479869b932bb8",_RS7V4_s_="RS7 Ultra V4 / Pink Legend",_RS7V4_r_="G02",_RS7V4_o_=[{file:"RS7_G01.webp",bytes:495490,sha256:"d12de0d764b1df1b40860c219f452d68722486108f0038cea5954f8f7f2788bd",width:4096,height:2048,mimeType:"image/webp"},{file:"RS7_G03.webp",bytes:490148,sha256:"4a5e64933b094470378a604100215809aa2b16793706b7649c4eb450e27cc128",width:4096,height:2048,mimeType:"image/webp"},{file:"RS7_G04.webp",bytes:405254,sha256:"ead618fb374c4b75c4910efaf937fe6ed9703a41bb56c5da5c3a0ad68974cb53",width:4096,height:2048,mimeType:"image/webp"}],_RS7V4_c_=[{id:"G01",label:"红色",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"RS7_G01.webp"},{material:"TailFinPaint",baseColor:"RS7_G01.webp"}]},{id:"G02",label:"粉金",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"RS7_PinkLegend"},{material:"TailFinPaint",baseColor:"RS7_PinkLegend"}]},{id:"G03",label:"紫色",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"RS7_G03.webp"},{material:"TailFinPaint",baseColor:"RS7_G03.webp"}]},{id:"G04",label:"绿色",updatesRotors:!1,materials:[{material:"CanopyPaint",baseColor:"RS7_G04.webp"},{material:"TailFinPaint",baseColor:"RS7_G04.webp"}]}],_RS7V4_l_={schemaVersion:_RS7V4_t_,aircraftId:_RS7V4_i_,modelId:_RS7V4_n_,modelSha256:_RS7V4_a_,source:_RS7V4_s_,defaultLiveryId:_RS7V4_r_,textures:_RS7V4_o_,liveries:_RS7V4_c_},Dw=[KS,{...KS,aircraftId:"kraken-nitro",modelId:"kraken-nitro-v1",defaultLiveryId:null,textures:[],liveries:[]},{...KS,aircraftId:"ilgoblin700",modelId:"ilgoblin700-v1",liveries:[]},aw,fw,_RS7V4_l_,Lw,_STR700_R_,_M7R_Ww,{...KS,aircraftId:"sab-ilgoblin",modelId:"sab-ilgoblin-sg779-sculta-v1",liveries:[]}],is=n=>Dw.find(e=>e.aircraftId===n),wu=n=>{var e;return((e=is(n))==null?void 0:e.liveries)??[]},Jo=(n,e)=>wu(n).find(t=>t.id===e),kw=(n,e,t="/ftr-ipad-9x4k2/FlighTR/")=>`${t}${n.directory}liveries/${e.file}?v=${e.sha256}`;class _u{constructor(e,t,i={}){f(this,"aircraft");f(this,"options");f(this,"states",new Map);f(this,"byName",new Map);f(this,"pack");f(this,"textures",new Set);f(this,"revision",0);f(this,"disposed",!1);f(this,"selected");var s,r;if(this.aircraft=t,this.options=i,this.pack=is(t.manifest.id),this.pack&&this.pack.modelId!==t.manifest.model.id)throw new Error("Livery/model identity mismatch");this.selected=((s=this.pack)==null?void 0:s.defaultLiveryId)??null;const a=new Set((r=this.pack)==null?void 0:r.liveries.flatMap(o=>o.materials.map(c=>c.material)));e.traverse(o=>{if(o instanceof et)for(const c of Array.isArray(o.material)?o.material:[o.material]){if(!(c instanceof ki)||!a.has(c.name)||this.states.has(c))continue;const{map:l,metalness:d,roughness:h,metalnessMap:u,roughnessMap:m}=c,v={material:c,original:{map:l,metalness:d,roughness:h,metalnessMap:u,roughnessMap:m}};this.states.set(c,v),this.byName.set(c.name,[...this.byName.get(c.name)??[],v])}})}get available(){var e;return((e=this.pack)==null?void 0:e.liveries)??[]}get activeId(){return this.selected}restore(){for(const{material:e,original:t}of this.states.values())Object.assign(e,t),e.needsUpdate=!0}async setLivery(e){var m,v;if(this.disposed)return!1;const t=e??((m=this.pack)==null?void 0:m.defaultLiveryId)??null,i=this.available.find(_=>_.id===t);if(t!==null&&!i)throw new Error(`Unknown livery ${t} for ${this.aircraft.manifest.id}`);const a=++this.revision;if(t===this.selected)return!0;if(t===((v=this.pack)==null?void 0:v.defaultLiveryId)||t===null)return this.restore(),this.releaseTextures(),this.selected=t,!0;const s=[],r=new Map;for(const _ of i.materials){const g=this.byName.get(_.material),b=this.pack.textures.find(E=>E.file===_.baseColor);if(!(g!=null&&g.length)||!b)throw new Error(`Missing livery material/texture: ${_.material}`);for(const E of g){const T=E.original.map;if(!T)throw new Error(`Missing original UV texture: ${_.material}`);const x=`${b.file}:${T.uuid}`;r.set(x,{url:kw(this.aircraft,b,this.options.baseURL),template:T}),s.push({state:E,binding:_,key:x})}}const o=this.options.loadTexture??(_=>new Ph().loadAsync(_)),c=[...r],l=await Promise.allSettled(c.map(async([,_])=>{const g=await o(_.url),b=g.source;return g.copy(_.template),g.source=b,g.name=_.url,g.flipY=!1,g.colorSpace=_i,g.needsUpdate=!0,g})),d=new Set(l.flatMap(_=>_.status==="fulfilled"?[_.value]:[])),h=l.find(_=>_.status==="rejected");if(this.disposed||a!==this.revision||h){if(d.forEach(_=>_.dispose()),this.disposed||a!==this.revision)return!1;throw h.reason}const u=new Map(c.map(([_],g)=>[_,l[g].value]));this.restore();for(const{state:_,binding:g,key:b}of s){const E=_.material;E.map=u.get(b),g.surface&&(E.metalness=g.surface.metalness,E.roughness=g.surface.roughness,g.surface.clearMetallicRoughnessMaps&&(E.metalnessMap=E.roughnessMap=null)),E.needsUpdate=!0}return this.releaseTextures(),this.textures=d,this.selected=t,!0}releaseTextures(){this.textures.forEach(e=>e.dispose()),this.textures.clear()}dispose(){this.disposed||(this.disposed=!0,this.revision++,this.restore(),this.releaseTextures(),this.states.clear(),this.byName.clear())}}function Iw(n,e,t=-1){const i={low:[1/0,260,100],medium:[1/0,180,65],high:[1/0,120,40],ultra:[240,100,35]}[n],a=Number.isFinite(e)?Math.max(0,e):0,s=i.findIndex(o=>a>=o),r=s<0?3:s;return t<0||r===t?r:r<t&&a<i[r]*1.12||r>t&&a>i[t]*.88?t:r}function Mu(n,e,t){if(!e||!Number.isSafeInteger(e.offset)||!Number.isSafeInteger(e.bytes)||e.offset<0||e.bytes<=0||e.offset+e.bytes>n.length||e.count!==t)throw new Error("Invalid aircraft quality stream");return n.subarray(e.offset,e.offset+e.bytes)}function nd(n,e,t){if(!Number.isSafeInteger(e.count)||e.count<=0||e.count%3||e.count>3e6)throw new Error("Invalid quality triangle count");const i=new Uint32Array(e.count);if(Vo.decodeIndexBuffer(new Uint8Array(i.buffer),i.length,4,Mu(n,e,i.length)),i.some(a=>a>=t))throw new Error("Aircraft quality index out of range");return i}function Fw(n,e){var i,a;const t=new ni;for(const[s,r]of Object.entries(n.attributes))t.setAttribute(s,r);return t.setIndex(new Qt(e,1)),t.boundingBox=((i=n.boundingBox)==null?void 0:i.clone())??null,t.boundingSphere=((a=n.boundingSphere)==null?void 0:a.clone())??null,t}function Nw(n,e){const t=new Map,i=[],a=new Uint32Array(e.length);for(let s=0;s<e.length;s++){const r=e[s];let o=t.get(r);o===void 0&&(o=t.size,t.set(r,o),i.push(n.getX(r),n.getY(r),n.getZ(r))),a[s]=o}return new ni().setAttribute("position",new ca(i,3)).setIndex(new Qt(a,1))}class Uw{constructor(e){f(this,"parts");f(this,"quality","medium");f(this,"currentLevel",-1);f(this,"disposed",!1);this.parts=e}setQuality(e){this.quality!==e&&(this.quality=e,this.currentLevel=-1)}update(e){if(this.disposed)return!1;const t=Iw(this.quality,e,this.currentLevel);if(t===this.currentLevel)return!1;this.currentLevel=t;for(const{mesh:i,original:a,lods:s}of this.parts)i.geometry=t===0?a:s[t-1];return!0}get level(){return this.currentLevel}withOriginalGeometry(e){const t=this.parts.map(i=>i.mesh.geometry);try{for(const i of this.parts)i.mesh.geometry=i.original;return e()}finally{this.parts.forEach((i,a)=>{i.mesh.geometry=t[a]})}}dispose(){if(!this.disposed){this.disposed=!0;for(const e of this.parts)e.mesh.geometry=e.original,e.originalAO?e.original.setAttribute("bakedAO",e.originalAO):e.original.deleteAttribute("bakedAO"),e.lods.forEach(t=>t.dispose()),e.shadow.dispose(),delete e.mesh.userData.qualityShadowGeometry}}}async function Ow(n,e){var s;const t=[],i=[],a=r=>(i.push(r),r);try{const r=`/ftr-ipad-9x4k2/FlighTR/${e.directory}quality.bin?v=${e.manifest.revision}-q1`,o=await fetch(r);if(!o.ok)throw new Error(`Quality request ${o.status}`);const c=await o.arrayBuffer();if(c.byteLength<8||c.byteLength>16*1024*1024)throw new Error("Invalid aircraft quality length");const l=new Uint8Array(c),d=new DataView(c).getUint32(4,!0),h=new TextDecoder;if(h.decode(l.subarray(0,4))!=="RQA1"||d>128*1024||d+8>l.length)throw new Error("Invalid aircraft quality header");const u=JSON.parse(h.decode(l.subarray(8,8+d)));if(u.version!==1||u.modelId!==e.manifest.model.id||u.revision!==e.manifest.revision||!Array.isArray(u.meshes)||!u.meshes.length||u.meshes.length>256)throw new Error("Outdated aircraft quality asset");const m=l.subarray(8+d),v=new Set,_=new Map;n.traverse(g=>{if(!(g instanceof et))return;const b=typeof g.userData.name=="string"?g.userData.name:g.name,E=_.get(b)??[];E.push(g),_.set(b,E)}),await Vo.ready;for(const g of u.meshes){const b=_.get(g.name),E=b==null?void 0:b[0];if(!E||(b==null?void 0:b.length)!==1||v.has(g.name)||!Array.isArray(g.lods)||g.lods.length!==3)throw new Error("Aircraft quality mesh mismatch");v.add(g.name);const T=E.geometry,x=T.getAttribute("position");if(x.count!==g.vertexCount||(((s=T.index)==null?void 0:s.count)??x.count)!==g.originalIndexCount)throw new Error("Aircraft quality topology mismatch");const y=Mu(m,g.ao,x.count);if(y.length!==x.count)throw new Error("Aircraft quality AO mismatch");const S=new Oh(y.slice(),1,!0),A=g.lods.map(R=>a(Fw(T,nd(m,R,x.count))));for(const R of A)R.setAttribute("bakedAO",S);const w=a(Nw(x,nd(m,g.shadow,x.count)));t.push({mesh:E,original:T,originalAO:T.getAttribute("bakedAO"),lods:A,shadow:w})}for(const g of t)g.original.setAttribute("bakedAO",g.lods[0].getAttribute("bakedAO")),g.mesh.userData.qualityShadowGeometry=g.shadow;return new Uw(t)}catch(r){return i.forEach(o=>o.dispose()),console.warn("Optional aircraft quality assets unavailable; retaining original geometry.",r),null}}const Wa={threshold:1,knee:.45,strength:.8,maxPixels:262144,maxDimension:1024};function Bw(n,e){const t=Math.min(.25,Math.sqrt(Wa.maxPixels/Math.max(1,n*e)),Wa.maxDimension/Math.max(1,n,e));return{width:Math.max(1,Math.floor(n*t)),height:Math.max(1,Math.floor(e*t))}}const Gw="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",zr=(n,e)=>new ci({uniforms:e,vertexShader:Gw,fragmentShader:`varying vec2 vUv; ${n}`,depthTest:!1,depthWrite:!1,toneMapped:!1});class Hw{constructor(){f(this,"source",new ii(1,1,{type:vi}));f(this,"bright",new ii(1,1,{type:vi,depthBuffer:!1}));f(this,"horizontal",[0,1,2].map(()=>new ii(1,1,{type:vi,depthBuffer:!1})));f(this,"vertical",[0,1,2].map(()=>new ii(1,1,{type:vi,depthBuffer:!1})));f(this,"camera",new Qa(-1,1,1,-1,0,1));f(this,"geometry",new ni().setAttribute("position",new ca([-1,3,0,-1,-1,0,3,-1,0],3)).setAttribute("uv",new ca([0,2,0,0,2,0],2)));f(this,"prefilter",zr(`
    uniform sampler2D tSource; uniform float uExposure, uThreshold, uKnee;
    void main(){
      vec3 color=min(texture2D(tSource,vUv).rgb*uExposure,vec3(32.0));
      float peak=max(max(color.r,color.g),color.b);
      float soft=clamp(peak-uThreshold+uKnee,0.0,2.0*uKnee);
      soft=soft*soft/(4.0*uKnee+0.0001);
      float gain=max(peak-uThreshold,soft)/max(peak,0.0001);
      gl_FragColor=vec4(color*gain,1.0);
    }`,{tSource:{value:this.source.texture},uExposure:{value:1},uThreshold:{value:Wa.threshold},uKnee:{value:Wa.knee}}));f(this,"blur",zr(`
    uniform sampler2D tSource; uniform vec2 uStep;
    void main(){
      vec3 c=texture2D(tSource,vUv).rgb*0.227027;
      c+=(texture2D(tSource,vUv+uStep*1.384615).rgb+texture2D(tSource,vUv-uStep*1.384615).rgb)*0.316216;
      c+=(texture2D(tSource,vUv+uStep*3.230769).rgb+texture2D(tSource,vUv-uStep*3.230769).rgb)*0.070270;
      gl_FragColor=vec4(c,1.0);
    }`,{tSource:{value:this.bright.texture},uStep:{value:new Vt}}));f(this,"composite",zr(`
    uniform sampler2D tNear,tMiddle,tWide; uniform float uStrength;
    void main(){
      vec3 c=texture2D(tNear,vUv).rgb*0.60+texture2D(tMiddle,vUv).rgb*0.28+texture2D(tWide,vUv).rgb*0.12;
      // Bounded display glare. Screen blending preserves a sharp, unmodified
      // base image and avoids full-resolution HDR color/depth/MSAA allocations.
      gl_FragColor=vec4(vec3(1.0)-exp(-c),1.0);
      #include <colorspace_fragment>
      gl_FragColor.rgb*=uStrength;
    }`,{tNear:{value:this.vertical[0].texture},tMiddle:{value:this.vertical[1].texture},tWide:{value:this.vertical[2].texture},uStrength:{value:Wa.strength}}));f(this,"triangle",new et(this.geometry,this.prefilter));f(this,"clearColor",new dt);f(this,"disposed",!1);this.source.texture.name="Aircraft bloom HDR source",this.composite.transparent=!0,this.composite.blending=ph,this.composite.blendSrc=oo,this.composite.blendDst=ah,this.composite.blendSrcAlpha=sh,this.composite.blendDstAlpha=oo,this.triangle.frustumCulled=!1}setSize(e,t){const i=Bw(e,t);this.source.setSize(i.width,i.height),this.bright.setSize(i.width,i.height);for(let a=0;a<3;a++)this.horizontal[a].setSize(Math.max(1,i.width>>a),Math.max(1,i.height>>a)),this.vertical[a].setSize(Math.max(1,i.width>>a),Math.max(1,i.height>>a))}get size(){return{width:this.source.width,height:this.source.height}}setStrength(e){Number.isFinite(e)&&(this.composite.uniforms.uStrength.value=Xi.clamp(e,0,2))}render(e,t,i){if(this.disposed)return;const a=e.getRenderTarget(),s=e.autoClear,r=t.background,o=e.shadowMap.autoUpdate,c=e.shadowMap.needsUpdate,l=e.info.autoReset;e.getClearColor(this.clearColor);const d=e.getClearAlpha();try{e.info.autoReset=!1,t.background=null,e.setClearColor(0,0),e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1,e.autoClear=!0,e.setRenderTarget(this.source),e.render(t,i),this.prefilter.uniforms.uExposure.value=e.toneMappingExposure,this.pass(e,this.prefilter,this.bright);let h=this.bright.texture;for(let u=0;u<3;u++)this.blur.uniforms.tSource.value=h,this.blur.uniforms.uStep.value.set(1/this.horizontal[u].width,0),this.pass(e,this.blur,this.horizontal[u]),this.blur.uniforms.tSource.value=this.horizontal[u].texture,this.blur.uniforms.uStep.value.set(0,1/this.horizontal[u].height),this.pass(e,this.blur,this.vertical[u]),h=this.vertical[u].texture;e.autoClear=!1,this.pass(e,this.composite,a)}finally{t.background=r,e.autoClear=s,e.shadowMap.autoUpdate=o,e.shadowMap.needsUpdate=c,e.info.autoReset=l,e.setClearColor(this.clearColor,d),e.setRenderTarget(a)}}pass(e,t,i){this.triangle.material=t,e.setRenderTarget(i),e.render(this.triangle,this.camera)}dispose(){this.disposed||(this.disposed=!0,[this.source,this.bright,...this.horizontal,...this.vertical].forEach(e=>e.dispose()),[this.prefilter,this.blur,this.composite].forEach(e=>e.dispose()),this.geometry.dispose())}}class zw{constructor(e=2048){f(this,"mesh");f(this,"segments");f(this,"styles");f(this,"cuts",[]);f(this,"cells",new Map);f(this,"next",0);f(this,"cellSize",.5);f(this,"capacity");this.capacity=e;const t=new ga(1,1),i=new sm;i.setIndex(t.index.clone()),i.setAttribute("position",t.attributes.position.clone()),i.setAttribute("uv",t.attributes.uv.clone()),t.dispose(),this.segments=new Fs(new Float32Array(e*4),4).setUsage(Ya),this.styles=new Fs(new Float32Array(e*2),2).setUsage(Ya),i.setAttribute("cutSegment",this.segments),i.setAttribute("cutStyle",this.styles),i.instanceCount=0;const a=new ci({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{soil:{value:new dt(5000489)},core:{value:new dt(2762263)}},vertexShader:`
        attribute vec4 cutSegment;
        attribute vec2 cutStyle;
        varying vec2 vUv;
        varying float vOpacity;
        varying float vLength;
        void main() {
          vec2 delta = cutSegment.zw - cutSegment.xy;
          vLength = max(length(delta), 0.0001);
          vec2 along = delta / vLength;
          vec2 across = vec2(-along.y, along.x);
          vec2 p = mix(cutSegment.xy, cutSegment.zw, uv.x) - across * position.y * cutStyle.x;
          vUv = uv; vOpacity = cutStyle.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, 0.001, p.y, 1.0);
        }`,fragmentShader:`
        uniform vec3 soil;
        uniform vec3 core;
        varying vec2 vUv;
        varying float vOpacity;
        varying float vLength;
        void main() {
          float side = abs(vUv.y * 2.0 - 1.0);
          float aa = max(fwidth(side), 0.001);
          float edge = 1.0 - smoothstep(0.25 - aa, 1.0 + aa, side);
          float taper = min(0.24, 0.006 / vLength);
          float ends = smoothstep(0.0, taper, vUv.x) * smoothstep(0.0, taper, 1.0 - vUv.x);
          float center = 1.0 - smoothstep(0.08, 0.78, side);
          gl_FragColor = vec4(mix(soil, core, center), vOpacity * edge * ends);
          #include <colorspace_fragment>
        }`});this.mesh=new et(i,a),this.mesh.name="Tail rotor narrow ground cuts",this.mesh.renderOrder=-9,this.mesh.frustumCulled=!1,this.mesh.visible=!1}get count(){return this.cuts.length}keys(e,t,i){const a=[],s=Math.floor((Math.min(e.x,t.x)-i)/this.cellSize),r=Math.floor((Math.max(e.x,t.x)+i)/this.cellSize),o=Math.floor((Math.min(e.z,t.z)-i)/this.cellSize),c=Math.floor((Math.max(e.z,t.z)+i)/this.cellSize);for(let l=s;l<=r;l++)for(let d=o;d<=c;d++)a.push(`${l},${d}`);return a}unindex(e){var t;for(const i of((t=this.cuts[e])==null?void 0:t.cells)??[]){const a=this.cells.get(i);a.delete(e),a.size||this.cells.delete(i)}}write(e,t){this.unindex(e),t.cells=this.keys(t.a,t.b,t.width),this.cuts[e]=t;for(const i of t.cells)this.cells.has(i)||this.cells.set(i,new Set),this.cells.get(i).add(e);this.segments.setXYZW(e,t.a.x,t.a.z,t.b.x,t.b.z),this.styles.setXY(e,t.width,t.opacity),this.segments.needsUpdate=this.styles.needsUpdate=!0,this.mesh.geometry.instanceCount=this.count,this.mesh.visible=!0}add(e,t,i,a){const s=Math.hypot(t.x-e.x,t.z-e.z);if(s<5e-4)return;const r=(t.x-e.x)/s,o=(t.z-e.z)/s,c=new Set;for(const m of this.keys(e,t,i))for(const v of this.cells.get(m)??[])c.add(v);const l=(e.x+t.x)*.5,d=(e.z+t.z)*.5;let h=-1;for(const m of c){const v=this.cuts[m],_=Math.hypot(v.b.x-v.a.x,v.b.z-v.a.z),g=(v.b.x-v.a.x)/_,b=(v.b.z-v.a.z)/_,E=Math.abs(g*o-b*r),T=P=>Math.abs((P.x-v.a.x)*b-(P.z-v.a.z)*g),x=Math.max(T(e),T(t)),y=(e.x-v.a.x)*g+(e.z-v.a.z)*b,S=(t.x-v.a.x)*g+(t.z-v.a.z)*b,A=Math.max(i,v.width);if(E<=.045&&x<=A*.35&&Math.max(y,S)>=-.002&&Math.min(y,S)<=_+.002){const P=Math.min(0,y,S),I=Math.max(_,y,S),N=Math.min(.016,Math.max(v.width,i+x*.5));if(I-P<=.75){const O=Math.max(v.opacity,a);if(P>-1e-6&&I<_+1e-6&&N<=v.width+1e-6&&O<=v.opacity+1e-6)return;this.write(m,{a:{x:v.a.x+g*P,z:v.a.z+b*P},b:{x:v.a.x+g*I,z:v.a.z+b*I},width:N,opacity:O,cells:[]});return}}const w=(l-v.a.x)*g+(d-v.a.z)*b,R=Math.abs((l-v.a.x)*b-(d-v.a.z)*g);if(w>=-.003&&w<=_+.003&&R<A*.8){if(a<=v.opacity+.015)return;h=m}}if(h>=0){const m=this.cuts[h];this.write(h,{...m,opacity:Math.max(m.opacity,a),width:Math.max(m.width,i),cells:[]});return}const u=this.next;this.next=(this.next+1)%this.capacity,this.write(u,{a:e,b:t,width:i,opacity:a,cells:[]})}stamp(e,t=0,i=0){const a=Math.pow(e.intensity,1.25),s=.006+.006*e.intensity,r=.12+.22*a,o=e.cosTilt<.05&&!e.closed?[e.points[0],e.points[e.points.length-1]]:e.points;for(let c=1;c<o.length;c++){const l=o[c-1],d=o[c];this.add({x:l.x-t,z:l.z-i},{x:d.x-t,z:d.z-i},s,r)}}clear(){this.cuts.length=0,this.cells.clear(),this.next=0,this.mesh.geometry.instanceCount=0,this.mesh.visible=!1}dispose(){this.clear(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Eu=(n,e,t)=>{const i=z((t-n)/(e-n),0,1);return i*i*(3-2*i)};function ad(n,e,t,i,a,s,r,o=24){if(r<=20||t<=.05)return null;const c=z(e.y,-1,1),l=Math.hypot(e.x,e.z),d=Math.abs(c),h=n.y-t*l,u=a-h;if(u<=0)return null;const m=z((r-20)/140,0,1),v=Math.max(.05,.11*t),_=z(Math.pow(z(u/v,0,1),.72)*m,.05,1);let g=1,b=0,E=0,T=1;if(l>1e-4){const L=1/l,B=c>=0?1:-1;g=e.x*B*L,b=e.z*B*L,E=-e.z*L,T=e.x*L}let x;if(l<1e-4)x=Math.PI;else{const L=z((n.y-a)/(t*l),-1,1);x=Math.acos(L)}x<.012&&(x=.012);const y=x>=Math.PI-.04,S=Math.max(.028,s*.75+.012),A=Math.max(S*1.4,t*.24),w=l>.05?u*d/l:A,R=z(S+w*.85,S,A),P=Math.max(t*.65,t-R*.42*d),I=y?"ring":d<.34||x<.42?"slit":"arc",N=y?Math.max(24,o):Math.max(6,Math.ceil(x/Math.PI*o)),O=[];if(y)for(let L=0;L<=N;L++){const B=L/N*Math.PI*2,q=P*d*Math.cos(B),$=P*Math.sin(B);O.push({x:n.x+g*q+E*$,z:n.z+b*q+T*$})}else for(let L=0;L<=N;L++){const B=-x+2*x*L/N,q=P*d*Math.cos(B),$=P*Math.sin(B);O.push({x:n.x+g*q+E*$,z:n.z+b*q+T*$})}return{kind:I,centerX:n.x,centerZ:n.z,dirX:g,dirZ:b,tanX:E,tanZ:T,cosTilt:d,sinTilt:l,radius:P,halfAngle:x,depth:u,intensity:_,strokeWidth:R,points:O,closed:y}}function Vw(n,e,t,i,a=.062,s=5.6){if(n.rotorSpeed<=20)return{main:null,tail:null};const r=Ze(n.attitude,ge(0,1,0)),o=Ze(n.attitude,ge(0,0,1)),c=Ye(n.position,Ze(n.attitude,ge(-t.x,e.headHeight-t.y,-t.z))),d=.048*Eu(-.65,-.92,r.y)+.008,h=ad(c,r,e.mainRadius,i,i+d,a,n.rotorSpeed,28),u=Ye(n.position,Ze(n.attitude,ge(-e.tailArm-t.x,e.tailHeight-t.y,e.tailOffsetZ-t.z))),m=n.grounded?jo(n.position,n.attitude,i,e,t):i,v=ad(u,o,e.tailRadius,i,m,Math.max(.022,a*.42),n.rotorSpeed*s,14);return{main:h,tail:v}}class qw{constructor(e=64,t=2048,i=8){f(this,"mesh",new Zt);f(this,"mow");f(this,"cut");f(this,"tailCuts",new zw);f(this,"worldSize");f(this,"groundY",0);f(this,"centerX",0);f(this,"centerZ",0);f(this,"scarCount",0);f(this,"noiseSeed",1337);f(this,"prevSkidL",null);f(this,"prevSkidR",null);f(this,"crashObserved",!1);this.worldSize=e,this.mesh.name="Photofield ground scars";const a=new ga(e,e);a.rotateX(-Math.PI/2);const s=(o,c,l,d,h)=>{let u=null,m=null,v=null;typeof document<"u"&&(u=document.createElement("canvas"),u.width=c,u.height=c,m=u.getContext("2d"),v=new Bh(u),v.colorSpace=_i,v.generateMipmaps=!0,v.minFilter=rn,v.magFilter=$t,v.anisotropy=Math.max(1,Math.min(8,i)));const _=new Di({map:v,transparent:!0,opacity:l,depthTest:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),g=new et(a,_);return g.name=o,g.position.y=h,g.renderOrder=d,g.frustumCulled=!1,g.visible=!1,this.mesh.add(g),{mesh:g,canvas:u,ctx:m,texture:v,resolution:c,dirty:!1,lastUploadMs:-1/0}},r=Math.max(512,Math.round(t/2));this.mow=s("Photofield ground mow scars",r,.42,-11,0),this.cut=s("Photofield ground cut slits",t,.8,-10,5e-4),this.mesh.add(this.tailCuts.mesh)}get activeScarStamps(){return this.scarCount+this.tailCuts.count}setField(e,t=!0,i=0,a=0){this.groundY=e,this.centerX=i,this.centerZ=a,this.mesh.position.set(i,e+.002,a),t&&this.clear()}resetContactContinuity(){this.prevSkidL=null,this.prevSkidR=null,this.crashObserved=!1}clear(){this.resetContactContinuity(),this.scarCount=0,this.tailCuts.clear();for(const e of[this.mow,this.cut])e.dirty=!1,e.ctx&&e.canvas&&(e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),e.texture&&(e.texture.needsUpdate=!0)),e.mesh.visible=!1}nextRand(){return this.noiseSeed=this.noiseSeed*1664525+1013904223>>>0,this.noiseSeed/4294967296}toCanvasX(e,t){return((t-this.centerX)/this.worldSize+.5)*e.resolution}toCanvasY(e,t){return((t-this.centerZ)/this.worldSize+.5)*e.resolution}pxPerMeter(e){return e.resolution/this.worldSize}inBounds(e,t,i=2){const a=this.worldSize*.5+i;return Math.abs(e-this.centerX)<=a&&Math.abs(t-this.centerZ)<=a}traceScarPath(e,t,i=1){const a=e.ctx;a.beginPath();for(let s=0;s<t.points.length;s++){const r=t.points[s],o=t.centerX+(r.x-t.centerX)*i,c=t.centerZ+(r.z-t.centerZ)*i,l=this.toCanvasX(e,o),d=this.toCanvasY(e,c);s===0?a.moveTo(l,d):a.lineTo(l,d)}t.closed&&a.closePath()}stampRotorScar(e,t){if(!this.inBounds(e.centerX,e.centerZ,e.radius+1))return;const i=e.kind==="slit"?1:Eu(.58,.22,e.cosTilt),a=1-i*.85;if(a>.05&&this.mow.ctx){const s=this.mow,r=s.ctx,o=this.pxPerMeter(s),c=Math.max(1.2,e.strokeWidth*o),l=z(t*2.4,.008,.16),d=z(e.intensity*.65*.42*l*a,.004,.4);r.save(),r.lineCap="round",r.lineJoin="round",this.traceScarPath(s,e,1),r.strokeStyle=`rgba(52, 44, 28, ${(d*.42).toFixed(4)})`,r.lineWidth=c*1.55,r.stroke();const h=[.92,1,1.06];for(let u=0;u<h.length;u++){const m=(.14+.22*this.nextRand())*o,v=(.08+.18*this.nextRand())*o;r.setLineDash([m,v]),r.lineDashOffset=this.nextRand()*32,this.traceScarPath(s,e,h[u]),r.strokeStyle=`rgba(34, 29, 18, ${(d*(u===1?.72:.45)).toFixed(4)})`,r.lineWidth=Math.max(.9,c*(u===1?.42:.28)),r.stroke()}r.setLineDash([]),r.restore(),s.dirty=!0,s.mesh.visible=!0,this.scarCount++}if(i>.05&&this.cut.ctx){const s=this.cut,r=s.ctx,o=this.pxPerMeter(s),c=Math.max(2.3,e.strokeWidth*o),l=z(t*26,.28,.9),d=z(e.intensity*1.05*.82*l*i,.08,.85);r.save(),r.lineCap="round",r.lineJoin="round",this.traceScarPath(s,e,1),r.strokeStyle=`rgba(42, 34, 20, ${(d*.55).toFixed(4)})`,r.lineWidth=c*1.55,r.stroke(),this.traceScarPath(s,e,1),r.strokeStyle=`rgba(14, 11, 7, ${(d*.96).toFixed(4)})`,r.lineWidth=Math.max(1.8,c*.72),r.stroke();const h=5;r.fillStyle=`rgba(22, 18, 11, ${(d*.85).toFixed(4)})`;for(let u=0;u<h;u++){const m=Math.floor(this.nextRand()*e.points.length),v=e.points[m],_=(this.nextRand()-.5)*c*1.8,g=(this.nextRand()-.5)*c*1.8,b=Math.max(.9,(.24+.44*this.nextRand())*Math.min(c*.42,2.8));r.beginPath(),r.arc(this.toCanvasX(s,v.x)+_,this.toCanvasY(s,v.z)+g,b,0,Math.PI*2),r.fill()}r.restore(),s.dirty=!0,s.mesh.visible=!0,this.scarCount++}}observeSkids(e,t,i){const a=this.mow,s=a.ctx;if(!s)return;if(!e.grounded){this.prevSkidL=null,this.prevSkidR=null;return}const r=Ye(e.position,Ze(e.attitude,ge(-i.x,-t.skidHeight-i.y,-t.skidHalfWidth-i.z))),o=Ye(e.position,Ze(e.attitude,ge(-i.x,-t.skidHeight-i.y,t.skidHalfWidth-i.z))),c={x:r.x,z:r.z},l={x:o.x,z:o.z},d=z(e.skidImpact??0,0,1),h=Math.hypot(e.velocity.x,e.velocity.z),u=this.pxPerMeter(a),m=(v,_)=>{if(this.inBounds(_.x,_.z,1)){if(v){const g=Math.hypot(_.x-v.x,_.z-v.z);if(g>.015&&g<1.5&&(h>.45||d>.15)){const b=z(h*.045+d*.22,.04,.28);s.save(),s.lineCap="round",s.strokeStyle=`rgba(28, 23, 15, ${b.toFixed(4)})`,s.lineWidth=Math.max(1,.032*u),s.beginPath(),s.moveTo(this.toCanvasX(a,v.x),this.toCanvasY(a,v.z)),s.lineTo(this.toCanvasX(a,_.x),this.toCanvasY(a,_.z)),s.stroke(),s.restore(),this.scarCount++,a.dirty=!0,a.mesh.visible=!0}}else if(d>.25){const g=Ze(e.attitude,ge(1,0,0)),b=Math.max(.12,t.skidHalfLength*1.7),E=z(d*.26,.06,.3);s.save(),s.lineCap="round",s.strokeStyle=`rgba(26, 21, 14, ${E.toFixed(4)})`,s.lineWidth=Math.max(1.1,.038*u),s.beginPath(),s.moveTo(this.toCanvasX(a,_.x-g.x*b*.5),this.toCanvasY(a,_.z-g.z*b*.5)),s.lineTo(this.toCanvasX(a,_.x+g.x*b*.5),this.toCanvasY(a,_.z+g.z*b*.5)),s.stroke(),s.restore(),this.scarCount++,a.dirty=!0,a.mesh.visible=!0}}};m(this.prevSkidL,c),m(this.prevSkidR,l),this.prevSkidL=c,this.prevSkidR=l}observe(e,t,i,a,s,r,o=performance.now(),c=!1){const l=!!e.crashed;if(l&&this.crashObserved){this.flush(o,!0);return}this.crashObserved=l;const d=Vw(e,t,i,this.groundY,a,s);d.main&&this.stampRotorScar(d.main,r),d.tail&&this.inBounds(d.tail.centerX,d.tail.centerZ,d.tail.radius+1)&&this.tailCuts.stamp(d.tail,this.centerX,this.centerZ),this.observeSkids(e,t,i),this.flush(o,c||l)}flush(e=performance.now(),t=!1){for(const i of[this.mow,this.cut])i.dirty&&i.texture&&(t||e-i.lastUploadMs>=33)&&(i.texture.needsUpdate=!0,i.dirty=!1,i.lastUploadMs=e)}dispose(){var e;this.tailCuts.dispose(),this.mow.mesh.geometry.dispose();for(const t of[this.mow,this.cut])t.mesh.material.dispose(),(e=t.texture)==null||e.dispose()}}const Ji=128,Ww=.025,sd=new dt().setRGB(.32,.72,1),rd=new dt().setRGB(1,.55,.16),$w=new dt().setRGB(1,.1,.13),Xw=new dt(1,1,1);class Tu extends et{constructor(e){const t=new Float32Array(e*2),i=[];for(let o=0;o<e;o++)if(t.set([-1,1],o*2),o<e-1){const c=o*2;i.push(c,c+2,c+1,c+1,c+2,c+3)}const a=new ni().setAttribute("position",new Qt(new Float32Array(e*6),3).setUsage(Ya)).setAttribute("tangent",new Qt(new Float32Array(e*6),3).setUsage(Ya)).setAttribute("side",new Qt(t,1)).setIndex(i);super(a,new ci({transparent:!0,depthWrite:!1,side:bi,blending:Is,toneMapped:!1,uniforms:{uViewport:{value:new Vt(1,1)},uPixelScale:{value:1},uColor:{value:sd.clone()},uCore:{value:new dt().setRGB(.64,.86,1)}},vertexShader:`
        attribute vec3 tangent;
        attribute float side;
        uniform vec2 uViewport;
        uniform float uPixelScale;
        varying float vAcross;
        void main() {
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          vec4 directionClip = projectionMatrix * modelViewMatrix * vec4(tangent, 0.0);
          vec2 direction = (directionClip.xy * clip.w - clip.xy * directionClip.w) * uViewport;
          direction /= max(length(direction), 0.00001);
          vAcross = side * 4.0;
          clip.xy += vec2(-direction.y, direction.x) * vAcross * uPixelScale * 2.0 / uViewport * clip.w;
          gl_Position = clip;
        }
      `,fragmentShader:`
        uniform vec3 uColor, uCore;
        varying float vAcross;
        void main() {
          float d = abs(vAcross);
          float aa = max(fwidth(vAcross), 0.2);
          float core = 1.0 - smoothstep(max(0.0, 0.35 - aa * 0.5), 0.35 + aa * 0.5, d);
          float glow = exp(-d * d / 3.2) * 0.045;
          float fade = 1.0 - smoothstep(3.0, 4.0, d);
          gl_FragColor = vec4(mix(uColor, uCore, core), (core * 0.28 + glow) * fade);
        }
      `})),this.frustumCulled=!1,this.renderOrder=6;const s=new ti,r=new Vt;this.onBeforeRender=o=>{o.getCurrentViewport(s),o.getSize(r),this.material.uniforms.uViewport.value.set(Math.max(1,s.z),Math.max(1,s.w)),this.material.uniforms.uPixelScale.value=s.w/Math.max(1,r.y)}}setAlert(e){const t=Xi.clamp(e,0,1),i=this.material.uniforms.uColor.value;t<=.24?i.copy(sd).lerp(rd,t/.24):i.copy(rd).lerp($w,(t-.24)/.76),this.material.uniforms.uCore.value.copy(i).lerp(Xw,.47*(1-t))}setPoint(e,t,i,a,s,r,o){const c=this.geometry.getAttribute("position"),l=this.geometry.getAttribute("tangent");for(let d=0;d<2;d++)c.setXYZ(e*2+d,t,i,a),l.setXYZ(e*2+d,s,r,o)}commit(){this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("tangent").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}class Au extends Tu{constructor(){super(Ji+1);f(this,"points",Array.from({length:Ji},()=>new Z))}place(t,i,a,s,r){const o=(r==null?void 0:r.heightAt(t,a))??i;this.position.set(t,r?o+Ww:i,a);for(let c=0;c<Ji;c++){const l=c/Ji*Math.PI*2,d=Math.cos(l)*s,h=Math.sin(l)*s;this.points[c].set(d,r?r.heightAt(t+d,a+h)-o:0,h)}for(let c=0;c<=Ji;c++){const l=this.points[c%Ji],d=this.points[(c+Ji-1)%Ji],h=this.points[(c+1)%Ji];this.setPoint(c,l.x,l.y,l.z,h.x-d.x,h.y-d.y,h.z-d.z)}this.commit()}}const Ru="roto.training.precision.v1",Rs=.5,Po=6,jw=[.8,1.5,3],Zo=()=>({version:1,spotEnabled:!1,spotRadius:1.5,anchorX:0,anchorZ:0});function Vr(n,e){return typeof n=="number"&&Number.isFinite(n)?n:e}function qr(n,e){const t=Math.round(n/e)*e;return Number(t.toFixed(4))}function Bs(n){const e=Zo(),t=n&&typeof n=="object"?n:{};return{version:1,spotEnabled:t.spotEnabled===!0,spotRadius:qr(z(Vr(t.spotRadius,e.spotRadius),Rs,Po),.1),anchorX:qr(z(Vr(t.anchorX,e.anchorX),-120,120),.1),anchorZ:qr(z(Vr(t.anchorZ,e.anchorZ),-120,120),.1)}}function Kw(n){try{return Bs(JSON.parse((n==null?void 0:n.getItem(Ru))??"null"))}catch{return Zo()}}function Yw(n,e){try{n==null||n.setItem(Ru,JSON.stringify(Bs(e)))}catch{}}const od=.78;function cd(n,e,t){const i=z((t-n)/Math.max(1e-6,e-n),0,1);return i*i*(3-2*i)}function Cu(n,e){const t=Math.max(.1,e),i=Math.max(0,n)/t;if(i<=od)return{zone:"inside",alert:0,penalty:0};if(i<=1)return{zone:"edge",alert:.24*cd(od,1,i),penalty:0};const a=cd(0,z(t*.2,.15,.4),n-t);return{zone:"outside",alert:.24+.76*a,penalty:a}}function ld(n){return{enabled:n.spotEnabled,scoring:!1,horizontalDistance:0,horizontalRatio:0,spotZone:"inside",spotAlert:0,spotPenalty:0,overallZone:"inside",inZone:!0}}function dd(){return{duration:0,spotInRatio:1,horizontalRms:0,maxHorizontal:0,currentStreak:0,bestStreak:0}}class Jw{constructor(e=Zo()){f(this,"config");f(this,"currentFrame");f(this,"currentStats",dd());f(this,"spotInTime",0);f(this,"horizontalSqIntegral",0);this.config=Bs(e),this.currentFrame=ld(this.config)}get configuration(){return this.config}get frame(){return this.currentFrame}get stats(){return this.currentStats}setConfig(e,t=!1){const i=Bs(e),a=i.spotRadius!==this.config.spotRadius||i.anchorX!==this.config.anchorX||i.anchorZ!==this.config.anchorZ||i.spotEnabled!==this.config.spotEnabled;this.config=i,t&&a&&this.resetStats(),this.currentFrame.enabled=i.spotEnabled}resetStats(){this.spotInTime=0,this.horizontalSqIntegral=0,this.currentStats=dd(),this.currentFrame=ld(this.config)}evaluate(e,t,i,a,s){const r=this.config,o=r.spotEnabled,c=e.x-r.anchorX,l=e.z-r.anchorZ,d=Math.hypot(c,l),h=d/Math.max(.1,r.spotRadius),u=r.spotEnabled?Cu(s??d,r.spotRadius):{zone:"inside",alert:0,penalty:0},m=!r.spotEnabled||u.zone!=="outside",v=o&&i,_=v&&a>0&&Number.isFinite(a)?Math.min(a,.1):0;if(_>0){const g=this.currentStats;g.duration+=_,m?(this.spotInTime+=_,g.currentStreak+=_,g.currentStreak>g.bestStreak&&(g.bestStreak=g.currentStreak)):g.currentStreak=0,this.horizontalSqIntegral+=d*d*_,d>g.maxHorizontal&&(g.maxHorizontal=d),g.spotInRatio=this.spotInTime/g.duration,g.horizontalRms=Math.sqrt(this.horizontalSqIntegral/g.duration)}return this.currentFrame={enabled:o,scoring:v,horizontalDistance:d,horizontalRatio:h,spotZone:u.zone,spotAlert:u.alert,spotPenalty:u.penalty,overallZone:u.zone,inZone:m},this.currentFrame}}const vn=192,ps=Math.PI*2/vn;function Zw(n,e){return Xi.smoothstep(n,e-Xi.clamp(e*.25,.18,.5),e)}function Qw(n){return{halfWidth:Math.min(n*Math.PI/4,1.1),heightSpread:Xi.clamp(n*.92,1.15,1.9)}}class e_ extends et{constructor(){const e=new Float32Array(vn*6),t=[];for(let a=0;a<vn;a++){const s=Math.cos(a*ps),r=Math.sin(a*ps);e.set([s,0,r,s,1,r],a*6)}for(let a=0;a<vn*2;a++){const s=a%vn*2,r=(a+1)%vn*2;t.push(s,r,s+1,s+1,r,r+1)}const i=new ni().setAttribute("position",new Qt(e,3)).setAttribute("floorHeight",new Qt(new Float32Array(vn*2),1).setUsage(Ya)).setIndex(t);i.setDrawRange(0,0),super(i,new ci({transparent:!0,depthWrite:!1,side:bi,blending:Is,toneMapped:!1,forceSinglePass:!0,uniforms:{uDirection:{value:new Vt(1,0)},uRadius:{value:1},uAircraftHeight:{value:0},uHeightSpread:{value:1},uAngularExtent:{value:.1},uReveal:{value:0},uPenalty:{value:0}},vertexShader:`
        attribute float floorHeight;
        uniform float uRadius, uAircraftHeight, uHeightSpread;
        varying vec3 vPosition, vNormal, vViewDirection;
        void main() {
          float bottom = max(floorHeight, uAircraftHeight - uHeightSpread * 3.0);
          float top = max(bottom, uAircraftHeight + uHeightSpread * 3.0);
          vPosition = vec3(position.x * uRadius, mix(bottom, top, position.y), position.z * uRadius);
          vec4 viewPosition = modelViewMatrix * vec4(vPosition, 1.0);
          vNormal = normalMatrix * vec3(position.x, 0.0, position.z);
          vViewDirection = -viewPosition.xyz;
          gl_Position = projectionMatrix * viewPosition;
        }
      `,fragmentShader:`
        uniform vec2 uDirection;
        uniform float uAngularExtent, uAircraftHeight, uHeightSpread, uReveal, uPenalty;
        varying vec3 vPosition, vNormal, vViewDirection;
        void main() {
          vec2 radial = normalize(vPosition.xz);
          // Smooth, compact illumination: no panel outline, texture, stripes or animated noise.
          float angular = max(0.0, 1.0 - dot(radial, uDirection)) / uAngularExtent;
          float horizontal = exp(-5.0 * angular) * (1.0 - smoothstep(0.55, 1.0, angular));
          float height = abs(vPosition.y - uAircraftHeight) / uHeightSpread;
          float vertical = exp(-1.25 * height * height) * (1.0 - smoothstep(2.0, 3.0, height));
          float illumination = horizontal * vertical * uReveal;
          // Only the cylinder's real silhouette gets a thin luminous rim, like a light field.
          float facing = abs(dot(normalize(vNormal), normalize(vViewDirection)));
          float rim = 1.0 - smoothstep(0.0, max(0.055, fwidth(facing) * 1.5), facing);
          float grazing = pow(1.0 - min(facing, 1.0), 4.0);
          vec3 light = mix(vec3(0.65, 0.85, 1.0), vec3(0.9, 0.97, 1.0), uReveal);
          vec3 color = mix(light, vec3(1.0, 0.025, 0.055), sqrt(uPenalty));
          float alpha = illumination * (0.28 + 0.10 * grazing + 0.55 * rim);
          gl_FragColor = vec4(color, alpha);
        }
      `})),this.name="PositionBoundaryBarrier",this.visible=!1,this.frustumCulled=!1,this.renderOrder=5}update(e,t,i){const a=e.spotRadius,s=t.x-e.anchorX,r=t.z-e.anchorZ,o=Math.hypot(s,r),c=Zw(o,a);this.visible=c>0;const l=this.material.uniforms;if(l.uReveal.value=c,l.uPenalty.value=Cu(o,a).penalty,!this.visible){this.geometry.setDrawRange(0,0);return}l.uDirection.value.set(o>1e-6?s/o:1,o>1e-6?r/o:0);const d=i.heightAt(e.anchorX,e.anchorZ),h=t.y-d,{halfWidth:u,heightSpread:m}=Qw(a),v=u/a;this.position.set(e.anchorX,d,e.anchorZ),l.uRadius.value=a,l.uAircraftHeight.value=h,l.uHeightSpread.value=m,l.uAngularExtent.value=1-Math.cos(v);const _=Xi.euclideanModulo(Math.atan2(r,s)-v,Math.PI*2),g=Math.floor(_/ps),b=Math.ceil((_+v*2)/ps)-g;this.geometry.setDrawRange(g*6,b*6);const E=this.geometry.getAttribute("position"),T=this.geometry.getAttribute("floorHeight");let x=!1;for(let y=g;y<=g+b;y++){const S=y%vn*2,A=E.getX(S)*a,w=E.getZ(S)*a,R=Math.fround(i.heightAt(e.anchorX+A,e.anchorZ+w)-d+.025);T.getX(S)!==R&&(T.setX(S,R),T.setX(S+1,R),x=!0)}x&&(T.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}class t_{constructor(){f(this,"corners",[]);f(this,"rotated",new Z);f(this,"orientation",new At);f(this,"contact",new Z)}configure(e,t){this.corners=[],t.updateWorldMatrix(!0,!0);const i=t.matrixWorld.clone().invert(),a=new zt,s=r=>{if(!(r.name==="MainRotor"||r.name==="TailRotor")){if(r instanceof et){r.geometry.computeBoundingBox();const o=r.geometry.boundingBox;if(o&&!o.isEmpty()){a.multiplyMatrices(i,r.matrixWorld);for(const c of[o.min.x,o.max.x])for(const l of[o.min.y,o.max.y])for(const d of[o.min.z,o.max.z])this.corners.push(new Z(c,l,d).applyMatrix4(a))}}for(const o of r.children)s(o)}};s(e)}sample(e,t,i,a){this.orientation.set(t.x,t.y,t.z,t.w),this.contact.copy(e);let s=-1;for(const r of this.corners){this.rotated.copy(r).applyQuaternion(this.orientation).add(e);const o=(this.rotated.x-i)**2+(this.rotated.z-a)**2;o>s&&(s=o,this.contact.copy(this.rotated))}return this.contact}}class i_{constructor(){f(this,"group",new Zt);f(this,"target",new Au);f(this,"barrier",new e_);f(this,"barrierConfig",null);f(this,"active",!1);f(this,"aircraftBoundary",new t_);this.group.name="TrainingPrecisionGuide",this.target.name="PositionTarget",this.group.add(this.target,this.barrier),this.group.visible=!1}get isVisible(){return this.group.visible}configureAircraft(e,t){this.aircraftBoundary.configure(e,t)}boundaryDistance(e,t,i,a){const s=this.aircraftBoundary.sample(e,t,i,a);return Math.hypot(s.x-i,s.z-a)}setVisible(e){this.active=e,this.group.visible=e,e||(this.barrier.visible=!1,this.barrierConfig=null)}update(e,t,i){if(this.group.visible=this.active&&e.spotEnabled,this.barrierConfig=this.group.visible?e:null,!this.barrierConfig){this.barrier.visible=!1,this.target.visible=!1;return}const{anchorX:a,anchorZ:s,spotRadius:r}=e;this.target.visible=!0,this.target.place(a,0,s,r,i),this.target.setAlert(0)}updateAircraft(e,t,i=!0,a){if(!this.group.visible||!this.barrierConfig||!i){this.barrier.visible=!1;return}const{anchorX:s,anchorZ:r}=this.barrierConfig,o=a?this.aircraftBoundary.sample(e,a,s,r):e;this.barrier.update(this.barrierConfig,o,t)}dispose(){this.setVisible(!1),this.target.dispose(),this.barrier.dispose()}}class n_{constructor(){f(this,"group",new Zt);f(this,"active",!1);f(this,"drop",new Tu(2));this.group.name="TrainingGroundGuide",this.group.visible=!1,this.drop.name="AircraftVertical",this.group.add(this.drop)}setVisible(e){this.active=e,this.group.visible=e}update(e,t,i=!0){if(this.group.visible=this.active&&i,!this.group.visible)return;this.drop.position.set(e.x,t.heightAt(e.x,e.z)+.025,e.z);const a=e.y-this.drop.position.y;this.drop.visible=a>0,this.drop.setPoint(0,0,0,0,0,1,0),this.drop.setPoint(1,0,Math.max(0,a),0,0,1,0),this.drop.commit()}dispose(){this.setVisible(!1),this.drop.dispose()}}const a_=.012;class s_{constructor(){f(this,"group",new Zt);f(this,"ring",new Au);this.group.name="TrainingRotorGuide",this.group.visible=!1,this.ring.name="RotorDiscRing",this.ring.setAlert(0),this.group.add(this.ring)}get isVisible(){return this.group.visible}setVisible(e){this.group.visible=e}configure(e,t){this.ring.place(-t.x,e.headHeight-t.y,-t.z,e.mainRadius+a_)}dispose(){this.setVisible(!1),this.ring.dispose()}}const r_=["position","normal","uv","uv1","color","tangent"],hd=1e-6;function ud(n,e){if(n[0][e].length===0)return null;const i=new ni;for(const a of n)i.setAttribute(a.name,new ca(a[e],a.itemSize));return i.computeBoundingBox(),i.computeBoundingSphere(),i}function Pa(n,e,t,i){const a=n.getAttribute("position");if(!a||a.count<3)return{front:null,back:null};const s=e.clone().normalize(),r=!!i,o=r?new gt().getNormalMatrix(i):null,c=new Z,l=a.count,d=new Float32Array(l*3),h=new Float32Array(l);let u=!1,m=!1;for(let x=0;x<l;x++){c.fromBufferAttribute(a,x),r&&c.applyMatrix4(i),d[x*3]=c.x,d[x*3+1]=c.y,d[x*3+2]=c.z;const y=s.x*c.x+s.y*c.y+s.z*c.z+t;h[x]=y,y>hd?u=!0:y<-hd&&(m=!0)}if(!m||!u){const x=n.clone();return r&&x.applyMatrix4(i),x.computeBoundingBox(),x.computeBoundingSphere(),m?{front:null,back:x}:{front:x,back:null}}const v=[{name:"position",itemSize:3,src:new Qt(d,3),isNormal:!1,front:[],back:[]}];for(const x of r_){if(x==="position")continue;const y=n.getAttribute(x);if(y)if(x==="normal"&&o){const S=new Float32Array(l*3);for(let A=0;A<l;A++)c.fromBufferAttribute(y,A).applyMatrix3(o).normalize(),S[A*3]=c.x,S[A*3+1]=c.y,S[A*3+2]=c.z;v.push({name:"normal",itemSize:3,src:new Qt(S,3),isNormal:!0,front:[],back:[]})}else v.push({name:x,itemSize:y.itemSize,src:y,isNormal:x==="normal",front:[],back:[]})}const _=(x,y)=>{for(const S of v){const A=S[x],w=S.src;A.push(w.getX(y)),S.itemSize>=2&&A.push(w.getY(y)),S.itemSize>=3&&A.push(w.getZ(y)),S.itemSize>=4&&A.push(w.getW(y))}},g=(x,y,S,A)=>{const w=1-A;for(const R of v){const P=R[x],I=R.src,N=I.getX(y)*w+I.getX(S)*A,O=R.itemSize>=2?I.getY(y)*w+I.getY(S)*A:0,L=R.itemSize>=3?I.getZ(y)*w+I.getZ(S)*A:0;if(R.isNormal&&R.itemSize===3){const B=Math.hypot(N,O,L)||1;P.push(N/B,O/B,L/B)}else P.push(N),R.itemSize>=2&&P.push(O),R.itemSize>=3&&P.push(L),R.itemSize>=4&&P.push(I.getW(y)*w+I.getW(S)*A)}},b=(x,y,S,A,w)=>{const R=h[x],P=h[y],I=h[S],N=R/(R-P),O=R/(R-I);_(A,x),g(A,x,y,N),g(A,x,S,O),_(w,y),_(w,S),g(w,x,S,O),_(w,y),g(w,x,S,O),g(w,x,y,N)},E=n.getIndex(),T=Math.floor(E?E.count/3:l/3);for(let x=0;x<T;x++){const y=E?E.getX(x*3):x*3,S=E?E.getX(x*3+1):x*3+1,A=E?E.getX(x*3+2):x*3+2,w=h[y]>=0,R=h[S]>=0,P=h[A]>=0;w&&R&&P?(_("front",y),_("front",S),_("front",A)):!w&&!R&&!P?(_("back",y),_("back",S),_("back",A)):w&&!R&&!P?b(y,S,A,"front","back"):!w&&R&&P?b(y,S,A,"back","front"):R&&!P&&!w?b(S,A,y,"front","back"):!R&&P&&w?b(S,A,y,"back","front"):P&&!w&&!R?b(A,y,S,"front","back"):b(A,y,S,"back","front")}return{front:ud(v,"front"),back:ud(v,"back")}}function o_(n,e){const t=n.getAttribute("position");if(!t||t.count<2)return new Z(1,0,0);const i=new Z;let a=0,s=0,r=0;for(let c=0;c<t.count;c++)i.fromBufferAttribute(t,c),e&&i.applyMatrix4(e),a+=i.x*i.x,s+=i.z*i.z,r+=i.x*i.z;const o=.5*Math.atan2(2*r,a-s);return new Z(Math.cos(o),0,Math.sin(o)).normalize()}const Pu=new Z(1,0,0),jn=new Z(0,1,0),fd=new Z(0,0,1),c_=9.81,l_=1/120,Ci=Math.PI/180,vt=(n,e,t)=>Math.max(e,Math.min(t,n));function d_(n){switch(n){case"fuselage":return"canopy";case"skids":return"plastic";case"tail":return"carbonTube";case"mainBladeOuter":case"mainBladeInner":case"tailBlade":return"blade"}}function h_(n){const e=n.velocity.x,t=n.velocity.y,i=n.velocity.z,a=Math.hypot(e,t,i),s=Math.max(0,-t),r=n.attitude,o=Math.hypot(r.x,r.y,r.z,r.w)||1,c=r.x/o,l=r.z/o,d=1-2*(c*c+l*l),h=vt(Math.abs(n.rotorSpeed)/220,0,1.3),u=vt(a/14,0,1.6),m=vt(s/10,0,1.6),v=vt(.54*u+.3*m+.16*h,0,1.5),_=v>=.72||s>=7.5||a>=12;let g;v>=1.12&&h>=.65?g=["detached","detached"]:v>=.88&&h>=.55?g=["detached","bent"]:g=["bent","bent"];const b=(n.tailScrape??0)>.12||(n.tailDamage??0)>.4,E=v>=1.12||b&&a>=15?"detached":"bent",T=E==="detached"||b||v>=.58?"detached":"intact";let x;return d<-.05?x=v>=1.35?"detached":"intact":d<=.45?v>=.78?x="detached":v>=.5?x="bent":x="intact":s>=5.2||(n.skidImpact??0)>=.65||v>=.62?x="detached":s>=2.2||v>=.36?x="bent":x="intact",{severity:v,upY:d,powerCut:_,mainBlades:g,tailBoom:E,tailBlades:T,skids:x}}function u_(n,e){const t=n.getAttribute("position");if(!t||t.count<3)return new Z(0,1,0);const i=new Z;let a=0,s=0;for(let h=0;h<t.count;h++)i.fromBufferAttribute(t,h),e&&i.applyMatrix4(e),a+=i.x,s+=i.y;a/=t.count,s/=t.count;let r=0,o=0,c=0;for(let h=0;h<t.count;h++){i.fromBufferAttribute(t,h),e&&i.applyMatrix4(e);const u=i.x-a,m=i.y-s;r+=u*u,o+=m*m,c+=u*m}const l=.5*Math.atan2(2*c,r-o),d=new Z(Math.cos(l),Math.sin(l),0);return(d.y<0||Math.abs(d.y)<1e-4&&d.x<0)&&d.negate(),d.normalize()}function pd(n,e){if(!e)return!1;let t=n;for(;t;){if(t===e)return!0;t=t.parent}return!1}function Wr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function f_(n){switch(n){case"fuselage":return{drag:.25,angDrag:.45,restitution:.07,friction:.82};case"tail":return{drag:.45,angDrag:.5,restitution:.14,friction:.78};case"skids":return{drag:.55,angDrag:.55,restitution:.16,friction:.78};case"mainBladeOuter":return{drag:1.65,angDrag:.9,restitution:.14,friction:.84};case"mainBladeInner":return{drag:1.25,angDrag:.8,restitution:.14,friction:.82};case"tailBlade":return{drag:1.85,angDrag:1.1,restitution:.14,friction:.85}}}function Zi(n,e,t=new Z,i=0,a=0){if(e.length===0)return null;const s=new Qs;for(const h of e)h.geometry.boundingBox||h.geometry.computeBoundingBox(),h.geometry.boundingBox&&s.union(h.geometry.boundingBox);if(s.isEmpty())return null;const r=s.getCenter(new Z),o=s.getSize(new Z).multiplyScalar(.5),c=new Zt;c.name=`CrashDebris_${n}`;const l=[];for(const h of e){h.geometry.translate(-r.x,-r.y,-r.z),h.geometry.computeBoundingBox(),h.geometry.computeBoundingSphere(),l.push(h.geometry);const u=new et(h.geometry,h.material);u.castShadow=h.castShadow,u.receiveShadow=h.receiveShadow,u.frustumCulled=!0,c.add(u)}const d=f_(n);return{kind:n,side:i,breakRadius:a,group:c,localCentroid:r,halfExtents:o,spanDir:t.clone(),...d,ownedGeometries:l}}function p_(n){const e=Math.max(.015,n.halfExtents.x*.9),t=Math.max(.01,n.halfExtents.y*.9),i=Math.max(.015,n.halfExtents.z*.9);if(n.kind==="tail")return[new Z(e,0,0),new Z(0,0,i),new Z(0,0,-i),new Z(-e,t,0),new Z(-e,-t,0),new Z(-e,0,i),new Z(-e,0,-i)];if(n.kind==="mainBladeOuter"||n.kind==="mainBladeInner"||n.kind==="tailBlade")return[new Z(e,0,i),new Z(e,0,-i),new Z(-e,0,i),new Z(-e,0,-i),new Z(0,t,0),new Z(0,-t,0)];const a=[];for(const s of[-1,1])for(const r of[-1,1])for(const o of[-1,1])a.push(new Z(s*e,r*t,o*i));return a}function md(n,e,t){const i=Math.max(.022,(e*e+t*t)*.42),a=Math.max(.03,(n*n+t*t)*.4),s=Math.max(.03,(n*n+e*e)*.4);return new Z(1/i,1/a,1/s)}function m_(n,e){const t=n.getObjectByName("MainRotor"),i=n.getObjectByName("TailRotor"),a=t?t.rotation.y:0,s=i?i.rotation.z:0;t&&(t.rotation.y=0),i&&(i.rotation.z=0),n.updateMatrixWorld(!0);const r=n.matrixWorld.clone().invert(),o=new zt().makeTranslation(0,-e.headHeight,0),c=new zt().makeTranslation(e.tailArm,-e.tailHeight,-e.tailOffsetZ),l=[],d=[],h=[],u=[],m=[],v=-.25*e.tailArm,_=new Qs,g=new zt;n.traverse(T=>{var I;if(!(T instanceof et))return;const x=(I=T.geometry)==null?void 0:I.getAttribute("position");if(!x||x.count<3)return;g.multiplyMatrices(r,T.matrixWorld);const y=T.name||"",S=pd(T,t),A=pd(T,i);if(/^(MainBlade|Hauptrotorblatt)/i.test(y)){const N=new zt().multiplyMatrices(o,g);u.push({mesh:T,matrix:N});return}if(/^(TailBlade|Heckrotorbla)/i.test(y)){const N=new zt().multiplyMatrices(c,g);m.push({mesh:T,matrix:N});return}const w=N=>{const O=T.geometry.clone();O.applyMatrix4(g),O.computeBoundingBox(),O.computeBoundingSphere(),N.push({geometry:O,material:T.material,castShadow:T.castShadow,receiveShadow:T.receiveShadow})};if(S||/^MainHub/i.test(y)){w(l);return}if(A||/^TailHub/i.test(y)){w(d);return}if(T.geometry.boundingBox||T.geometry.computeBoundingBox(),_.copy(T.geometry.boundingBox).applyMatrix4(g),/skid|legs/i.test(y)||/plasticwhite/i.test(y)&&_.max.y<-.05){w(h);return}const P=Pa(T.geometry,Pu,-v,g);P.front&&l.push({geometry:P.front,material:T.material,castShadow:T.castShadow,receiveShadow:T.receiveShadow}),P.back&&d.push({geometry:P.back,material:T.material,castShadow:T.castShadow,receiveShadow:T.receiveShadow})}),t&&(t.rotation.y=a),i&&(i.rotation.z=s),n.updateMatrixWorld(!0);const b=[],E=T=>{T&&b.push(T)};if(E(Zi("fuselage",l)),E(Zi("tail",d)),E(Zi("skids",h)),u.length>0){let T=u[0],x=-1;for(const O of u){O.mesh.geometry.boundingBox||O.mesh.geometry.computeBoundingBox(),_.copy(O.mesh.geometry.boundingBox).applyMatrix4(O.matrix);const L=_.getSize(new Z),B=L.x*L.x+L.z*L.z;B>x&&(x=B,T=O)}const y=o_(T.mesh.geometry,T.matrix),S=.34*e.mainRadius,A=.44*e.mainRadius,w=[],R=[],P=[],I=[];for(const{mesh:O,matrix:L}of u){const B=Pa(O.geometry,y,0,L);if(B.front){const q=Pa(B.front,y,-S);B.front.dispose(),q.front&&w.push({geometry:q.front,material:O.material,castShadow:O.castShadow,receiveShadow:O.receiveShadow}),q.back&&R.push({geometry:q.back,material:O.material,castShadow:O.castShadow,receiveShadow:O.receiveShadow})}if(B.back){const q=Pa(B.back,y,A);B.back.dispose(),q.front&&P.push({geometry:q.front,material:O.material,castShadow:O.castShadow,receiveShadow:O.receiveShadow}),q.back&&I.push({geometry:q.back,material:O.material,castShadow:O.castShadow,receiveShadow:O.receiveShadow})}}const N=y.clone().negate();E(Zi("mainBladeOuter",w,y,1,S)),E(Zi("mainBladeOuter",I,N,-1,A)),E(Zi("mainBladeInner",R,y,1,S)),E(Zi("mainBladeInner",P,N,-1,A))}if(m.length>0){let T=m[0],x=-1;for(const w of m){w.mesh.geometry.boundingBox||w.mesh.geometry.computeBoundingBox(),_.copy(w.mesh.geometry.boundingBox).applyMatrix4(w.matrix);const R=_.getSize(new Z),P=R.x*R.x+R.y*R.y;P>x&&(x=P,T=w)}const y=u_(T.mesh.geometry,T.matrix),S=[],A=[];for(const{mesh:w,matrix:R}of m){const P=Pa(w.geometry,y,0,R);P.front&&S.push({geometry:P.front,material:w.material,castShadow:w.castShadow,receiveShadow:w.receiveShadow}),P.back&&A.push({geometry:P.back,material:w.material,castShadow:w.castShadow,receiveShadow:w.receiveShadow})}E(Zi("tailBlade",S,y,1)),E(Zi("tailBlade",A,y.clone().negate(),-1))}return b}class g_{constructor(){f(this,"group",new Zt);f(this,"cachedModel",null);f(this,"templates",[]);f(this,"hingeGroups",[]);f(this,"animatedHinges",[]);f(this,"mainRotorHinge",null);f(this,"tailRotorHinge",null);f(this,"bodies",[]);f(this,"fuselageBody",null);f(this,"_active",!1);f(this,"_elapsed",0);f(this,"_focus",new Z);f(this,"_lastDamage",null);f(this,"_castShadow",!1);f(this,"_powerCut",!1);f(this,"_rotorSpeed",0);f(this,"_rotorPhase",0);f(this,"_tailRatio",4.6);f(this,"_bladeSweepRadius",.4);f(this,"_imbalance",.7);f(this,"_bladeScrape",0);f(this,"_motorThrashTime",0);f(this,"_slapCooldown",0);f(this,"_mainHubLocalOffset",new Z);f(this,"stepRand",Wr(1));f(this,"tmpVec",new Z);f(this,"tmpHead",new Z);f(this,"tmpUp",new Z);f(this,"tmpEcc",new Z);f(this,"tmpLocalPt",new Z);f(this,"tmpR",new Z);f(this,"tmpVpt",new Z);f(this,"tmpInvQ",new At);f(this,"tmpImpLocal",new Z);f(this,"tmpRLocal",new Z);f(this,"tmpTorque",new Z);f(this,"tmpImpactPos",new Z);this.group.name="CrashDebris",this.group.visible=!1}get active(){return this._active}get focusPosition(){return this._focus}get pieceCount(){return this.bodies.length}get pieceKinds(){return this.bodies.map(e=>e.template.kind)}get lastDamage(){return this._lastDamage}get powerCut(){return this._powerCut}get rotorSpeed(){return this._rotorSpeed}get bladeScrape(){return this._bladeScrape}setCastShadow(e){this._castShadow=e;for(const t of this.templates)t.group.traverse(i=>{i instanceof et&&(i.castShadow=e)})}resetHierarchy(){for(const e of this.templates)e.group.parent&&e.group.parent.remove(e.group),e.group.position.set(0,0,0),e.group.quaternion.identity(),e.group.scale.set(1,1,1),e.group.visible=!0;for(const e of this.hingeGroups)e.parent&&e.parent.remove(e);this.hingeGroups=[],this.animatedHinges=[],this.mainRotorHinge=null,this.tailRotorHinge=null}createHinge(e,t){const i=new Zt;return i.name=t,e.add(i),this.hingeGroups.push(i),i}animateHingeTo(e,t,i,a,s){const r=t.clone().normalize();r.w<0&&r.set(-r.x,-r.y,-r.z,-r.w);const o=Math.hypot(r.x,r.y,r.z),c=2*Math.atan2(o,r.w);if(o<1e-5||c<1e-4){e.quaternion.copy(r);return}const l=new Z(r.x/o,r.y/o,r.z/o);e.quaternion.identity(),this.animatedHinges.push({group:e,axis:l,targetAngle:c,delay:i,duration:a,overshoot:s})}updateHingeAnimations(){for(const e of this.animatedHinges){const t=vt((this._elapsed-e.delay)/e.duration,0,1);let i;if(t<=0)i=0;else if(t>=1)i=1;else{const a=1-Math.pow(1-t,3),s=Math.sin(Math.PI*t);i=a+e.overshoot*s*s}e.group.quaternion.setFromAxisAngle(e.axis,e.targetAngle*i)}}invalidate(){this.clear(),this.resetHierarchy();for(const e of this.templates)for(const t of e.ownedGeometries)t.dispose();this.templates=[],this.cachedModel=null}clear(){this._active=!1,this._elapsed=0,this.bodies=[],this.fuselageBody=null,this._powerCut=!1,this._rotorSpeed=0,this._bladeScrape=0,this._motorThrashTime=0,this.group.visible=!1}dispose(){this.invalidate()}ensureTemplates(e,t){this.cachedModel===e&&this.templates.length>0||(this.invalidate(),this.templates=m_(e,t),this.cachedModel=e,this.setCastShadow(this._castShadow))}forEachContactPoint(e,t){for(let i=0;i<e.contactPoints.length;i++)t(e.contactPoints[i]);for(let i=0;i<e.hingedContacts.length;i++){const a=e.hingedContacts[i],s=a.hinge.quaternion,r=a.hinge.position;for(let o=0;o<a.localPoints.length;o++)this.tmpLocalPt.copy(a.localPoints[o]).applyQuaternion(s).add(r),t(this.tmpLocalPt)}}maxGroundPenetration(e,t){let i=-1/0;return this.forEachContactPoint(e,a=>{this.tmpR.copy(a).applyQuaternion(e.quaternion);const s=e.position.x+this.tmpR.x,r=e.position.y+this.tmpR.y,o=e.position.z+this.tmpR.z,c=t.heightAt(s,o)+e.contactPad-r;c>i&&(i=c)}),i}applyWorldImpulse(e,t,i,a,s){e.velocity.x+=i,e.velocity.y+=a,e.velocity.z+=s,this.tmpInvQ.copy(e.quaternion).invert(),this.tmpRLocal.copy(t).applyQuaternion(this.tmpInvQ),this.tmpImpLocal.set(i,a,s).applyQuaternion(this.tmpInvQ),this.tmpTorque.crossVectors(this.tmpRLocal,this.tmpImpLocal),this.tmpTorque.multiply(e.invInertia),this.tmpTorque.applyQuaternion(e.quaternion),e.angularVelocity.add(this.tmpTorque)}effectiveInvMass(e,t,i,a,s){this.tmpInvQ.copy(e.quaternion).invert(),this.tmpRLocal.copy(t).applyQuaternion(this.tmpInvQ),this.tmpImpLocal.set(i,a,s).applyQuaternion(this.tmpInvQ),this.tmpTorque.crossVectors(this.tmpRLocal,this.tmpImpLocal);const r=e.invInertia;return 1+(this.tmpTorque.x*this.tmpTorque.x*r.x+this.tmpTorque.y*this.tmpTorque.y*r.y+this.tmpTorque.z*this.tmpTorque.z*r.z)}trigger(e,t,i,a,s,r,o,c,l=4.6){var ce;this.ensureTemplates(t,i),this.resetHierarchy();const d=h_(e);this._lastDamage=d,this._powerCut=d.powerCut;const h=new Z(e.position.x,e.position.y,e.position.z),u=new Z(e.velocity.x,e.velocity.y,e.velocity.z),m=new At(e.attitude.x,e.attitude.y,e.attitude.z,e.attitude.w).normalize(),_=new Z(e.rates.x,e.rates.y,e.rates.z).clone().applyQuaternion(m),g=new At().setFromAxisAngle(jn,-s),b=new At().setFromAxisAngle(fd,r),E=new Z(0,i.headHeight,0),T=new Z(-i.tailArm,i.tailHeight,i.tailOffsetZ),x=new Z(-a.x,i.headHeight-a.y,-a.z),y=new Z(-i.tailArm-a.x,i.tailHeight-a.y,i.tailOffsetZ-a.z),S=new Z(a.x,a.y,a.z),A=-.25*i.tailArm,w=new Z(A,i.tailHeight,0),R=Pu.clone().applyQuaternion(m),P=jn.clone().applyQuaternion(m),I=fd.clone().applyQuaternion(m),O=jn.clone().applyQuaternion(m.clone().invert()).y>=0?1:-1,L=vt(Math.abs(e.rotorSpeed)/210,.2,1.2),B=vt(Math.max(.35,d.severity),.35,1.35),q=Math.floor((e.time*1e3+e.position.x*131+e.position.z*977+s*409)*17)^5351363,$=c??q,ne=Wr($);this.stepRand=Wr($^2654435769);const k=(ee,F)=>ee+(F-ee)*ne(),re=()=>ne()<.5?-1:1,ae=this.templates.find(ee=>ee.kind==="fuselage")??null,me=this.templates.find(ee=>ee.kind==="tail")??null,le=this.templates.find(ee=>ee.kind==="skids")??null,ze=this.templates.filter(ee=>ee.kind==="mainBladeInner"),Xe=this.templates.filter(ee=>ee.kind==="mainBladeOuter"),Re=this.templates.filter(ee=>ee.kind==="tailBlade"),Q=d.mainBlades[0]!==d.mainBlades[1]&&ne()<.5?{1:d.mainBlades[1],[-1]:d.mainBlades[0]}:{1:d.mainBlades[0],[-1]:d.mainBlades[1]};this.bodies=[],this.fuselageBody=null,this._elapsed=0,this._focus.copy(h);const Y=Math.abs(e.rotorSpeed),we=d.severity<.5?.62-.18*d.severity:vt(.48-.14*(d.severity-.5),.22,.48);this._rotorSpeed=Y*we;const Ie=Math.max(0,Y-this._rotorSpeed),be=d.upY<.55||(e.bladeScrape??0)>.05||d.severity>=.72,Ve=be?vt(.68+.45*(1-Math.max(0,d.upY)),.68,1.15):.22,tt=vt((Y*Y-this._rotorSpeed*this._rotorSpeed)/48400,0,1.35)*Ve;this._rotorPhase=s,this._tailRatio=l,this._bladeScrape=be?vt(Y/180,0,1)*.8:0,this._motorThrashTime=0,this._slapCooldown=.09;const qe=(Q[1]==="detached"?1:0)+(Q[-1]==="detached"?1:0);this._imbalance=qe===1?.98:qe===0?.74:.28,this._bladeSweepRadius=qe<2?.58*i.mainRadius:.26*i.mainRadius;const Ke=new Set,nt=[],$e=[];let Je=ae?ae.halfExtents.x:.22,Qe=ae?ae.halfExtents.y:.14,fe=ae?ae.halfExtents.z:.1;if(ae){const ee=ae.localCentroid,F=Math.max(.08,ae.halfExtents.x*.92),Ae=Math.max(.06,ae.halfExtents.y*.9),ve=Math.max(.05,ae.halfExtents.z*.92);nt.push(new Z(F,-Ae*.2,0),new Z(F*.35,Ae*.55,ve),new Z(F*.35,Ae*.55,-ve),new Z(F*.2,-Ae,ve*.85),new Z(F*.2,-Ae,-ve*.85),new Z(-F*.85,0,ve*.85),new Z(-F*.85,0,-ve*.85));const D=E.clone().sub(ee);if(nt.push(D.clone().add(new Z(0,.04,0))),le&&d.skids!=="detached"){Ke.add(le);const H=Math.max(.06,le.halfExtents.x*.92),V=le.halfExtents.y,J=Math.max(.05,le.halfExtents.z*.95);if(d.skids==="intact"){ae.group.add(le.group),le.group.position.copy(le.localCentroid).sub(ee);const se=le.localCentroid.clone().sub(ee);nt.push(new Z(se.x+H,se.y-V,se.z+J),new Z(se.x+H,se.y-V,se.z-J),new Z(se.x-H,se.y-V,se.z+J),new Z(se.x-H,se.y-V,se.z-J))}else{const se=new Z(le.localCentroid.x,le.localCentroid.y+le.halfExtents.y,le.localCentroid.z),he=this.createHinge(ae.group,"CrashHinge_Skids");he.position.copy(se).sub(ee);const X=vt(.4+d.severity*.7,.5,1.15),te=new At().setFromEuler(new nl(re()*k(8,17)*X*Ci,re()*k(5,14)*X*Ci,re()*k(6,15)*X*Ci));this.animateHingeTo(he,te,.01,.11,.18),he.add(le.group),le.group.position.copy(le.localCentroid).sub(se);const ue=le.localCentroid.clone().sub(se);$e.push({hinge:he,localPoints:[new Z(ue.x+H,ue.y-V,ue.z+J),new Z(ue.x+H,ue.y-V,ue.z-J),new Z(ue.x-H,ue.y-V,ue.z+J),new Z(ue.x-H,ue.y-V,ue.z-J)]})}Qe=Math.max(Qe,Math.abs(le.localCentroid.y-V-ee.y)*.9),fe=Math.max(fe,le.halfExtents.z)}let M=null;if(me&&d.tailBoom==="bent"){Ke.add(me),M=this.createHinge(ae.group,"CrashHinge_TailBoom"),M.position.copy(w).sub(ee);const H=vt(.42+d.severity*.9,.48,1.42),V=re()*k(18,42)*H*Ci,J=-O*k(12,30)*H*Ci,se=re()*k(5,14)*H*Ci,he=new At().setFromEuler(new nl(se,V,J));this.animateHingeTo(M,he,.02,.125,.2),M.add(me.group),me.group.position.copy(me.localCentroid).sub(w);const X=me.localCentroid.clone().sub(w),te=me.halfExtents.x*.96,ue=me.halfExtents.y*.94,De=Math.max(.025,me.halfExtents.z*.9);if($e.push({hinge:M,localPoints:[new Z(X.x+te*.35,X.y,0),new Z(X.x-te*.25,X.y,0),new Z(X.x-te,X.y+ue,0),new Z(X.x-te,X.y-ue,0),new Z(X.x-te*.95,X.y,De),new Z(X.x-te*.95,X.y,-De)]}),Je=Math.max(Je,i.tailArm*.58),d.tailBlades==="intact"&&Re.length>0){const _e=this.createHinge(M,"CrashHinge_TailRotor");_e.position.copy(T).sub(w),_e.rotation.set(0,0,r),this.tailRotorHinge=_e;for(const xe of Re)Ke.add(xe),_e.add(xe.group),xe.group.position.copy(xe.localCentroid)}}if(this._mainHubLocalOffset.copy(E).sub(ee),ze.length>0||Xe.length>0){const H=this.createHinge(ae.group,"CrashHinge_MainRotor");H.position.copy(this._mainHubLocalOffset),H.rotation.set(0,-s,0),this.mainRotorHinge=H;const V=vt(.55+d.severity*.65,.55,1.25);for(const J of[1,-1]){const se=ze.find(Ce=>Ce.side===J),he=Xe.find(Ce=>Ce.side===J),X=(ce=se??he)==null?void 0:ce.spanDir;if(!X)continue;const te=new Z().crossVectors(X,jn).normalize(),ue=this.createHinge(H,`CrashHinge_MainRoot_${J>0?"Pos":"Neg"}`),De=(J>0?1:-1)*k(16,42)*V*Ci,_e=O*k(10,26)*V*Ci,xe=new At().setFromAxisAngle(jn,De),He=new At().setFromAxisAngle(te,_e);if(this.animateHingeTo(ue,xe.multiply(He),0,.075,.16),se&&(Ke.add(se),ue.add(se.group),se.group.position.copy(se.localCentroid)),he&&Q[J]!=="detached"){Ke.add(he);const Ce=(se==null?void 0:se.breakRadius)||he.breakRadius,je=se?se.localCentroid.y:he.localCentroid.y,U=new Z(X.x*Ce,je,X.z*Ce),ye=this.createHinge(ue,`CrashHinge_MainKink_${J>0?"Pos":"Neg"}`);ye.position.copy(U);const oe=O*k(36,76)*V*Ci,Se=re()*k(14,38)*V*Ci,Me=re()*k(10,26)*V*Ci,de=new At().setFromAxisAngle(te,oe),Fe=new At().setFromAxisAngle(jn,Se),Ue=new At().setFromAxisAngle(X,Me);this.animateHingeTo(ye,de.multiply(Fe).multiply(Ue),.012,.085,.22),ye.add(he.group),he.group.position.copy(he.localCentroid).sub(U)}}}}for(const ee of this.templates){if(Ke.has(ee))continue;this.group.add(ee.group);const F=new Z,Ae=m.clone();ee.kind==="mainBladeOuter"||ee.kind==="mainBladeInner"?(F.copy(ee.localCentroid).applyQuaternion(g).add(x),Ae.multiply(g)):ee.kind==="tailBlade"?(F.copy(ee.localCentroid).applyQuaternion(b).add(y),Ae.multiply(b)):F.copy(ee.localCentroid).sub(S);const ve=F.clone().applyQuaternion(m),D=h.clone().add(ve),M=u.clone().add(new Z().crossVectors(_,ve)),H=_.clone();switch(ee.kind){case"mainBladeOuter":{const se=ee.spanDir.clone().applyQuaternion(Ae).normalize(),he=new Z().crossVectors(P,se).negate();he.lengthSq()<1e-6?he.copy(R):he.normalize();const X=k(8,12.5)*(.5+.85*L);M.addScaledVector(he,X*.78),M.addScaledVector(se,X*.52),M.y=vt(M.y*.15,0,.45)+k(1,2.1)*vt(B,.4,1.1),H.add(new Z(k(-18,18),-k(16,30)*L,k(-18,18)));break}case"mainBladeInner":{const se=ee.spanDir.clone().applyQuaternion(Ae).normalize(),he=new Z().crossVectors(P,se).negate();he.lengthSq()<1e-6?he.copy(R):he.normalize();const X=k(3.2,5.8)*(.4+.75*L);M.addScaledVector(he,X*.55),M.addScaledVector(se,X*.7),M.y=vt(M.y*.15,0,.4)+k(.7,1.5)*vt(B,.4,1),H.add(new Z(k(-14,14),-k(10,20)*L,k(-14,14)));break}case"tailBlade":{const se=ee.spanDir.clone().applyQuaternion(Ae).normalize(),he=k(3.8,6.8)*(.4+.8*L);M.addScaledVector(se,he*.75),M.addScaledVector(I,k(-2,2)*B),M.y=vt(M.y*.15,0,.4)+k(.7,1.6)*vt(B,.4,1),H.add(new Z(k(-22,22),k(-22,22),k(-22,22)));break}case"tail":{const se=vt(B,.4,1);M.addScaledVector(R,-k(1.8,3.4)*B),M.addScaledVector(I,k(-1.8,1.8)*B),M.y=vt(M.y*.12,0,.35)+k(.65,1.35)*se,H.add(new Z(k(-7.5,7.5)*B,k(-6,6)*B,k(-9.5,9.5)*B));break}case"skids":{const se=vt(B,.4,1);M.addScaledVector(I,re()*k(1.4,2.8)*B),M.addScaledVector(R,k(-1.2,1.6)*B),M.y=vt(M.y*.1,0,.3)+k(.55,1.15)*se,H.add(new Z(k(-8.5,8.5)*B,k(-6,6)*B,k(-8.5,8.5)*B));break}case"fuselage":{M.x*=.82,M.z*=.82;const se=d.severity<.5?.05:.08;M.y=M.y<-.8?vt(-M.y*se,.25,.85):vt(M.y*.25,0,.45);const he=d.severity<.5?.72:1;if(H.add(new Z(k(-5.2,5.2)*B*he,k(-4.2,4.2)*B*he,k(-5.8,5.8)*B*he)),tt>.04){const X=(6.5+12.5*tt)*vt(Ie/110,.25,1.35);H.addScaledVector(P,-X);const te=new Z(Math.cos(-s),0,Math.sin(-s)).applyQuaternion(m),ue=new Z().crossVectors(P,te).negate();ue.y=0,ue.lengthSq()<1e-4?ue.set(Math.cos(s),0,Math.sin(s)):ue.normalize();const De=(2.4+4.4*tt)*k(.85,1.18);M.addScaledVector(ue,De);const _e=(.55+1.05*tt)*k(.85,1.12);M.y=Math.min(2.15,Math.max(M.y,_e));const xe=new Z(-ue.z,0,ue.x);H.addScaledVector(xe,(5.5+9.5*tt)*k(.8,1.2))}break}}const V=ee.kind==="fuselage",J={template:ee,position:D,quaternion:Ae,velocity:M,angularVelocity:H,invInertia:V?md(Je,Qe,fe):md(ee.halfExtents.x,ee.halfExtents.y,ee.halfExtents.z),contactPoints:V?nt:p_(ee),hingedContacts:V?$e:[],contactPad:V?.016:.012,hasIntactSkids:V&&d.skids==="intact",impactCooldown:.09,settled:!1};if(o){const se=this.maxGroundPenetration(J,o);se>0&&(D.y+=se)}ee.group.position.copy(J.position),ee.group.quaternion.copy(J.quaternion),this.bodies.push(J),V&&(this.fuselageBody=J,this._focus.copy(J.position))}this._active=!0,this.group.visible=!0}step(e,t,i=!1,a){if(!this._active||e<=0)return;const s=Math.min(e,.1);this._elapsed+=s,this.updateHingeAnimations();const r=Math.max(1,Math.ceil(s/l_)),o=s/r;let c=3;for(let l=0;l<r;l++){const d=this.fuselageBody,h=!this._powerCut&&i&&this._motorThrashTime<3;if(d&&(this._rotorSpeed>.2||h)){h&&(this._motorThrashTime+=o),this.tmpHead.copy(this._mainHubLocalOffset).applyQuaternion(d.quaternion).add(d.position);const u=this.tmpHead.y-t.heightAt(this.tmpHead.x,this.tmpHead.z);this.tmpUp.set(0,1,0).applyQuaternion(d.quaternion);const m=Math.sqrt(Math.max(.08,1-this.tmpUp.y*this.tmpUp.y*.85)),v=this._bladeSweepRadius*m+.14,_=vt(1-u/Math.max(.22,v),0,1),g=.85*this._rotorSpeed+.0075*this._rotorSpeed*this._rotorSpeed,b=_*(26+1.35*this._rotorSpeed);let E=0;if(h){const x=145-65*_;E=vt((x-this._rotorSpeed)*3.8+52,0,260)}if(this._rotorSpeed=Math.max(0,this._rotorSpeed+(E-g-b)*o),!h&&this._rotorSpeed<.35&&(this._rotorSpeed=0),this._rotorPhase=(this._rotorPhase+this._rotorSpeed*o)%(Math.PI*2),(h||this._rotorSpeed>15)&&(d.settled=!1),this._rotorSpeed>8){const x=vt(this._rotorSpeed/95,0,1.35),y=this._imbalance*x*x*(h?1:.42);this.tmpEcc.set(Math.cos(this._rotorPhase),0,Math.sin(this._rotorPhase)).applyQuaternion(d.quaternion),d.velocity.x+=this.tmpEcc.x*3.6*y*o,d.velocity.z+=this.tmpEcc.z*3.6*y*o,d.angularVelocity.x+=this.tmpEcc.z*26*y*o,d.angularVelocity.z-=this.tmpEcc.x*26*y*o,h&&d.angularVelocity.addScaledVector(this.tmpUp,9.5*y*o)}if(this._slapCooldown-=o,_>.15&&this._rotorSpeed>12&&this._slapCooldown<=0&&d.velocity.y<.85){this._slapCooldown=vt(Math.PI/Math.max(this._rotorSpeed,15),.075,.16)*(.85+.3*this.stepRand());const x=_*vt(this._rotorSpeed/75,.25,1.25)*(h?1.05:.65),y=vt((.55+.95*this.stepRand())*x,.35,1.55);d.velocity.y=Math.max(d.velocity.y,y),d.velocity.x+=(this.stepRand()*2-1)*2.4*x,d.velocity.z+=(this.stepRand()*2-1)*2.4*x,d.angularVelocity.x+=(this.stepRand()*2-1)*10.5*x,d.angularVelocity.y+=(this.stepRand()*2-1)*9*x+(h?3.5*x:0),d.angularVelocity.z+=(this.stepRand()*2-1)*10.5*x;const S=this._rotorSpeed;this._rotorSpeed*=h?.9:.82;const A=S-this._rotorSpeed;d.angularVelocity.addScaledVector(this.tmpUp,-Math.min(9,A*.24)),a&&c>0&&x>.28&&(c--,a({material:"blade",intensity:vt(x*.78,.2,1),position:{x:this.tmpHead.x,y:Math.max(0,this.tmpHead.y),z:this.tmpHead.z}}))}const T=_*vt(this._rotorSpeed/85,0,1);this._bladeScrape+=(T-this._bladeScrape)*Math.min(1,o*18)}else this._bladeScrape*=Math.exp(-16*o);for(const u of this.bodies){if(u.impactCooldown>0&&(u.impactCooldown=Math.max(0,u.impactCooldown-o)),u.settled)continue;const m=u.template;u.velocity.y-=c_*o;const v=Math.exp(-m.drag*o);u.velocity.multiplyScalar(v);const _=Math.exp(-m.angDrag*o);u.angularVelocity.multiplyScalar(_),u.position.addScaledVector(u.velocity,o);const g=u.angularVelocity.x,b=u.angularVelocity.y,E=u.angularVelocity.z;if(g*g+b*b+E*E>1e-8){const S=u.quaternion,A=.5*o,w=(g*S.w+b*S.z-E*S.y)*A,R=(b*S.w+E*S.x-g*S.z)*A,P=(E*S.w+g*S.y-b*S.x)*A,I=(-g*S.x-b*S.y-E*S.z)*A;S.set(S.x+w,S.y+R,S.z+P,S.w+I).normalize()}let T=0,x=0;this.tmpImpactPos.copy(u.position);for(let S=0;S<2;S++)S===0&&(T=0),this.forEachContactPoint(u,A=>{this.tmpR.copy(A).applyQuaternion(u.quaternion);const w=u.position.x+this.tmpR.x,R=u.position.y+this.tmpR.y,P=u.position.z+this.tmpR.z,I=t.heightAt(w,P)+u.contactPad-R;if(I<=0)return;S===0&&T++,this.tmpVpt.crossVectors(u.angularVelocity,this.tmpR).add(u.velocity);const N=this.tmpVpt.y;S===0&&-N>x&&(x=-N,this.tmpImpactPos.set(w,R,P));const O=Math.max(0,I-.004)*14,L=this.effectiveInvMass(u,this.tmpR,0,1,0),q=(-(1+(S===0&&-N>.95?m.restitution:0))*N+O)/L;if(q>0){this.applyWorldImpulse(u,this.tmpR,0,q,0),this.tmpVpt.crossVectors(u.angularVelocity,this.tmpR).add(u.velocity);const $=Math.hypot(this.tmpVpt.x,this.tmpVpt.z);if($>1e-4){const ne=-this.tmpVpt.x/$,k=-this.tmpVpt.z/$,re=this.effectiveInvMass(u,this.tmpR,ne,0,k),ae=Math.min($/re,m.friction*q);this.applyWorldImpulse(u,this.tmpR,ne*ae,0,k*ae)}}});const y=this.maxGroundPenetration(u,t);if(y>.004&&(u.position.y+=(y-.002)*.85,u.velocity.y<0&&(u.velocity.y*=.5)),a&&c>0&&x>.95&&u.impactCooldown<=0&&(c--,u.impactCooldown=.085,a({material:d_(m.kind),intensity:vt((x-.65)/6.2,.18,1),position:{x:this.tmpImpactPos.x,y:this.tmpImpactPos.y,z:this.tmpImpactPos.z}})),T>0){let S=!1;if(u===d&&(this.tmpUp.set(0,1,0).applyQuaternion(u.quaternion),S=Math.abs(this.tmpUp.y)>.55&&!(u.hasIntactSkids&&this.tmpUp.y>.65),S&&!h&&this._rotorSpeed<12)){this.tmpVec.set(1,0,0).applyQuaternion(u.quaternion);const P=this.tmpUp.z>=0?1:-1;u.angularVelocity.addScaledVector(this.tmpVec,P*9*o)}const A=u.velocity.lengthSq(),w=u.angularVelocity.lengthSq();if(!(u===d&&(h||this._rotorSpeed>12||S))&&A<.08&&w<.25){const P=Math.exp(-8.5*o);u.velocity.multiplyScalar(P),u.angularVelocity.multiplyScalar(P);let I=T>=2;u===d&&!I&&(I=Math.abs(this.tmpUp.y)<.4||u.hasIntactSkids&&this.tmpUp.y>.78),I&&A<.0025&&w<.008&&(u.velocity.set(0,0,0),u.angularVelocity.set(0,0,0),u.settled=!0)}}}}for(const l of this.bodies)l.template.group.position.copy(l.position),l.template.group.quaternion.copy(l.quaternion),l.template.kind==="fuselage"&&this._focus.copy(l.position);this.mainRotorHinge&&(this.mainRotorHinge.rotation.y=-this._rotorPhase),this.tailRotorHinge&&(this.tailRotorHinge.rotation.z=this._rotorPhase*this._tailRatio%(Math.PI*2))}}const Bi=(n=0,e=0,t=0)=>new Z(n,e,t);class b_{constructor(e,t=dn,i={}){f(this,"cameraLocked",!1);f(this,"renderer");f(this,"scene",new ha);f(this,"groundCamera",new ky);f(this,"camera",this.groundCamera.camera);f(this,"rig",new Iy);f(this,"helicopter",new Zt);f(this,"trainingPrecision",new i_);f(this,"trainingGround",new n_);f(this,"trainingRotor",new s_);f(this,"crashDebris",new g_);f(this,"vectors",!1);f(this,"trailEnabled",!1);f(this,"modelLabel",p("m0699"));f(this,"modelId","procedural-700-v1");f(this,"aircraftVisible",!0);f(this,"model",new Zt);f(this,"loadRevision",0);f(this,"mainRotor");f(this,"tailRotor");f(this,"blades",[]);f(this,"mainDisc");f(this,"tailDisc");f(this,"materials");f(this,"liveries");f(this,"qualityAssets",null);f(this,"aircraftRadius");f(this,"aircraftGeometry");f(this,"aircraftCg");f(this,"aircraftChord");f(this,"tailRatio");f(this,"activeFieldId",Ft.field.id);f(this,"detail");f(this,"bloom");f(this,"thrustArrow",new al(Bi(0,1,0),Bi(),1,9092607,.15,.07));f(this,"velocityArrow",new al(Bi(1,0,0),Bi(),1,6278127,.15,.07));f(this,"field");f(this,"scars");f(this,"renderPosition",Bi());f(this,"renderAttitude",new At);f(this,"projectedPose",{position:{x:0,y:0,z:0},attitude:{x:0,y:0,z:0,w:1}});f(this,"trailPoints",new Float32Array(600*3));f(this,"trailGeometry",new ni);f(this,"trail");f(this,"trailCount",0);f(this,"trailTime",-1);f(this,"observer");f(this,"container");f(this,"resolutionScale");f(this,"initialAntialias");f(this,"onResize");f(this,"onDebrisImpact");this.container=e,this.detail=i.detail??"medium",this.resolutionScale=i.resolutionScale??Wt[this.detail].resolutionScale,this.aircraftRadius=t.performance.geometry.mainRadius,this.aircraftGeometry=structuredClone(t.performance.geometry),this.aircraftCg={...t.performance.centerOfMass},this.aircraftChord=t.performance.rotor.chord,this.tailRatio=t.performance.tailRatio,this.initialAntialias=i.antialias??!0;const a=t.performance.geometry,s=t.performance.centerOfMass;this.modelId=`procedural-${t.manifest.id}`,this.renderer=new Kh({antialias:this.initialAntialias,powerPreference:"high-performance"}),this.renderer.xr.addEventListener("sessionend",()=>{var o;this.applySize(),(o=this.onResize)==null||o.call(this)}),this.applySize(),this.renderer.setClearColor(2700609),this.renderer.toneMapping=Zs,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.setAttribute("aria-label",p("m0700")),e.appendChild(this.renderer.domElement),window.__FTR_BRIDGE={sim:this,getFieldList:()=>an,setFieldById:async fid=>{try{if(!fid||this.activeFieldId===fid)return true;const f=an.find(x=>x&&x.field&&x.field.id===fid);if(!f)return false;const src=(this.__ftrFieldStore&&typeof this.__ftrFieldStore.source==="function")?this.__ftrFieldStore.source(f):undefined;await this.loadField(f,src);return true}catch(e){return false}},loadById:async(id,liveryId)=>{try{const list=qo(cy(window.location.search));const clean=(id||"").replace(/^procedural-/,"");const m=list.find(x=>x.manifest.id===clean||(x.manifest.model&&x.manifest.model.id===clean)||(x.model&&x.model.id===clean))||(this.__ftrActiveDef&&((this.__ftrActiveDef.manifest&&this.__ftrActiveDef.manifest.model&&this.__ftrActiveDef.manifest.model.id===clean)||(this.__ftrActiveDef.manifest&&this.__ftrActiveDef.manifest.id===clean))?this.__ftrActiveDef:list[0]);if(!m)return null;const s=(await eu(m)).scene;const geom=m.performance.geometry,b=m.performance.centerOfMass;s.position.set(-b.x,-b.y,-b.z);let profs=null,liv=null,mat=null;try{await Ow(s,m);profs=[os(s,"MainRotor",geom.mainRadius),os(s,"TailRotor",geom.tailRadius)];liv=new _u(s,m);if(liveryId)await liv.setLivery(liveryId);mat=new id(s,this.field.shadowDepthRange);mat.setQuality(this.detail,this.renderer.capabilities.getMaxAnisotropy())}catch(e){}const g=new Zt;g.add(s);const mainMat=new Ul(geom.mainRadius);mainMat.uniforms.uRadius.value=geom.mainRadius;if(profs&&profs[0])mainMat.setProfile(profs[0]);const mainDisc=new et(new sl(Math.min(.08,geom.mainRadius/4),geom.mainRadius,80),mainMat);mainDisc.rotation.x=-Math.PI/2;mainDisc.position.set(-b.x,geom.headHeight-b.y,-b.z);mainDisc.visible=false;g.add(mainDisc);const tailMat=new Ul(geom.tailRadius,!0);tailMat.uniforms.uRadius.value=geom.tailRadius;if(profs&&profs[1])tailMat.setProfile(profs[1]);const tailDisc=new et(new rl(geom.tailRadius,40),tailMat);tailDisc.position.set(-geom.tailArm-b.x,geom.tailHeight-b.y,geom.tailOffsetZ-b.z);tailDisc.visible=false;g.add(tailDisc);const blades=[];s.traverse(o=>{if(/^(MainBlade|TailBlade|Hauptrotorblatt|Heckrotorbla)/.test(o.name))blades.push(o)});g.userData.ftrRemote={modelScene:s,geom:geom,cg:b,mainRotor:s.getObjectByName("MainRotor"),tailRotor:s.getObjectByName("TailRotor"),mainDisc,tailDisc,blades,mat,tailRatio:m.performance.tailRatio||4.5,phase:0,tailPhase:0,updateBlur:(rpm,dt)=>{const spd=Number.isFinite(rpm)?rpm:180;const tailSpd=spd*(m.performance.tailRatio||4.5);const mInfo=_o(spd),tInfo=_o(tailSpd);if(mat){mat.mainBladeFade.value=mInfo.blade;mat.tailBladeFade.value=tInfo.blade}blades.forEach(w=>{w.visible=(/^(TailBlade|Heckrotorbla)/.test(w.name)?tInfo:mInfo).blade>0});const rQual=Wt[this.detail].rotor;mainDisc.material.update(spd,g.userData.ftrRemote.phase,rQual,this.field.lightingDirection,this.field.sun,this.field.ambientIntensity);tailDisc.material.update(tailSpd,g.userData.ftrRemote.tailPhase,rQual,this.field.lightingDirection,this.field.sun,this.field.ambientIntensity);mainDisc.visible=mInfo.blur>0;tailDisc.visible=tInfo.blur>0}};return g}catch(e){return null}},createDebris:()=>{try{const d=new g_;d.setCastShadow(!this.field.procedural);this.scene.add(d.group);return d}catch(e){return null}},createAudio:()=>{try{const la=window.__FTR_LOCAL_AUDIO;const prof=la?structuredClone(la.profile):y1();const sess=la?la.session:void 0;const aud=new D1(prof,"/ftr-ipad-9x4k2/FlighTR/audio/",sess);if(this.field)aud.heightAt=(x,z)=>this.field.heightAt(x,z);return aud}catch(e){return null}},playGroundCrash:(spd,steep)=>{try{const la=window.__FTR_LOCAL_AUDIO;if(la)la.playGroundCrash(spd,steep)}catch(e){}},playDebrisImpact:(mat,inten)=>{try{const la=window.__FTR_LOCAL_AUDIO;if(la)la.playDebrisImpact(mat,inten)}catch(e){}}};this.field=new rS(this.scene,this.renderer,this.detail),this.scars=new qw(64,2048,this.renderer.capabilities.getMaxAnisotropy()),this.scars.setField(Ft.field.groundY,!1),this.scene.add(this.scars.mesh),this.makeFallback(t),this.helicopter.add(this.model),this.scene.add(this.helicopter),this.crashDebris.setCastShadow(!this.field.procedural),this.scene.add(this.crashDebris.group),this.materials=new id(this.model,this.field.shadowDepthRange),this.materials.setQuality(this.detail,this.renderer.capabilities.getMaxAnisotropy()),this.field.setAircraft(this.model,this.helicopter);const r=new Ul(a.mainRadius);this.mainDisc=new et(new sl(.08,a.mainRadius,80),r),this.mainDisc.rotation.x=-Math.PI/2,this.mainDisc.position.set(-s.x,a.headHeight-s.y,-s.z),this.helicopter.add(this.mainDisc),this.tailDisc=new et(new rl(a.tailRadius,40),new Ul(a.tailRadius,!0)),this.tailDisc.position.set(-a.tailArm-s.x,a.tailHeight-s.y,a.tailOffsetZ-s.z),this.helicopter.add(this.tailDisc),this.helicopter.add(this.trainingRotor.group),this.configureTrainingAircraft(),this.scene.add(this.thrustArrow,this.velocityArrow),this.scene.add(this.trainingPrecision.group,this.trainingGround.group),this.trailGeometry.setAttribute("position",new Qt(this.trailPoints,3)),this.trailGeometry.setDrawRange(0,0),this.trail=new Dh(this.trailGeometry,new Lh({color:8435967,transparent:!0,opacity:.65})),this.trail.frustumCulled=!1,this.scene.add(this.trail),this.groundCamera.track({x:0,y:.3,z:0}),this.renderer.domElement.addEventListener("wheel",o=>{o.preventDefault(),!this.cameraLocked&&!this.renderer.xr.isPresenting&&this.groundCamera.zoom(Math.sign(o.deltaY)*2)},{passive:!1}),this.observer=new ResizeObserver(()=>{var o;this.applySize(),(o=this.onResize)==null||o.call(this)}),this.observer.observe(e),this.syncBloom()}get listener(){return this.renderer.xr.isPresenting?this.rig.viewer:this.camera}applySize(){var a,s;if(this.renderer.xr.getSession())return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1),t=Math.max(1,this.container.clientHeight||window.innerHeight||1),i=NS(this.resolutionScale,window.devicePixelRatio||1,this.renderer.capabilities.maxTextureSize,e,t,((a=this.field)==null?void 0:a.maxPixels)??Wt[this.detail].maxPixels);this.renderer.setPixelRatio(i),this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),(s=this.bloom)==null||s.setSize(this.renderer.domElement.width,this.renderer.domElement.height)}syncBloom(){var t;if(!((Wt[this.detail].bloom||this.field.procedural&&this.detail!=="low")&&this.renderer.extensions.has("EXT_color_buffer_float"))){(t=this.bloom)==null||t.dispose(),this.bloom=void 0;return}this.bloom??(this.bloom=new Hw),this.bloom.setStrength(this.field.procedural?.35:.8),this.bloom.setSize(this.renderer.domElement.width,this.renderer.domElement.height)}async setGraphics(e){var s,r;this.resolutionScale=e.resolutionScale??this.resolutionScale;const t=this.detail,i=e.detail??this.detail;if(this.detail=i,this.applySize(),(s=this.onResize)==null||s.call(this),i===t)return;this.syncBloom();const a=this.field.setQuality(i);(r=this.qualityAssets)==null||r.setQuality(i),this.materials.setQuality(i,this.renderer.capabilities.getMaxAnisotropy()),this.field.setAircraft(this.model,this.helicopter),await a,this.applySize()}get diagnostics(){var e,t;return{detail:this.detail,lod:((e=this.qualityAssets)==null?void 0:e.level)??0,qualityAssets:!!this.qualityAssets,environmentSize:this.field.environmentSize,bloom:((t=this.bloom)==null?void 0:t.size)??null,rotorProfiles:{main:this.mainDisc.material.profileInfo,tail:this.tailDisc.material.profileInfo},panorama:this.field.quality,shadowSize:this.field.sun.shadow.mapSize.x,selfShadow:Wt[this.detail].selfShadow,maxPixels:this.field.maxPixels,grassBlades:this.field.grassBlades}}setResolutionScale(e){var t;this.resolutionScale=e,this.applySize(),(t=this.onResize)==null||t.call(this)}drawingBufferSize(){return{width:this.renderer.domElement.width,height:this.renderer.domElement.height}}makeFallback(e){const t=e.performance.geometry,i=e.performance.centerOfMass;this.model.position.set(-i.x,-i.y,-i.z);const a=new ki({color:16119802,roughness:.35}),s=new ki({color:2437690,metalness:.4,roughness:.45}),r=new et(new rm(.1,.28,5,10),a);r.rotation.z=Math.PI/2,r.position.x=.08,this.model.add(r);const o=new et(new om(.022,.03,t.tailArm,8),s);o.rotation.z=Math.PI/2,o.position.x=-t.tailArm/2,this.model.add(o);const c=new Zt;c.name="MainRotor",c.position.y=t.headHeight;const l=new et(new wn(2*t.mainRadius,.005,.055),s);l.name="MainBlade",c.add(l),this.model.add(c);const d=new Zt;d.name="TailRotor",d.position.set(-t.tailArm,t.tailHeight,t.tailOffsetZ);const h=new et(new wn(.032,2*t.tailRadius,.004),a);h.name="TailBlade",d.add(h),this.model.add(d);for(const u of[-t.skidHalfWidth,t.skidHalfWidth]){const m=new et(new wn(2.5*t.skidHalfLength,.012,.015),s);m.name="Body_Skids",m.position.set(0,-t.skidHeight+.006,u),this.model.add(m)}this.findRotors()}findRotors(){this.mainRotor=this.model.getObjectByName("MainRotor"),this.tailRotor=this.model.getObjectByName("TailRotor"),this.blades=[],this.model.traverse(e=>{/^(MainBlade|TailBlade|Hauptrotorblatt|Heckrotorbla)/.test(e.name)&&this.blades.push(e)}),window.__krakenFX&&window.__krakenFX.setAircraft(this)}configureTrainingAircraft(){this.trainingPrecision.configureAircraft(this.model,this.helicopter),this.trainingRotor.configure(this.aircraftGeometry,this.aircraftCg)}get availableLiveries(){var e;return((e=this.liveries)==null?void 0:e.available)??[]}get activeLiveryId(){var e;return((e=this.liveries)==null?void 0:e.activeId)??null}async setLivery(e){const t=this.liveries;if(!t)throw new Error("Load an aircraft model before selecting a livery");const i=t.available.find(s=>s.id===t.activeId);if(!await t.setLivery(e)||this.liveries!==t)return!1;const a=t.available.find(s=>s.id===t.activeId);if((i==null?void 0:i.id)===(a==null?void 0:a.id))return!0;if(this.materials.refresh(this.renderer.capabilities.getMaxAnisotropy()),i!=null&&i.updatesRotors||a!=null&&a.updatesRotors){const s=()=>[os(this.model,"MainRotor",this.aircraftGeometry.mainRadius),os(this.model,"TailRotor",this.aircraftGeometry.tailRadius)],r=this.qualityAssets?this.qualityAssets.withOriginalGeometry(s):s();this.mainDisc.material.setProfile(r[0]),this.tailDisc.material.setProfile(r[1])}return this.field.setAircraft(this.model,this.helicopter),this.crashDebris.invalidate(),!0}async loadModel(e=dn,t,i){var h,u;const a=++this.loadRevision;let s,r=null,o,c,l;const d=m=>{const v=new Set,_=new Set;m.traverse(g=>{if(g instanceof et){g.geometry.dispose();for(const b of Array.isArray(g.material)?g.material:[g.material])v.add(b)}});for(const g of v){for(const b of Object.values(g))b instanceof da&&_.add(b);g.dispose()}for(const g of _)g.dispose()};try{const m=e.manifest;if(t?(s=t,i==null||i(1)):(s=(await eu(e,i)).scene,i==null||i(1)),a!==this.loadRevision)return d(s),!1;const v=s.getObjectByName("MainRotor"),_=s.getObjectByName("TailRotor");if(!v||!_)throw new Error(p("m0701"));const g=e.performance.geometry,b=e.performance.centerOfMass;s.updateMatrixWorld(!0);const E=v.getWorldPosition(Bi()),T=_.getWorldPosition(Bi());if(!1&&(E.distanceTo(Bi(0,g.headHeight,0))>.001||T.distanceTo(Bi(-g.tailArm,g.tailHeight,g.tailOffsetZ))>.001||Math.abs(v.userData.radius-g.mainRadius)>.001||!Number.isFinite(v.userData.radius)||Math.abs(_.userData.radius-g.tailRadius)>.001||!Number.isFinite(_.userData.radius)))throw new Error(p("m0702"));if(s.position.set(-b.x,-b.y,-b.z),r=await Ow(s,e),a!==this.loadRevision)return r==null||r.dispose(),d(s),!1;l=[os(s,"MainRotor",g.mainRadius),os(s,"TailRotor",g.tailRadius)],r==null||r.setQuality(this.detail),c=new _u(s,e),o=new id(s,this.field.shadowDepthRange),o.setQuality(this.detail,this.renderer.capabilities.getMaxAnisotropy());const x=this.model;return this.materials.dispose(),(h=this.liveries)==null||h.dispose(),(u=this.qualityAssets)==null||u.dispose(),this.materials=o,this.qualityAssets=r,this.liveries=c,this.aircraftRadius=g.mainRadius,this.aircraftGeometry=structuredClone(g),this.aircraftCg={...b},this.aircraftChord=e.performance.rotor.chord,this.tailRatio=e.performance.tailRatio,this.helicopter.remove(x),this.crashDebris.invalidate(),this.model=s,this.helicopter.add(s),this.findRotors(),this.mainDisc.material.uniforms.uRadius.value=g.mainRadius,this.tailDisc.material.uniforms.uRadius.value=g.tailRadius,this.mainDisc.material.setProfile(l[0]),this.tailDisc.material.setProfile(l[1]),l=void 0,this.mainDisc.position.set(-b.x,g.headHeight-b.y,-b.z),this.mainDisc.geometry.dispose(),this.mainDisc.geometry=new sl(Math.min(.08,g.mainRadius/4),g.mainRadius,80),this.tailDisc.position.set(-g.tailArm-b.x,g.tailHeight-b.y,g.tailOffsetZ-b.z),this.tailDisc.geometry.dispose(),this.tailDisc.geometry=new rl(g.tailRadius,40),this.field.setAircraft(this.model,this.helicopter),this.configureTrainingAircraft(),d(x),this.modelLabel=m.label,this.modelId=m.model.id,this.__ftrActiveDef=e,!0}catch(m){return l==null||l.forEach(v=>v.texture.dispose()),s&&s!==this.model&&(o==null||o.dispose(),c==null||c.dispose(),r==null||r.dispose(),d(s)),console.warn("Aircraft model could not load; keeping the current aircraft.",m),!1}}async loadField(e=Ft,t){var a;const i=await this.field.load(e,t);if(i!=="unavailable"&&i!=="superseded"){this.groundCamera.setPilot(e.field.pilot);const s=e.field.id!==this.activeFieldId;this.activeFieldId=e.field.id,this.camera.far=this.field.procedural?2600:800,this.camera.updateProjectionMatrix(),this.scars.setField(e.field.groundY,s),this.scars.mesh.visible=!this.field.procedural,this.crashDebris.setCastShadow(!this.field.procedural),this.field.setAircraft(this.model,this.helicopter),this.applySize(),this.syncBloom(),(a=this.onResize)==null||a.call(this)}return i}setAircraftVisible(e){const t=this.helicopter.visible,i=this.crashDebris.group.visible;return this.aircraftVisible=e,this.helicopter.visible=e&&!this.crashDebris.active,this.crashDebris.group.visible=e&&this.crashDebris.active,t!==this.helicopter.visible||i!==this.crashDebris.group.visible}triggerCrash(e){this.__ftrCrashed=!0;this.crashDebris.setCastShadow(!this.field.procedural);const t=Nl(this.tailRotor);this.crashDebris.trigger(e,this.model,this.aircraftGeometry,this.aircraftCg,e.rotorPhase,t*e.tailPhase,this.field,void 0,t*this.tailRatio),this.materials.mainBladeFade.value=1,this.materials.tailBladeFade.value=1,this.mainDisc.visible=!1,this.tailDisc.visible=!1,this.helicopter.visible=!1,this.crashDebris.group.visible=this.aircraftVisible,this.field.resetRotorWash()}clearCrash(){this.__ftrCrashed=!1,this.crashDebris.clear(),this.helicopter.visible=this.aircraftVisible,this.crashDebris.group.visible=!1}resetCamera(){this.groundCamera.reset(),this.groundCamera.track(this.helicopter.position)}resetTrail(){this.trailCount=0,this.trailTime=-1,this.trailGeometry.setDrawRange(0,0),this.field.resetRotorWash(),this.scars.flush(performance.now(),!0),this.scars.resetContactContinuity()}clearScars(){this.scars.clear(),this.field.clearGrassCuts()}observeGrassCut(e){return this.field.procedural?this.field.observeGrassCut(e,this.aircraftGeometry,this.aircraftCg,this.tailRatio):0}observeGroundScars(e,t,i=!1){this.field.procedural||this.scars.observe(e,this.aircraftGeometry,this.aircraftCg,this.aircraftChord,this.tailRatio,t,performance.now(),i)}render(e,t,i,a=1/60,s,r=!0,o=!0,c,l=!1){var T;const d=this.helicopter.position,h=c!==void 0&&!e.grounded&&!e.crashed,u=h?Math.min(Math.max(0,c),.008):0;h?(DS(e,u,this.projectedPose),d.set(this.projectedPose.position.x,this.projectedPose.position.y,this.projectedPose.position.z),this.helicopter.quaternion.set(this.projectedPose.attitude.x,this.projectedPose.attitude.y,this.projectedPose.attitude.z,this.projectedPose.attitude.w)):(d.set(t.position.x,t.position.y,t.position.z).lerp(this.renderPosition.set(e.position.x,e.position.y,e.position.z),i),this.helicopter.quaternion.set(t.attitude.x,t.attitude.y,t.attitude.z,t.attitude.w).slerp(this.renderAttitude.set(e.attitude.x,e.attitude.y,e.attitude.z,e.attitude.w),i));const m=Math.PI*2,v=h?u:c!==void 0&&!e.crashed?(i-1)*(1/250):0,_=v!==0?((e.rotorPhase+e.rotorSpeed*v)%m+m)%m:e.rotorPhase,g=v!==0?((e.tailPhase+e.rotorSpeed*this.tailRatio*v)%m+m)%m:e.tailPhase;if(this.mainRotor&&(this.mainRotor.rotation.y=-_),this.tailRotor&&(this.tailRotor.rotation.z=Nl(this.tailRotor)*g),this.crashDebris.active)this.__ftrCrashed=!0,this.crashDebris.step(a,this.field,l,this.onDebrisImpact),this.materials.mainBladeFade.value=1,this.materials.tailBladeFade.value=1,this.mainDisc.visible=!1,this.tailDisc.visible=!1,this.helicopter.visible=!1,this.crashDebris.group.visible=this.aircraftVisible;else{this.__ftrCrashed=!1,this.__ftrRotorSpeed=e.rotorSpeed;const x=_o(e.rotorSpeed),y=e.rotorSpeed*this.tailRatio,S=_o(y);this.materials.mainBladeFade.value=x.blade,this.materials.tailBladeFade.value=S.blade,this.blades.forEach(w=>{w.visible=(/^(TailBlade|Heckrotorbla)/.test(w.name)?S:x).blade>0});const A=Wt[this.detail].rotor;this.mainDisc.material.update(e.rotorSpeed,_,A,this.field.lightingDirection,this.field.sun,this.field.ambientIntensity),this.tailDisc.material.update(y,g,A,this.field.lightingDirection,this.field.sun,this.field.ambientIntensity),this.mainDisc.visible=x.blur>0,this.tailDisc.visible=S.blur>0}const b=(x,y,S)=>{const A=Bi(y.x,y.y,y.z);x.visible=this.vectors&&A.length()>.05,x.position.copy(d),x.setLength(Math.max(.1,Math.min(3,A.length()*S)),.15,.065),A.lengthSq()>0&&x.setDirection(A.normalize())};this.crashDebris.active?(this.thrustArrow.visible=!1,this.velocityArrow.visible=!1):(b(this.thrustArrow,e.thrustWorld,.035),b(this.velocityArrow,e.velocity,.3)),this.trailEnabled&&e.time-this.trailTime>.075&&(this.trailTime=e.time,this.trailCount>=600&&(this.trailPoints.copyWithin(0,3),this.trailCount=599),this.trailPoints.set([d.x,d.y,d.z],this.trailCount*3),this.trailCount++,this.trailGeometry.attributes.position.needsUpdate=!0,this.trailGeometry.setDrawRange(0,this.trailCount)),this.trail.visible=this.trailEnabled;const E=this.crashDebris.active?this.crashDebris.focusPosition:d;if(s){const x=s.attitude;this.camera.quaternion.set(x.x,x.y,x.z,x.w),this.camera.fov!==s.fov&&(this.camera.fov=s.fov,this.camera.updateProjectionMatrix())}else this.groundCamera.track(E,a);if(r){this.trainingGround.update(d,this.field,this.helicopter.visible),this.trainingPrecision.updateAircraft(d,this.field,this.helicopter.visible,this.helicopter.quaternion);const x=this.renderer.xr.isPresenting,y=this.crashDebris.active?{...e,rotorSpeed:0,thrustWorld:{x:0,y:0,z:0}}:e;this.field.update(E,this.listener,a,y,this.helicopter,this.mainDisc.position,this.aircraftRadius,this.crashDebris.active?this.crashDebris.group:void 0),this.scars.flush();const S=this.listener.position.distanceTo(E),A=x?2*this.aircraftRadius*this.rig.focalPixels/Math.max(.01,S):Gy(this.aircraftRadius,S,this.camera.fov,this.container.clientHeight);!this.crashDebris.active&&((T=this.qualityAssets)!=null&&T.update(A))&&Wt[this.detail].selfShadow&&this.field.setAircraft(this.model,this.helicopter);const w=this.renderer.info.autoReset;this.renderer.info.reset(),this.renderer.info.autoReset=!1;try{if(this.renderer.render(this.scene,x?this.rig.camera:this.camera),!x&&o&&this.bloom){const R=this.field.bloomExclusion,P=R==null?void 0:R.visible;R&&(R.visible=!1);try{this.bloom.render(this.renderer,this.scene,this.camera)}finally{R&&(R.visible=P)}}}finally{this.renderer.info.autoReset=w}}}}class v_{constructor(e,t,i,a=()=>({})){f(this,"enabled",!0);f(this,"stickMode","mode2");f(this,"held",new Set);f(this,"stickRoll",0);f(this,"stickPitch",0);f(this,"stickYaw",0);f(this,"resetTouches",[]);f(this,"input");f(this,"onChange");f(this,"readGamepad");this.input=e,this.onChange=t,this.readGamepad=a;const s=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","KeyA","KeyD","Space","KeyC","KeyR"];window.addEventListener("keydown",r=>{!this.enabled||document.querySelector("dialog[open]")||r.target instanceof HTMLInputElement||r.target instanceof HTMLSelectElement||r.metaKey||r.ctrlKey||r.altKey||!s.includes(r.code)||(r.preventDefault(),!(r.repeat&&!this.held.has(r.code))&&(this.held.add(r.code),r.repeat||i(r.code)))}),window.addEventListener("keyup",r=>this.held.delete(r.code)),window.addEventListener("blur",()=>this.clear()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()}),this.bindStick("left-stick",!0),this.bindStick("right-stick",!1)}get mode(){return this.stickMode}setStickMode(e){this.stickMode=e,this.paint()}clear(){this.held.clear(),this.stickRoll=0,this.stickPitch=0,this.stickYaw=0;for(const e of this.resetTouches)e();this.input.roll=0,this.input.pitch=0,this.input.yaw=0}resetForFlight(){this.clear(),this.input.collective=0}setCollective(e){this.input.collective=e,this.onChange()}bindStick(e,t){const i=document.getElementById(e);let a=null;this.resetTouches.push(()=>{a=null});const s=o=>{if(!this.enabled)return;const c=i.getBoundingClientRect(),l=z((o.clientX-c.left-c.width/2)/(c.width*.39),-1,1),d=z((c.top+c.height/2-o.clientY)/(c.height*.39),-1,1);this.stickMode==="mode2"?t?(this.setCollective(d),this.stickYaw=l):(this.stickRoll=l,this.stickPitch=d):t?(this.stickPitch=d,this.stickYaw=l):(this.stickRoll=l,this.setCollective(d))};i.addEventListener("pointerdown",o=>{!this.enabled||a!==null||(a=o.pointerId,i.setPointerCapture(a),s(o))}),i.addEventListener("pointermove",o=>{o.pointerId===a&&s(o)});const r=o=>{o.pointerId===a&&(a=null,this.stickMode==="mode2"?t?this.stickYaw=0:(this.stickRoll=0,this.stickPitch=0):t?(this.stickYaw=0,this.stickPitch=0):this.stickRoll=0)};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",r)}update(e){const t=this.input,i=s=>this.held.has(s)?1:0;(i("KeyW")||i("KeyS"))&&(t.collective=z(t.collective+(i("KeyW")-i("KeyS"))*e*.8,-1,1)),t.roll=z(this.stickRoll+i("ArrowRight")-i("ArrowLeft"),-1,1),t.pitch=z(this.stickPitch+i("ArrowUp")-i("ArrowDown"),-1,1),t.yaw=z(this.stickYaw+i("KeyD")-i("KeyA"),-1,1);const a=this.readGamepad();a.roll!==void 0&&(t.roll=a.roll),a.pitch!==void 0&&(t.pitch=a.pitch),a.yaw!==void 0&&(t.yaw=a.yaw),a.collective!==void 0&&(t.collective=a.collective),a.motor!==void 0&&(t.motor=a.motor)}paint(e=this.input){const t=document.querySelector("#left-stick .stick-dot"),i=document.querySelector("#right-stick .stick-dot"),a=this.stickMode==="mode2"?e.collective:e.pitch,s=this.stickMode==="mode2"?e.pitch:e.collective;t.style.left=`${50+e.yaw*39}%`,t.style.top=`${50-a*39}%`,i.style.left=`${50+e.roll*39}%`,i.style.top=`${50-s*39}%`}}function ms(n){const e=Math.min(1,Math.abs(n));return e<=.06?0:Math.sign(n)*(e-.06)/.94}class x_{constructor(){f(this,"sticks",{});f(this,"ready",!1);f(this,"primary",!1);f(this,"reset",!1);f(this,"center",!1);f(this,"exit",!1);f(this,"previous",0);f(this,"present",0);f(this,"exitSince")}clear(){this.present=this.previous=0,this.exitSince=void 0,this.ready=this.primary=this.reset=this.center=this.exit=!1,this.sticks.roll=this.sticks.pitch=this.sticks.collective=this.sticks.yaw=0}read(e,t,i){var m,v,_,g;let a,s;for(const b of e){const E=b.gamepad;b.hand||!E||E.mapping!=="xr-standard"||(b.handedness==="left"&&(a=E),b.handedness==="right"&&(s=E))}const r=((m=s==null?void 0:s.buttons[4])!=null&&m.pressed?1:0)|((v=s==null?void 0:s.buttons[5])!=null&&v.pressed?2:0)|((_=a==null?void 0:a.buttons[4])!=null&&_.pressed?4:0)|((g=a==null?void 0:a.buttons[5])!=null&&g.pressed?8:0),o=r&~this.previous&this.present;this.present=(s?3:0)|(a?12:0),this.previous=r,this.primary=!!(o&1),this.center=!!(o&4),this.reset=!!(o&8),o&2&&(this.exitSince=i),this.exit=this.exitSince!==void 0&&!!(r&2)&&i-this.exitSince>=1e3,(!(r&2)||this.exit)&&(this.exitSince=void 0),this.ready=!1;const c=this.sticks;if(c.roll=c.pitch=c.collective=c.yaw=0,!a||!s)return;const l=a.axes[2],d=a.axes[3],h=s.axes[2],u=s.axes[3];!Number.isFinite(l)||!Number.isFinite(d)||!Number.isFinite(h)||!Number.isFinite(u)||(this.ready=!0,c.yaw=ms(l),c.roll=ms(h),c.collective=ms(t==="mode2"?-d:-u),c.pitch=ms(t==="mode2"?-u:-d))}}class y_{constructor(e){f(this,"canvas",document.createElement("canvas"));f(this,"map",new Bh(this.canvas));f(this,"panel",new et(new ga(1.2,.216),new Di({map:this.map,transparent:!0,depthWrite:!1,toneMapped:!1})));f(this,"forward",new Z);f(this,"anchor",!0);f(this,"until",0);f(this,"previous","");this.canvas.width=1200,this.canvas.height=216,this.map.colorSpace=_i,this.panel.visible=!1,e.add(this.panel)}reveal(){this.anchor=!0}update(e,t,i,a,s,r,o){const c=performance.now(),l=a?p("vr.replay"):r?p("vr.waiting"):i?p("vr.radio"):t==="mode2"?p("vr.mode2"):p("vr.mode1"),d=a?p("vr.replayKeys"):o?p("vr.radioKeys"):p("vr.keys"),h=a||r?"":s?p("vr.on"):p("vr.off"),u=l+h+d;if(this.anchor){const m=e.getWorldDirection(this.forward);if(m.y=0,m.lengthSq()<.001)return;this.panel.position.copy(e.position).addScaledVector(m.normalize(),1.8),this.panel.position.y-=.9,this.panel.lookAt(e.position),this.anchor=!1,this.until=c+9e3}if(u!==this.previous){this.until=Math.max(this.until,c+2800),this.previous=u;const m=this.canvas.getContext("2d");m.clearRect(0,0,1200,216),m.fillStyle="rgba(8, 14, 21, .86)",m.fillRect(0,0,1200,216),m.fillStyle="#a7d5ff",m.fillRect(0,0,7,216),m.textAlign="center",m.font="600 44px system-ui",m.fillStyle="#fff",m.fillText(h?l+"   ·   "+h:l,600,83,1120),m.font="38px system-ui",m.fillStyle="#c6dcf2",m.fillText(d,600,157,1120),this.map.needsUpdate=!0}this.panel.visible=r||c<this.until}dispose(){this.panel.removeFromParent(),this.panel.geometry.dispose(),this.panel.material.dispose(),this.map.dispose()}}const Lu="roto.vr.v1",Du=[60,90,120],ku={off:0,low:1/3,medium:2/3};function Iu(){return{resolutionScale:100,antialias:!0,foveation:"low",frameRate:90}}function S_(n){const e=Iu();try{const t=JSON.parse((n==null?void 0:n.getItem(Lu))??"null");if(!t)return e;Number.isFinite(t.resolutionScale)&&(e.resolutionScale=Math.min(150,Math.max(100,Math.round(t.resolutionScale/5)*5))),typeof t.antialias=="boolean"&&(e.antialias=t.antialias),typeof t.foveation=="string"&&Object.hasOwn(ku,t.foveation)&&(e.foveation=t.foveation),Du.includes(t.frameRate)&&(e.frameRate=t.frameRate)}catch{}return e}function w_(n,e){try{n==null||n.setItem(Lu,JSON.stringify(e))}catch{}}function __(n,e){n.setFramebufferScaleFactor(e.resolutionScale/100),n.setFoveation(ku[e.foveation]),Object.assign(n,{sessionAntialias:e.antialias})}async function M_(n,e){if(n.frameRate===e)return;const t=n.supportedFrameRates;if(!(!n.updateTargetFrameRate||t!=null&&t.length&&!t.includes(e)))try{await n.updateTargetFrameRate(e)}catch{}}class E_{constructor(e,t,i){f(this,"touch",new x_);f(this,"world");f(this,"button");f(this,"hooks");f(this,"probing",0);f(this,"pending",!1);f(this,"ending",!1);f(this,"guide");f(this,"session");f(this,"space");f(this,"floorY");f(this,"tracking",!1);f(this,"lastHz");f(this,"width",0);f(this,"height",0);f(this,"probe",async()=>{if(this.active||this.transitioning)return;const e=++this.probing;let t=!1;try{t=await navigator.xr.isSessionSupported("immersive-vr")}catch{}e!==this.probing||this.active||this.transitioning||(this.button.hidden&&t&&this.hooks.wake(),this.button.hidden=!t,this.hooks.onSupport(t))});f(this,"center",()=>{var e;this.world.rig.recenter(),(e=this.guide)==null||e.reveal()});f(this,"visibility",()=>{this.touch.clear(),this.hooks.resetTiming(!0)});f(this,"ended",()=>{var t,i,a;const e=this.world.renderer.xr;e.enabled=!1,e.cameraAutoUpdate=!0,this.ending=this.tracking=!1,(t=this.guide)==null||t.dispose(),this.guide=void 0,(i=this.session)==null||i.removeEventListener("visibilitychange",this.visibility),this.session=void 0,(a=this.space)==null||a.removeEventListener("reset",this.center),this.space=void 0,this.floorY=void 0,this.visibility(),this.syncButton(),this.hooks.wake(),this.probe()});var s;if(this.world=e,this.button=t,this.hooks=i,!window.isSecureContext||!((s=navigator.xr)!=null&&s.isSessionSupported))return;const a=e.renderer.xr;a.setReferenceSpaceType("local"),a.addEventListener("sessionend",this.ended),t.onclick=()=>{this.active?this.exit():this.enter()},navigator.xr.addEventListener("devicechange",this.probe),window.addEventListener("pageshow",this.probe),window.addEventListener("focus",this.probe),document.addEventListener("visibilitychange",()=>{document.hidden||this.probe()}),window.addEventListener("keydown",r=>{r.key!=="Escape"||!this.active&&!this.pending||(r.preventDefault(),this.active&&this.exit())},!0),this.probe()}get active(){return this.world.renderer.xr.isPresenting}get transitioning(){return this.pending||this.ending}get background(){var e;return this.active?((e=this.world.renderer.xr.getSession())==null?void 0:e.visibilityState)!=="visible":document.hidden}syncButton(){this.button.disabled=this.transitioning,this.button.querySelector("span").textContent=this.active?p("vr.exit"):p("vr.enter")}async enter(){if(this.transitioning||!this.hooks.beforeEnter())return;this.pending=!0,++this.probing,this.syncButton();const e=this.world.renderer.xr;let t;try{if(t=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}),__(e,this.hooks.settings),e.enabled=!0,e.cameraAutoUpdate=!1,await e.setSession(t),e.getSession()!==t)return;M_(t,this.hooks.settings.frameRate);const i=await t.requestReferenceSpace("local-floor").catch(()=>{});if(e.getSession()!==t)return;if(i){e.setReferenceSpace(i);const{field:a}=this.world;this.floorY=a.heightAt(a.pilot.x,a.pilot.z)}this.session=t,this.space=e.getReferenceSpace(),this.space.addEventListener("reset",this.center),t.addEventListener("visibilitychange",this.visibility),this.guide=new y_(this.world.scene),this.center(),this.visibility()}catch(i){t&&await t.end().catch(()=>{}),console.warn("Could not enter immersive VR",i),this.hooks.notify(i instanceof DOMException&&i.name==="NotAllowedError"?p("vr.denied"):p("vr.unavailable"))}finally{this.pending=!1,this.syncButton(),this.active||(e.enabled=!1,e.cameraAutoUpdate=!0,this.hooks.resetTiming(!1),this.probe())}}async exit(){if(!(this.transitioning||!this.active)){this.ending=!0,this.syncButton();try{await this.world.renderer.xr.getSession().end()}catch(e){this.ending=!1,this.syncButton(),console.warn("Could not end VR session",e)}}}prepare(e,t,i){if(!this.active)return!this.pending;if(!e||!this.space||this.transitioning)return!1;const a=e.getViewerPose(this.space),s=!!(a!=null&&a.views.length),r=!this.tracking;if(this.tracking!==s&&(this.tracking=s,this.visibility()),!s)return!1;if(this.background||this.touch.read(e.session.inputSources,i,t),this.touch.exit)return this.exit(),!1;this.touch.center&&this.center();const{rig:o,renderer:c,field:l,camera:d}=this.world;o.update(c.xr,a.transform,l.pilot,d.far,this.floorY);const h=c.xr.getCamera().cameras[0].viewport;return(r||this.lastHz!==e.session.frameRate||this.width!==h.z||this.height!==h.w)&&(this.lastHz=e.session.frameRate,this.width=h.z,this.height=h.w,this.hooks.onViewport(this.width,this.height,this.lastHz)),!0}showGuide(e,t,i,a,s,r){var o;(o=this.guide)==null||o.update(this.world.rig.viewer,e,t,i,a,s,r)}}function T_(n,e,t){n.innerHTML=`
    <div class="sim-settings-caption">
      <span>${p("vr.apply")}</span>
      <button type="button" class="text-button sim-reset-btn" data-action="reset-vr">${p("m0026")}</button>
    </div>
    <div class="sim-settings-list">
      <div class="sim-setting-card is-slider">
        <label class="sim-setting-info" for="vr-resolution">
          <span class="sim-setting-title"><strong>${p("vr.resolution")}</strong><small>RESOLUTION</small></span>
          <span class="sim-setting-desc">${p("vr.resolutionHint")}</span>
        </label>
        <div class="sim-slider-wrap">
          <div class="sim-range-box"><input type="range" min="100" max="150" step="5" id="vr-resolution"></div>
          <output for="vr-resolution"></output>
        </div>
      </div>
      <div class="sim-setting-card">
        <label class="sim-setting-info" for="vr-antialias">
          <span class="sim-setting-title"><strong>${p("m0327")}</strong><small>MSAA</small></span>
          <span class="sim-setting-desc">${p("vr.aaHint")}</span>
        </label>
        <input type="checkbox" id="vr-antialias">
      </div>
      <div class="sim-setting-card">
        <label class="sim-setting-info" for="vr-foveation">
          <span class="sim-setting-title"><strong>${p("vr.foveation")}</strong><small>FFR</small></span>
          <span class="sim-setting-desc">${p("vr.foveationHint")}</span>
        </label>
        <select class="sim-select" id="vr-foveation">
          <option value="off">${p("vr.disabled")}</option>
          <option value="low">${p("m0314")}</option>
          <option value="medium">${p("m0315")}</option>
        </select>
      </div>
      <div class="sim-setting-card">
        <label class="sim-setting-info" for="vr-rate">
          <span class="sim-setting-title"><strong>${p("vr.rate")}</strong><small>FPS</small></span>
          <span class="sim-setting-desc">${p("vr.rateHint")}</span>
        </label>
        <select class="sim-select" id="vr-rate">
          ${Du.map(h=>`<option value="${h}">${h} FPS</option>`).join("")}
        </select>
      </div>
    </div>
    <small class="sim-setting-desc" data-vr-result hidden></small>`;const i=n.querySelector("#vr-resolution"),a=n.querySelector("output"),s=n.querySelector("#vr-antialias"),r=n.querySelector("#vr-foveation"),o=n.querySelector("#vr-rate"),c=n.querySelector("[data-vr-result]");function l(){i.value=String(e.resolutionScale),a.value=i.value+"%",a.classList.toggle("is-accent",e.resolutionScale!==100),ua(i),s.checked=e.antialias,r.value=e.foveation,o.value=String(e.frameRate)}function d(){w_(t,e),l()}return i.oninput=()=>{e.resolutionScale=i.valueAsNumber,d()},s.onchange=()=>{e.antialias=s.checked,d()},r.onchange=()=>{e.foveation=r.value,d()},o.onchange=()=>{e.frameRate=Number(o.value),d()},n.querySelector('[data-action="reset-vr"]').onclick=()=>{Object.assign(e,Iu()),d()},l(),(h,u,m)=>{c.textContent=p("vr.last",{width:h,height:u})+(m?`  ·  ${m} Hz`:""),c.hidden=!1}}const Fu="roto.aircraft.liveries.v1";function Qo(n){try{const e=JSON.parse((n==null?void 0:n.getItem(Fu))??"null");if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[i,a]of Object.entries(e))typeof a=="string"&&Jo(i,a)&&(t[i]=a);return t}catch{return{}}}function Gs(n,e){const t=is(e);if(!t)return null;const i=Qo(n)[e];return i&&Jo(e,i)?i:t.defaultLiveryId}function gd(n,e,t){const i=is(e);if(!i)return!1;const a=t&&Jo(e,t)?t:i.defaultLiveryId;try{const s=Qo(n);return s[e]=a,n==null||n.setItem(Fu,JSON.stringify(s)),!!n}catch{return!1}}const A_=[{id:"goosky",name:"GOOSKY",logo:"ui/brands/goosky.svg"},{id:"tron",name:"TRON",logo:"ui/brands/tron.svg"},{id:"align",name:"ALIGN",logo:"ui/brands/align.svg"},{id:"iflight",name:"IFLIGHT",logo:"ui/brands/iflight.svg"},{id:"omphobby",name:"OMPHOBBY",logo:"ui/brands/omphobby.svg"},{id:"gaui",name:"GAUI",logo:"ui/brands/gaui.svg"},{id:"sab",name:"",logo:"ui/brands/goblin.svg"},{id:"xlpower",name:"XLPower",logo:"ui/brands/xlpower.svg",opticalScale:1.08},{id:"oxy",name:"OXY HELI",logo:"ui/brands/oxyheli.svg"}];function gi(n){const e=n.manifest.manufacturer;return A_.find(t=>t.id===e)??{id:e??"other",name:e??p("m0439")}}function R_(n,e,t=1){const r=n>0&&e>0?n/e:4;let o=Math.sqrt(2800*r)*t,c=o/r;return o>168&&(o=168,c=o/r),c>36&&(c=36,o=c*r),{width:Math.round(o*10)/10,height:Math.round(c*10)/10}}const C_={"x7formula":"X7 Formula","r5":"R5","x3":"X3","goblin-raw700":"RAW 700","kraken-nitro":"Kraken Nitro","ilgoblin700":"ilGoblin Raw 700","omphobby-m7":"M7","omphobby-m4":"M4","goosky-rs7-ultra":"RS7 Ultra",pulsar380:"Pulsar 380","xlpower-specter-v2":"Specter V2"},P_={"goblin-raw700":"SAB Goblin RAW 700","ilgoblin700":"ilGoblin Raw 700","omphobby-m7":"OMPHOBBY M7","omphobby-m4":"OMPHOBBY M4","goosky-rs7-ultra":"GOOSKY RS7 Ultra",pulsar380:"CF Production Pulsar 380","xlpower-specter-v2":"XLPower Specter V2"},Nu={"goblin-raw700":["#effd03","#ffffff"],"omphobby-m7":["#1e88e5","#d9a441"],"omphobby-m4":["#e52513","#e5b591"],"goosky-rs7-ultra":["#f23827","#ffffff"],pulsar380:["#8f969e","#ffffff"],"sab-ilgoblin":["#d4f500","#f4f6f9"],"omphobby-m7r":["#f50082","#f2f4f7"],"xlpower-stratos700":["#e80c0c","#f4f5f6"],"xlpower-specter-v2":["#c026d3","#ffffff"],iflight700:["#96b414","#383838"]},bd={R01:["#effd03","#ffffff"],R02:["#e52421","#ffffff"],R07:["#ff6a13","#2d3138"],R09:["#22e564","#ffffff"],R10:["#ff3ea5","#ffffff"],M01:["#1e88e5","#d9a441"],M02:["#ff6d1f","#eceef2"],M03:["#d4f01c","#2d3138"],M04:["#ff4593","#eceef2"],M44:Nu["omphobby-m4"],G01:["#f21a13","#e6be37"],G02:["#ff00d6","#e6be37"],G03:["#a12aff","#e6be37"],G04:["#153d0d","#dcd16a"],S04:["#c026d3","#ffffff"],S05:["#f5c518","#222730"],ST01:["#e80c0c","#f4f5f6"],ST02:["#d40884","#f4f5f6"],ST03:["#0a9cf5","#f4f5f6"],M7R1:["#f50082","#f2f4f7"],M7R2:["#ff5200","#0062f5"],M7R3:["#ffe400","#0062f5"],M7R4:["#1ae624","#f2f4f7"]};function Hs(n){return n.directory+(n.manifest.hudSide??"portrait.jpg")}function zs(n){const e=C_[n.manifest.id];if(e)return e;const t=gi(n).name,i=n.manifest.label;return i.toLowerCase().startsWith(t.toLowerCase()+" ")?i.slice(t.length+1):i}function La(n){const e=P_[n.manifest.id];if(e)return e;const t=gi(n).name,i=n.manifest.label;return i.toLowerCase().startsWith(t.toLowerCase())?i:`${t} ${i}`}function Uu(n,e){return e&&bd[e]?bd[e]:Nu[n]??["#effd03","#ffffff"]}function vd(n,e){return Uu(n.manifest.id,e)}const xd=Math.PI,yd=0,Sd=2.48,L_=.26,Si=1,D_=-.45,k_=.96,I_=.5,F_=1.45,N_=1.86,U_=.42,O_=.36,B_=.96,G_=11,H_=.31,z_=640,V_=620;function gs(n){const e=new Set,t=new Set;n.traverse(i=>{if(i instanceof et){i.geometry.dispose();for(const a of Array.isArray(i.material)?i.material:[i.material])e.add(a)}});for(const i of e){for(const a of Object.values(i))a instanceof da&&t.add(a);i.dispose()}for(const i of t)i.dispose()}function wd(n,e){return Math.atan2(Math.sin(e-n),Math.cos(e-n))}function _d(n,e=9){return n>=1?1:(1-Math.pow(2,-e*n))/(1-Math.pow(2,-e))}class q_{constructor(e,t){f(this,"host");f(this,"renderer",null);f(this,"environment",null);f(this,"scene",new ha);f(this,"camera",new ln(G_,16/9,.5,220));f(this,"stageRoot",new Zt);f(this,"observer",null);f(this,"webglFailed",!1);f(this,"activeAircraftId",null);f(this,"activeModel",null);f(this,"modelSize",new Z(1.5,.42,.36));f(this,"modelRadius",.8);f(this,"liveryController",null);f(this,"loadRevision",0);f(this,"viewWidth",1);f(this,"viewHeight",1);f(this,"mode","portrait");f(this,"slotRect",{x:0,y:0,width:400,height:120});f(this,"baseDistance",8);f(this,"currentCx",0);f(this,"currentCy",0);f(this,"currentInvDist",1/8);f(this,"yaw",xd);f(this,"pitch",yd);f(this,"zoom",Si);f(this,"targetZoom",Si);f(this,"morphStartTime",0);f(this,"morphFrom",null);f(this,"morphTo",null);f(this,"entryStartTime",0);f(this,"entryFromYaw",Sd);f(this,"returning",!1);f(this,"dragging",!1);f(this,"dragPointerId",null);f(this,"lastX",0);f(this,"lastY",0);f(this,"rafId",0);f(this,"lastFrameTime",0);f(this,"hasInteracted",!1);f(this,"onInteractCallback");f(this,"interactionSurface",null);this.host=e,this.onInteractCallback=t,this.scene.add(this.stageRoot);const i=new Nh(15791615,2502200,.32),a=new Va(16777215,1.12);a.position.set(3,4.2,-3.6);const s=new Va(14216447,.68);s.position.set(-3.2,2.6,3.4);const r=new Va(11453660,.28);r.position.set(-1.2,-2,-2.4),this.scene.add(i,a,s,r)}get supported(){return!this.webglFailed}get loadedAircraftId(){return this.activeAircraftId}get activeLiveryId(){var e;return((e=this.liveryController)==null?void 0:e.activeId)??null}get currentMode(){return this.mode}bindInteractionSurface(e){if(this.interactionSurface===e)return;this.interactionSurface=e,e.addEventListener("pointerdown",i=>{var a;i.button!==0||!this.activeModel||this.mode!=="showcase"||(this.dragging=!0,this.returning=!1,this.entryStartTime=0,this.morphStartTime>0&&this.morphTo&&(this.currentCx=this.morphTo.cx,this.currentCy=this.morphTo.cy,this.currentInvDist=this.morphTo.invDist,this.morphStartTime=0,this.morphFrom=null,this.morphTo=null),this.dragPointerId=i.pointerId,this.lastX=i.clientX,this.lastY=i.clientY,e.setPointerCapture(i.pointerId),e.classList.add("is-dragging"),this.hasInteracted||(this.hasInteracted=!0,(a=this.onInteractCallback)==null||a.call(this)),this.startLoop())}),e.addEventListener("pointermove",i=>{if(!this.dragging||i.pointerId!==this.dragPointerId)return;const a=i.clientX-this.lastX,s=i.clientY-this.lastY;this.lastX=i.clientX,this.lastY=i.clientY,this.yaw-=a*.0072,this.pitch=Xi.clamp(this.pitch+s*.0056,D_,k_),this.renderOnce()});const t=i=>{!this.dragging||i.pointerId!==this.dragPointerId||(this.dragging=!1,this.dragPointerId=null,e.classList.remove("is-dragging"),this.mode==="showcase"&&(this.returning=!0,this.startLoop()))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("wheel",i=>{var a;!this.activeModel||this.mode!=="showcase"||(i.preventDefault(),this.targetZoom=Xi.clamp(this.targetZoom*(1+Math.sign(i.deltaY)*.08),I_,F_),this.hasInteracted||(this.hasInteracted=!0,(a=this.onInteractCallback)==null||a.call(this)),this.startLoop())},{passive:!1}),e.addEventListener("dblclick",()=>{!this.activeModel||this.mode!=="showcase"||(this.targetZoom=Si,this.returning=!0,this.startLoop())})}ensureRenderer(){if(this.webglFailed)return!1;if(this.renderer)return!0;try{const e=new Kh({alpha:!0,antialias:!0,powerPreference:"default"});e.outputColorSpace=_i,e.toneMapping=Zs,e.toneMappingExposure=.78,e.setClearColor(0,0),e.domElement.className="hud-aircraft-canvas",e.domElement.setAttribute("aria-hidden","true"),this.host.append(e.domElement);const t=new Ns(e),i=new ty;return this.environment=t.fromScene(i,.04),this.scene.environment=this.environment.texture,this.scene.environmentIntensity=.3,i.dispose(),t.dispose(),this.renderer=e,this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(this.host),this.resize(),!0}catch{return this.webglFailed=!0,!1}}syncRendererSize(){if(!this.renderer)return;const e=Math.max(1,this.host.clientWidth||window.innerWidth),t=Math.max(1,this.host.clientHeight||window.innerHeight),i=Math.min(window.devicePixelRatio||1,1.5);(e!==this.viewWidth||t!==this.viewHeight||this.renderer.getPixelRatio()!==i)&&(this.viewWidth=e,this.viewHeight=t,this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}resize(){this.renderer&&(this.syncRendererSize(),this.activeModel&&(this.syncRestingTarget(),this.renderOnce()))}targetYawFor(e){return e==="portrait"?xd:Sd}targetPitchFor(e){return e==="portrait"?yd:L_}computeDistanceFor(e,t){const i=Math.max(1,this.viewHeight),a=Math.max(16,e.width),s=Math.max(16,e.height),r=Math.tan(Xi.degToRad(this.camera.fov)*.5),o=Math.max(N_,this.modelSize.x),c=Math.max(U_,this.modelSize.y),l=Math.max(O_,this.modelSize.z),d=Math.max(B_,this.modelRadius),h=t==="portrait"?Math.max(.25,o*.5):Math.max(o*.5,l*.5,d*.78),u=t==="portrait"?Math.max(.12,c*.52):Math.max(c*.55,d*.48),m=t==="portrait"?1.1:1.38,v=u/(r*(s/i)),_=h/(r*(a/i));return Math.max(1.2,Math.max(v,_)*m)}placementFor(e,t){const i=this.computeDistanceFor(e,t);return{cx:e.x+e.width*.5,cy:e.y+e.height*.5,invDist:1/i,yaw:this.targetYawFor(t),pitch:this.targetPitchFor(t)}}syncRestingTarget(){this.baseDistance=this.computeDistanceFor(this.slotRect,this.mode);const e=this.placementFor(this.slotRect,this.mode);if(this.morphStartTime>0&&this.morphTo){this.morphTo=e;return}this.currentCx=e.cx,this.currentCy=e.cy,this.currentInvDist=e.invDist}setPlacement(e,t,i){var l,d;if(t.width<4||t.height<4)return;const a=1/Math.max(1e-5,this.currentInvDist)*this.zoom,s={cx:this.currentCx,cy:this.currentCy,invDist:1/Math.max(.5,a),yaw:this.yaw,pitch:this.pitch},r=this.mode!==e;if(this.mode=e,this.slotRect={...t},e==="portrait"&&(this.dragging=!1,this.dragPointerId=null,(l=this.interactionSurface)==null||l.classList.remove("is-dragging"),this.returning=!1,this.entryStartTime=0,this.targetZoom=Si),!this.renderer){const h=this.placementFor(t,e);this.baseDistance=1/h.invDist,this.currentCx=h.cx,this.currentCy=h.cy,this.currentInvDist=h.invDist,this.yaw=h.yaw,this.pitch=h.pitch,this.zoom=Si,this.targetZoom=Si;return}this.syncRendererSize();const o=this.placementFor(t,e);this.baseDistance=1/o.invDist;const c=typeof window<"u"&&((d=window.matchMedia)==null?void 0:d.call(window,"(prefers-reduced-motion: reduce)").matches);if(!i||!this.activeModel||c){this.morphStartTime=0,this.morphFrom=null,this.morphTo=null,this.entryStartTime=0,this.returning=!1,this.currentCx=o.cx,this.currentCy=o.cy,this.currentInvDist=o.invDist,this.yaw=o.yaw,this.pitch=o.pitch,this.zoom=Si,this.targetZoom=Si,this.renderOnce();return}this.morphFrom=s,this.morphTo=o,this.zoom=Si,this.targetZoom=Si,this.entryStartTime=0,this.returning=!1,this.morphStartTime=performance.now(),r&&this.renderOnce(),this.startLoop()}syncSlotRect(e){e.width<4||e.height<4||(this.slotRect={...e},!(!this.renderer||!this.activeModel)&&(this.syncRendererSize(),this.syncRestingTarget(),this.renderOnce()))}clearModel(){var e;this.liveryController&&(this.liveryController.dispose(),this.liveryController=null),this.activeModel&&(this.stageRoot.remove(this.activeModel),gs(this.activeModel),this.activeModel=null),this.activeAircraftId=null,this.entryStartTime=0,this.morphStartTime=0,this.morphFrom=null,this.morphTo=null,this.returning=!1,this.dragging=!1,this.dragPointerId=null,(e=this.interactionSurface)==null||e.classList.remove("is-dragging"),this.renderer&&this.renderer.clear()}async show(e,t,i={}){var s,r,o,c,l,d,h;if(!this.ensureRenderer())return!1;if(this.resize(),this.activeAircraftId===e.manifest.id&&this.activeModel&&this.liveryController)return(s=i.onModelReady)==null||s.call(i),this.applyLivery(t,i);const a=++this.loadRevision;this.stopLoop(),this.clearModel();try{const u=await eu(e,i.onProgress);if(a!==this.loadRevision)return gs(u.scene),!1;const m=u.scene;m.rotation.z=ay(ny(m)),m.updateMatrixWorld(!0);const v=new Qs().setFromObject(m),_=v.getCenter(new Z),g=v.getSize(new Z);m.position.sub(_);const b=new _u(m,e);if(t&&t!==b.activeId){(r=i.onLiveryStart)==null||r.call(i);try{if(!await b.setLivery(t)||a!==this.loadRevision)return b.dispose(),gs(m),!1}catch(S){(o=i.onError)==null||o.call(i,"livery",S)}finally{(c=i.onLiveryDone)==null||c.call(i)}}if(a!==this.loadRevision)return b.dispose(),gs(m),!1;this.activeModel=m,this.activeAircraftId=e.manifest.id,this.liveryController=b,this.modelSize.copy(g),this.modelRadius=Math.max(.35,Math.hypot(g.x,g.y,g.z)*.5),this.stageRoot.add(m);const E=this.placementFor(this.slotRect,this.mode);this.baseDistance=1/E.invDist,this.currentCx=E.cx,this.currentCy=E.cy,this.currentInvDist=E.invDist,this.pitch=E.pitch,this.zoom=Si,this.targetZoom=Si,this.returning=!1,this.morphStartTime=0,this.morphFrom=null,this.morphTo=null;const T=this.mode==="showcase"?i.entryDirection??0:0,x=typeof window<"u"&&((l=window.matchMedia)==null?void 0:l.call(window,"(prefers-reduced-motion: reduce)").matches),y=T!==0&&!x;return this.entryFromYaw=y?E.yaw-T*H_:E.yaw,this.entryStartTime=y?performance.now():0,this.yaw=this.entryFromYaw,this.renderOnce(),(d=i.onModelReady)==null||d.call(i),y&&this.startLoop(),!0}catch(u){return a!==this.loadRevision||(h=i.onError)==null||h.call(i,"model",u),!1}}async applyLivery(e,t={}){var s,r,o;const i=this.liveryController;if(!i)return!1;const a=this.loadRevision;(s=t.onLiveryStart)==null||s.call(t);try{return!await i.setLivery(e)||a!==this.loadRevision?!1:(this.renderOnce(),!0)}catch(c){return a===this.loadRevision&&((r=t.onError)==null||r.call(t,"livery",c)),!1}finally{a===this.loadRevision&&((o=t.onLiveryDone)==null||o.call(t))}}deactivate(){this.loadRevision++,this.stopLoop(),this.clearModel()}dispose(){var e,t;this.deactivate(),(e=this.observer)==null||e.disconnect(),this.observer=null,(t=this.environment)==null||t.dispose(),this.environment=null,this.renderer&&(this.renderer.domElement.remove(),this.renderer.dispose(),this.renderer=null)}renderOnce(){if(!this.renderer||!this.activeModel)return;const e=Math.max(1,this.viewWidth),t=Math.max(1,this.viewHeight),i=1/Math.max(1e-5,this.currentInvDist)*this.zoom,a=Math.cos(this.pitch);this.camera.setViewOffset(e,t,e*.5-this.currentCx,t*.5-this.currentCy,e,t),this.camera.position.set(Math.sin(this.yaw)*a*i,Math.sin(this.pitch)*i,Math.cos(this.yaw)*a*i),this.camera.lookAt(0,0,0),this.renderer.render(this.scene,this.camera)}startLoop(){if(this.rafId)return;this.lastFrameTime=performance.now();const e=t=>{this.rafId=0;const i=Math.min(.05,Math.max(.001,(t-this.lastFrameTime)/1e3));this.lastFrameTime=t;let a=this.dragging;if(this.morphStartTime>0&&this.morphFrom&&this.morphTo){const s=Math.min(1,Math.max(0,(t-this.morphStartTime)/V_)),r=_d(s,9);this.currentCx=this.morphFrom.cx+(this.morphTo.cx-this.morphFrom.cx)*r,this.currentCy=this.morphFrom.cy+(this.morphTo.cy-this.morphFrom.cy)*r,this.currentInvDist=this.morphFrom.invDist+(this.morphTo.invDist-this.morphFrom.invDist)*r;const o=wd(this.morphFrom.yaw,this.morphTo.yaw);this.yaw=this.morphFrom.yaw+o*r,this.pitch=this.morphFrom.pitch+(this.morphTo.pitch-this.morphFrom.pitch)*r,s<1?a=!0:(this.currentCx=this.morphTo.cx,this.currentCy=this.morphTo.cy,this.currentInvDist=this.morphTo.invDist,this.yaw=this.morphTo.yaw,this.pitch=this.morphTo.pitch,this.morphStartTime=0,this.morphFrom=null,this.morphTo=null)}else if(!this.dragging&&this.entryStartTime>0){const s=this.targetYawFor(this.mode),r=Math.min(1,Math.max(0,(t-this.entryStartTime)/z_)),o=_d(r,8.5);this.yaw=this.entryFromYaw+(s-this.entryFromYaw)*o,r<1?a=!0:(this.yaw=s,this.entryStartTime=0)}else if(!this.dragging&&this.returning){const s=this.targetYawFor(this.mode),r=this.targetPitchFor(this.mode),o=1-Math.exp(-6.5*i),c=wd(this.yaw,s);this.yaw+=c*o,this.pitch+=(r-this.pitch)*o,Math.abs(c)>.0015||Math.abs(r-this.pitch)>.0015?a=!0:(this.yaw=s,this.pitch=r,this.returning=!1)}Math.abs(this.targetZoom-this.zoom)>.001?(this.zoom+=(this.targetZoom-this.zoom)*(1-Math.exp(-12*i)),a=!0):this.zoom=this.targetZoom,this.renderOnce(),a&&(this.rafId=requestAnimationFrame(e))};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0)}}const Da="/ftr-ipad-9x4k2/FlighTR/";function $r(n){const e=n.getBoundingClientRect();return{x:e.left,y:e.top,width:e.width,height:e.height}}class W_{constructor(e,t,i,a,s,r,o=qo("default")){f(this,"panel");f(this,"busy",!1);f(this,"open");f(this,"close");f(this,"setAircraft");f(this,"pickerOpen",!1);f(this,"hostDialog");var Qe;const c=this.hostDialog=e.dialog,l=this.panel=document.createElement("section");l.id="aircraft-selector",l.className="hud-stage-picker",l.setAttribute("role","region"),l.setAttribute("aria-labelledby","aircraft-selector-title"),l.inert=!0,l.innerHTML=`
      <div class="picker-shell">
        <header class="picker-top">
          <h2 id="aircraft-selector-title" class="picker-title">${p("m0054")}</h2>
          <button type="button" data-picker-close class="dialog-back" aria-label="${p("m0055")}">${p("m0056")}</button>
        </header>
        <nav class="picker-brands" role="tablist" aria-label="${p("m0057")}"></nav>
        <div class="picker-stage-row">
          <button type="button" class="picker-nav is-prev" aria-label="${p("aircraft.prevModel")}" hidden>
            <svg viewBox="0 0 18 34" width="18" height="34" aria-hidden="true"><path d="M16 1L2 17l14 16" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
          </button>
          <div class="picker-viewport">
            <img class="picker-fallback" alt="" decoding="async" hidden>
            <div class="fui-loader picker-loader" aria-hidden="true" hidden><span></span><span></span><span></span></div>
            <span class="picker-drag-hint" aria-hidden="true">${p("aircraft.dragHint")}</span>
          </div>
          <button type="button" class="picker-nav is-next" aria-label="${p("aircraft.nextModel")}" hidden>
            <svg viewBox="0 0 18 34" width="18" height="34" aria-hidden="true"><path d="M2 1l14 16L2 33" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
          </button>
        </div>
        <footer class="picker-bottom">
          <div class="picker-liveries" hidden>
            <div class="picker-swatches" role="group" aria-label="${p("aircraft.liveryGroup")}"></div>
          </div>
          <div class="picker-info">
            <div class="picker-dots" hidden></div>
            <h3 class="picker-model-title"></h3>
            <dl class="picker-specs">
              <div><dt>${p("m0061")}</dt><dd><span data-spec="mass"></span><small>kg</small></dd></div>
              <div><dt>${p("m0062")}</dt><dd><span data-spec="diameter"></span><small>mm</small></dd></div>
              <div><dt>${p("m0063")}</dt><dd><span data-spec="rpm"></span><small>RPM</small></dd></div>
            </dl>
            <p class="picker-status" role="status" aria-live="polite"></p>
          </div>
          <div class="picker-cta">
            <button type="button" class="primary picker-apply">${p("aircraft.useThis")}</button>
          </div>
        </footer>
      </div>`,c.insertBefore(l,e.stageHost);const d=l.querySelector(".picker-brands"),h=l.querySelector(".picker-nav.is-prev"),u=l.querySelector(".picker-nav.is-next"),m=l.querySelector(".picker-viewport"),v=l.querySelector(".picker-fallback"),_=l.querySelector(".picker-loader"),g=l.querySelector(".picker-drag-hint"),b=l.querySelector(".picker-liveries"),E=l.querySelector(".picker-swatches"),T=l.querySelector(".picker-dots"),x=l.querySelector(".picker-model-title"),y=l.querySelector(".picker-status"),S=l.querySelector(".picker-apply"),A=new q_(e.stageHost,()=>{g.classList.add("is-dismissed")});A.bindInteractionSurface(m);const w=new Map,R=new Map,P=new Map;let I=t,N=i??((Qe=is(t.manifest.id))==null?void 0:Qe.defaultLiveryId)??null,O=t,L=N,B=!1,q,$=0,ne=0,k=!1;for(const fe of o){const ce=gi(fe).id,ee=w.get(ce)??[];ee.push(fe),w.set(ce,ee)}const re=[...w.entries()].sort(([,fe],[,ce])=>gi(fe[0]).name.localeCompare(gi(ce[0]).name,"en",{sensitivity:"base"})),ae=new Map(re.map(([fe],ce)=>[fe,ce])),me=fe=>{const ce=fe.manifest.id;return P.has(ce)?P.get(ce):ce===I.manifest.id?N:Gs(a,ce)},le=(fe,ce=!1)=>{y.textContent=fe,y.classList.toggle("error",ce)},ze=()=>{const fe=wu(O.manifest.id);if(E.replaceChildren(),fe.length<=1){b.hidden=!0;return}b.hidden=!1;for(const ce of fe){const ee=ce.id===L,F=document.createElement("button");F.type="button",F.className="picker-swatch",ee&&k&&F.classList.add("is-loading"),F.dataset.livery=ce.id,F.dataset.uiSound="select",F.setAttribute("aria-label",ce.label),F.setAttribute("aria-pressed",String(ee));const[Ae,ve]=Uu(O.manifest.id,ce.id);F.style.setProperty("--swatch-a",Ae),F.style.setProperty("--swatch-b",ve),F.disabled=this.busy,F.onclick=()=>we(ce.id),E.append(F)}},Xe=fe=>{const ce=fe.length>1;if(h.hidden=!ce,u.hidden=!ce,h.disabled=this.busy,u.disabled=this.busy,T.hidden=!ce,T.replaceChildren(),!!ce)for(const ee of fe){const F=document.createElement("button");F.type="button",F.className="picker-dot",F.setAttribute("aria-label",La(ee)),F.setAttribute("aria-pressed",String(ee.manifest.id===O.manifest.id)),F.dataset.uiSound="select",F.disabled=this.busy,F.onclick=()=>be(ee),T.append(F)}},Re=()=>{const fe=gi(O),ce=w.get(fe.id)??[O];for(const V of d.querySelectorAll("button")){const J=V.dataset.manufacturer===fe.id;V.setAttribute("aria-selected",String(J)),V.tabIndex=J?0:-1,V.disabled=this.busy}Xe(ce),ze(),x.textContent=La(O);const{min:ee,max:F}=O.performance.motor.rpmRange,Ae={mass:O.performance.mass.toFixed(2),diameter:String(Math.round(O.performance.geometry.mainRadius*2e3)),rpm:`${ee}–${F}`};for(const[V,J]of Object.entries(Ae))l.querySelector(`[data-spec="${V}"]`).textContent=J;if(B&&!A.supported){const V=Da+Hs(O);v.getAttribute("src")!==V&&(v.src=V),v.alt=La(O)+p("m0067"),v.hidden=!1}else v.hidden=!0;const ve=O.manifest.id===I.manifest.id,M=ve&&(L??null)===(N??null),H=!ve&&!navigator.onLine&&q!==!0;this.busy?S.textContent=p("m0068"):M?S.textContent=p("m0069"):H?S.textContent=q===void 0?p("m0070"):p("m0071"):ve?S.textContent=p("aircraft.applyLivery"):S.textContent=p("aircraft.useThis"),c.setAttribute("aria-busy",String(this.busy)),S.disabled=this.busy||M||H;for(const V of l.querySelectorAll("[data-picker-close]"))V.disabled=this.busy},Q=(fe,ce,ee)=>{if(!c.open||this.pickerOpen)return;const F=$r(e.portraitSlot);if(!A.supported){e.setPortraitLoading(!1),e.setPortraitFallback(!0);return}e.setPortraitFallback(!1);const Ae=A.loadedAircraftId===fe.manifest.id;if(A.setPlacement("portrait",F,ee&&Ae),Ae){e.setPortraitLoading(!1),e.stageHost.classList.add("is-ready"),(A.activeLiveryId??null)!==(ce??null)&&A.applyLivery(ce);return}const ve=++ne;e.stageHost.classList.remove("is-ready"),e.setPortraitLoading(!0),A.show(fe,ce,{onModelReady:()=>{ve===ne&&(e.setPortraitLoading(!1),e.stageHost.classList.add("is-ready"))},onError:D=>{ve===ne&&D==="model"&&(e.setPortraitLoading(!1),e.setPortraitFallback(!0))}})},Y=(fe,ce,ee=0)=>{if(!c.open||!this.pickerOpen)return;if(!A.supported){_.hidden=!0,Re();return}const F=A.loadedAircraftId===fe.manifest.id,Ae=++ne;F||(e.stageHost.classList.remove("is-ready"),m.classList.remove("is-ready"),_.hidden=!1),A.show(fe,ce,{entryDirection:F?0:ee,onModelReady:()=>{Ae===ne&&(_.hidden=!0,e.stageHost.classList.add("is-ready"),m.classList.add("is-ready"))},onLiveryStart:()=>{Ae===ne&&(k=!0,ze())},onLiveryDone:()=>{Ae===ne&&(k=!1,ze())},onError:ve=>{if(Ae===ne)if(ve==="model"){_.hidden=!0,m.classList.remove("is-ready");const D=Da+Hs(fe);v.getAttribute("src")!==D&&(v.src=D),v.alt=La(fe)+p("m0067"),v.hidden=!1}else k=!1,le(p("aircraft.liveryFailed"),!0),ze()}})},we=fe=>{this.busy||fe===L||(L=fe,P.set(O.manifest.id,fe),le(""),Re(),Y(O,L))},Ie=(fe,ce)=>{if(fe.manifest.id===ce.manifest.id)return 0;const ee=ae.get(gi(fe).id)??0,F=ae.get(gi(ce).id)??0;if(F!==ee)return F>ee?1:-1;const Ae=w.get(gi(ce).id)??[],ve=Ae.findIndex(M=>M.manifest.id===fe.manifest.id),D=Ae.findIndex(M=>M.manifest.id===ce.manifest.id);return D>ve?1:D<ve?-1:0},be=(fe,ce)=>{if(this.busy)return;const ee=ce!==void 0?ce:Ie(O,fe);O=fe,L=me(fe),R.set(gi(fe).id,fe),q=void 0,k=!1,le(""),Re(),Y(fe,L,ee);const F=++$;Fl(So(fe,Da)).then(Ae=>{F===$&&(q=Ae,Re())})},Ve=fe=>{if(this.busy||!this.pickerOpen)return;const ce=gi(O),ee=w.get(ce.id)??[];if(ee.length<=1)return;const F=Math.max(0,ee.findIndex(Ae=>Ae.manifest.id===O.manifest.id));be(ee[(F+fe+ee.length)%ee.length],fe),lt("select")};h.onclick=()=>Ve(-1),u.onclick=()=>Ve(1),this.setAircraft=(fe,ce)=>{I=fe,N=ce!==void 0?ce:Gs(a,fe.manifest.id),P.set(fe.manifest.id,N),this.pickerOpen?be(fe,0):c.open&&Q(I,N,!1)};for(const fe of["online","offline"])window.addEventListener(fe,()=>{this.pickerOpen&&!this.busy&&be(O,0)});for(const[fe,ce]of re){const ee=gi(ce[0]),F=document.createElement("button");if(F.type="button",F.className="picker-brand",F.dataset.manufacturer=fe,F.setAttribute("role","tab"),F.setAttribute("aria-label",ee.name),F.setAttribute("aria-selected","false"),ee.logo){const Ae=document.createElement("img");Ae.alt="",Ae.dataset.src=Da+ee.logo;const ve=()=>{if(!Ae.naturalWidth||!Ae.naturalHeight)return;const{width:D,height:M}=R_(Ae.naturalWidth,Ae.naturalHeight,ee.opticalScale);Ae.style.setProperty("--logo-w",`${D}px`),Ae.style.setProperty("--logo-h",`${M}px`)};Ae.addEventListener("load",ve),F.append(Ae)}else F.textContent=ee.name;F.onclick=()=>{const Ae=R.get(fe)??ce.find(ve=>ve.manifest.id===I.manifest.id)??ce[0];be(Ae)},d.append(F)}d.addEventListener("keydown",fe=>{if(this.busy||!this.pickerOpen||!["ArrowLeft","ArrowRight","Home","End"].includes(fe.key))return;const ce=[...d.querySelectorAll("button")],ee=ce.indexOf(document.activeElement);if(ee<0)return;fe.preventDefault();const F=fe.key==="Home"?0:fe.key==="End"?ce.length-1:(ee+(fe.key==="ArrowLeft"?-1:1)+ce.length)%ce.length;ce[F].focus(),ce[F].click(),F!==ee&&lt("select")}),l.addEventListener("keydown",fe=>{this.busy||!this.pickerOpen||fe.defaultPrevented||d.contains(fe.target)||(fe.key==="ArrowLeft"?(fe.preventDefault(),Ve(-1)):fe.key==="ArrowRight"&&(fe.preventDefault(),Ve(1)))});const tt=fe=>{var ce;this.busy||!this.pickerOpen||(this.pickerOpen=!1,c.dataset.view="tuning",l.inert=!0,e.tuningStage.inert=!1,_.hidden=!0,m.classList.remove("is-ready"),Q(I,N,!0),(ce=document.getElementById("aircraft-select"))==null||ce.focus({preventScroll:!0}))};this.close=()=>tt(),S.onclick=async()=>{const fe=O.manifest.id===I.manifest.id,ce=(L??null)===(N??null);if(this.busy||fe&&ce)return;const ee=O,F=L;this.busy=!0,le(fe?p("aircraft.loadingLivery"):p("m0073",{v0:La(ee)})),Re();let Ae=!1;try{const ve=await s(ee,F),D=ve===void 0?F:ve;I=ee,N=D,P.set(ee.manifest.id,D),Ae=!0,lt("confirm")}catch(ve){le(ve instanceof Error?ve.message:p("m0074"),!0),lt("error")}finally{this.busy=!1,Re()}Ae?tt():S.focus()};for(const fe of l.querySelectorAll("[data-picker-close]"))fe.onclick=()=>{this.busy||(lt("back"),tt())};c.addEventListener("cancel",fe=>{if(this.busy){fe.preventDefault();return}this.pickerOpen&&(fe.preventDefault(),lt("back"),tt())}),c.addEventListener("close",()=>{ne++,this.pickerOpen=!1,k=!1,c.dataset.view="tuning",l.inert=!0,e.tuningStage.inert=!1,_.hidden=!0,e.setPortraitLoading(!1),e.stageHost.classList.remove("is-ready"),m.classList.remove("is-ready"),A.deactivate()}),e.onShown=()=>{this.pickerOpen=!1,l.inert=!0,e.tuningStage.inert=!1,c.dataset.view="tuning",Q(I,N,!1)};let qe=0;const Ke=()=>{c.open&&A.syncSlotRect($r(this.pickerOpen?m:e.portraitSlot))},nt=()=>{!c.open||qe||(qe=requestAnimationFrame(()=>{qe=0,Ke()}))},$e=new ResizeObserver(nt);$e.observe(c),$e.observe(e.portraitSlot),$e.observe(m),e.onResize=nt,this.open=()=>{if(this.busy||this.pickerOpen)return;c.open||e.open(),r(),this.pickerOpen=!0,c.dataset.view="picker",e.tuningStage.inert=!0,l.inert=!1,R.clear(),P.clear();const fe=Qo(a);for(const[ve,D]of Object.entries(fe))P.set(ve,D);P.set(I.manifest.id,N),B=!0,l.querySelectorAll("img[data-src]").forEach(ve=>{ve.src=ve.dataset.src,delete ve.dataset.src,ve.complete&&ve.naturalWidth&&ve.dispatchEvent(new Event("load"))}),O=I,L=N,R.set(gi(I).id,I),q=void 0,k=!1,le(""),Re();const ce=$r(m),ee=A.supported&&A.loadedAircraftId===I.manifest.id;A.setPlacement("showcase",ce,ee),ee?(_.hidden=!0,e.stageHost.classList.add("is-ready"),m.classList.add("is-ready"),(A.activeLiveryId??null)!==(N??null)&&A.applyLivery(N)):Y(I,N,0);const F=++$;Fl(So(I,Da)).then(ve=>{F===$&&(q=ve,Re())});const Ae=d.querySelector('[aria-selected="true"]');Ae==null||Ae.focus({preventScroll:!0}),Ae==null||Ae.scrollIntoView({block:"nearest",inline:"center"})},Re();const Je=c.querySelector("#aircraft-select");Je&&(Je.setAttribute("aria-haspopup","dialog"),Je.onclick=()=>this.open())}get isOpen(){return this.pickerOpen&&this.hostDialog.open}}const ri=["roll","pitch","yaw","collective"],Sn={roll:p("m0287"),pitch:p("m0288"),yaw:p("m0289"),collective:p("m0290")},sr=["recordToggle","musicToggle","musicRestart"],aa={recordToggle:p("m0291"),musicToggle:p("m0292"),musicRestart:p("m0293")},qt=n=>JSON.stringify([n.id,n.axes.length,n.buttons.length,n.mapping]),kn=n=>JSON.stringify([n.index,qt(n)]);async function $_(n){var e;if(/\b(?:OculusBrowser|Quest(?: [23]S?)?|PicoBrowser|PICO [4N]|PicoVR|MetaQuestBrowser)\b/i.test(n.userAgent))return!0;if(!/\bAndroid\b/i.test(n.userAgent))return!1;try{return!!await((e=n.xr)==null?void 0:e.isSessionSupported("immersive-vr"))}catch{return!1}}function Ou(n){return/\bedgetx\b/i.test(n)||/\bvendor:\s*(?:0x)?1209\s+product:\s*(?:0x)?4f54\b/i.test(n)||/\b1209[:-]4f54\b/i.test(n)}function X_(n){return n.axes.length<4?null:Ou(n.id)||/\b(?:opentx|er9x|ersky9x)\b/i.test(n.id)?"firmware":n.mapping===""?"multi-axis":null}function Md(n){if(typeof n!="string")return!1;try{const e=JSON.parse(n);return Array.isArray(e)&&e.length===4&&typeof e[0]=="string"&&Number.isInteger(e[1])&&e[1]>=0&&Number.isInteger(e[2])&&e[2]>=0&&typeof e[3]=="string"}catch{return!1}}function Bu(n,e=!1){const t=e&&n.axes.length>=5&&Ou(n.id),i={roll:0,pitch:1,collective:t?4:2,yaw:t?2:3};return{version:1,channels:Object.fromEntries(ri.map(a=>[a,{axis:i[a]<n.axes.length?i[a]:null,inverted:!1,deadzone:a==="collective"?0:.025,min:-1,center:0,max:1}])),arm:n.axes.length>=6?{source:"axis",index:5,inverted:!1}:{source:"none",index:0,inverted:!1}}}function Gu(n,e){if(!Number.isFinite(n))return 0;const t=n-e.center,i=t>=0?e.max-e.center:e.center-e.min;if(!Number.isFinite(i)||i<.02)return 0;let a=z(t/i,-1,1);const s=z(e.deadzone,0,.2);return a=Math.abs(a)<=s?0:Math.sign(a)*(Math.abs(a)-s)/(1-s),e.inverted?-a:a}function pa(n,e){var i;if(e.source==="none")return;const t=e.source==="axis"?n.axes[e.index]:(((i=n.buttons[e.index])==null?void 0:i.value)??NaN)*2-1;return e.inverted?-t:t}function j_(n,e){if(!e)return;if(e.source==="button"){const k=e.index,p0=!!(n.buttons[k]&&(n.buttons[k].pressed||n.buttons[k].value>.1)),p1=!!(n.buttons[k+1]&&(n.buttons[k+1].pressed||n.buttons[k+1].value>.1));let idx=(p0&&!p1)?0:(!p0&&p1)?2:1;return e.inverted?2-idx:idx}const t=n.axes[e.axis]*(e.inverted?-1:1);if(Number.isFinite(t)){if(t<=-.55)return 0;if(t>=.55)return 2;if(Math.abs(t)<=.45)return 1}}function Lo(n,e,t=!1,i){const a={};for(const o of ri){const c=e.channels[o];c.axis!==null&&Number.isFinite(n.axes[c.axis])&&(a[o]=Gu(n.axes[c.axis],c))}const s=pa(n,e.arm);s!==void 0&&(a.motor=Number.isFinite(s)&&(t?s>-.05:s>.05));const r=j_(n,e.profileSwitch);if(r!==void 0&&(a.profileIndex=r),e.functions){const o={};for(const c of sr){const l=e.functions[c];if(!l||l.source==="none")continue;const d=pa(n,l);if(d!==void 0&&Number.isFinite(d)){const h=(i==null?void 0:i[c])??!1;o[c]=h?d>-.05:d>.2}}Object.keys(o).length&&(a.functions=o)}return a}function _n(n,e){const t=[],i=new Map;let a=0;for(const r of ri){const o=n.channels[r];o.axis!==null&&(a++,(!Number.isInteger(o.axis)||o.axis<0||o.axis>=e.axes.length)&&t.push(p("m0294",{v0:Sn[r]})),i.has(o.axis)&&t.push(p("m0295",{v0:Sn[r],v1:Sn[i.get(o.axis)]})),i.set(o.axis,r),(![o.min,o.center,o.max,o.deadzone].every(Number.isFinite)||o.min<-1||o.max>1||o.center-o.min<.02||o.max-o.center<.02||o.deadzone<0||o.deadzone>.2)&&t.push(p("m0296",{v0:Sn[r]})))}const s=n.arm;if(!s||!["none","axis","button"].includes(s.source)||typeof s.inverted!="boolean")t.push(p("m0297"));else if(s.source!=="none"){const r=s.source==="axis"?e.axes.length:e.buttons.length;(!Number.isInteger(s.index)||s.index<0||s.index>=r)&&t.push(p("m0298")),s.source==="axis"&&i.has(s.index)&&t.push(p("m0299"))}if(n.profileSwitch!==void 0){const r=n.profileSwitch;if(r&&r.source==="button"){(!Number.isInteger(r.index)||r.index<0||r.index>=e.buttons.length||typeof r.inverted!="boolean")&&t.push(p("m0300"))}else{!r||!Number.isInteger(r.axis)||r.axis<0||r.axis>=e.axes.length||typeof r.inverted!="boolean"?t.push(p("m0300")):(i.has(r.axis)||(s==null?void 0:s.source)==="axis"&&s.index===r.axis)&&t.push(p("m0301"))}}if(n.functions!==void 0)for(const r of sr){const o=n.functions[r];if(!(!o||o.source==="none"))if(!["axis","button"].includes(o.source)||typeof o.inverted!="boolean")t.push(p("m0302",{v0:aa[r]}));else{const c=o.source==="axis"?e.axes.length:e.buttons.length;(!Number.isInteger(o.index)||o.index<0||o.index>=c)&&t.push(p("m0294",{v0:aa[r]})),o.source==="axis"&&i.has(o.index)&&t.push(p("m0303",{v0:aa[r]}))}}return a||t.push(p("m0304")),t}class K_{constructor(e,t){f(this,"key");f(this,"index");f(this,"profile");f(this,"start",0);f(this,"last",-1/0);f(this,"count",0);f(this,"sums",[]);f(this,"lows",[]);f(this,"highs",[]);const i=_n(t,e);if(i.length)throw new Error(i.join("；"));this.key=qt(e),this.index=e.index,this.profile=structuredClone(t)}observe(e,t){if(!e.connected||e.index!==this.index||qt(e)!==this.key)throw new Error(p("m0305"));const i=ri.flatMap(r=>this.profile.channels[r].axis===null?[]:[this.profile.channels[r].axis]);if(!i.every(r=>Number.isFinite(e.axes[r])&&Math.abs(e.axes[r])<=1))throw new Error(p("m0306"));(t<=this.last||t-this.last>120||i.some(r=>Math.max(this.highs[r],e.axes[r])-Math.min(this.lows[r],e.axes[r])>.025)||!this.count)&&(this.start=t,this.count=0,this.sums=e.axes.map(()=>0),this.lows=[...e.axes],this.highs=[...e.axes]),this.last=t,this.count++;for(const r of i)this.sums[r]+=e.axes[r],this.lows[r]=Math.min(this.lows[r],e.axes[r]),this.highs[r]=Math.max(this.highs[r],e.axes[r]);if(t-this.start<400||this.count<8)return null;const s=[...e.axes];for(const r of i)s[r]=this.sums[r]/this.count;return new J_({id:e.id,index:e.index,connected:e.connected,mapping:e.mapping,timestamp:e.timestamp,axes:s,buttons:e.buttons},this.profile)}}function Y_(n){const e=structuredClone(n);for(const t of ri)Object.assign(e.channels[t],{min:-1,center:0,max:1});return e}class J_{constructor(e,t){f(this,"key");f(this,"index");f(this,"samples",{});f(this,"profile");const i=_n(t,e);if(i.length)throw new Error(i.join("；"));this.key=qt(e),this.index=e.index,this.profile=structuredClone(t);for(const a of ri){const s=t.channels[a].axis;if(s===null)continue;const r=e.axes[s];if(!Number.isFinite(r))throw new Error(p("m0307"));this.samples[a]={min:r,center:r,max:r}}}observe(e){if(!e.connected||e.index!==this.index||qt(e)!==this.key)throw new Error(p("m0305"));for(const t of ri){const i=this.samples[t],a=this.profile.channels[t].axis;if(!i||a===null)continue;const s=e.axes[a];if(!Number.isFinite(s))throw new Error(p("m0306"));i.min=Math.min(i.min,z(s,-1,1)),i.max=Math.max(i.max,z(s,-1,1))}}get incomplete(){return ri.filter(e=>this.samples[e]&&(!this.hasEndpoint(e,"min")||!this.hasEndpoint(e,"max")))}hasEndpoint(e,t){const i=this.samples[e];return!!(i&&(t==="min"?i.center-i.min:i.max-i.center)>=.08)}finish(){if(this.incomplete.length)throw new Error(p("m0308",{v0:this.incomplete.map(t=>Sn[t]).join("、")}));const e=structuredClone(this.profile);for(const t of ri)this.samples[t]&&Object.assign(e.channels[t],this.samples[t]);return e}}class Z_{constructor(e,t=!1){f(this,"storage");f(this,"preferredKey","heli-lab.gamepad.preferred.v1");f(this,"knownKey","heli-lab.gamepad.known.v1");f(this,"sessionDevices",[]);f(this,"headset");this.storage=e,this.headset=t}defaults(e){return Bu(e,this.headset)}key(e){return`heli-lab.gamepad.v1:${encodeURIComponent(qt(e))}`}load(e){return this.loadSaved(e)??this.defaults(e)}loadSaved(e){var i,a,s,r,o,c;const t=this.defaults(e);try{const l=JSON.parse(((i=this.storage)==null?void 0:i.getItem(this.key(e)))??"null");if((l==null?void 0:l.version)!==1||!l.channels)return null;const d=structuredClone(t);for(const h of ri){const u=l.channels[h];if(!u||typeof u.inverted!="boolean"||u.axis!==null&&!Number.isInteger(u.axis)||![u.min,u.center,u.max,u.deadzone].every(Number.isFinite))return null;d.channels[h]={axis:u.axis,inverted:u.inverted,deadzone:u.deadzone,min:u.min,center:u.center,max:u.max}}if(l.arm!==void 0&&(d.arm={source:(a=l.arm)==null?void 0:a.source,index:(s=l.arm)==null?void 0:s.index,inverted:(r=l.arm)==null?void 0:r.inverted}),l.profileSwitch!==void 0&&(d.profileSwitch=((o=l.profileSwitch)==null?void 0:o.source)==="button"?{source:"button",index:o.index,inverted:!!((c=l.profileSwitch)==null?void 0:c.inverted)}:{axis:(o=l.profileSwitch)==null?void 0:o.axis,inverted:(c=l.profileSwitch)==null?void 0:c.inverted}),l.functions&&typeof l.functions=="object"){const h={};for(const u of sr){const m=l.functions[u];m&&m.source&&m.source!=="none"&&(h[u]={source:m.source,index:m.index,inverted:!!m.inverted})}Object.keys(h).length&&(d.functions=h)}return _n(d,e).length?null:d}catch{return null}}preferredDevice(){var e;try{const t=(e=this.storage)==null?void 0:e.getItem(this.preferredKey);return Md(t)?t:null}catch{return null}}knownDevices(){var i;let e=[];try{const a=JSON.parse(((i=this.storage)==null?void 0:i.getItem(this.knownKey))??"null");Array.isArray(a)&&(e=a.filter(Md).slice(0,20))}catch{}const t=this.preferredDevice();return[...new Set([...this.sessionDevices,...t?[t]:[],...e])].slice(0,20)}rememberDevice(e){var i,a;const t=qt(e);this.sessionDevices=[t,...this.knownDevices().filter(s=>s!==t)].slice(0,20);try{(i=this.storage)==null||i.setItem(this.preferredKey,t),(a=this.storage)==null||a.setItem(this.knownKey,JSON.stringify(this.sessionDevices))}catch{}}save(e,t){if(_n(t,e).length)return!1;try{return this.storage?(this.storage.setItem(this.key(e),JSON.stringify(t)),this.rememberDevice(e),!0):!1}catch{return!1}}}class Q_{constructor(e,t,i){f(this,"devices",[]);f(this,"output",{});f(this,"error","");f(this,"active",!1);f(this,"activeName","");f(this,"activeIndex",null);f(this,"automatic",!1);f(this,"connectionStatus","waiting");f(this,"activeKey","");f(this,"profile",null);f(this,"read");f(this,"onLost");f(this,"store");f(this,"restoreSignature","");f(this,"restoreCandidate");f(this,"reconnect");f(this,"suppressed",new Set);this.read=e,this.onLost=t,this.store=i}restoreSavedDevice(){var a;if(!this.store&&!this.reconnect)return;const e=JSON.stringify(this.devices.map(s=>[s.index,qt(s)]));if(e!==this.restoreSignature){this.restoreSignature=e;const s=((a=this.store)==null?void 0:a.knownDevices())??[];this.restoreCandidate=void 0;const r=this.devices.filter(c=>!this.suppressed.has(kn(c))),o=r.map(c=>{var _,g,b;const l=qt(c),d=s.indexOf(l),h=((_=this.reconnect)==null?void 0:_.key)===l?this.reconnect:void 0,u=(h==null?void 0:h.profile)??((g=this.store)==null?void 0:g.loadSaved(c))??null,m=X_(c),v=h?600:d>=0?500-d:u?400:m==="firmware"?300:m==="multi-axis"?200:0;return{index:c.index,key:l,profile:u??((b=this.store)==null?void 0:b.defaults(c))??Bu(c),priority:v}}).filter(c=>c.priority>0).sort((c,l)=>l.priority-c.priority);o.length&&(o.length===1||o[0].priority>o[1].priority)&&(this.restoreCandidate=o[0]),this.connectionStatus=o.length?"ambiguous":r.length?"select":this.devices.length?"keyboard":"waiting"}const t=this.restoreCandidate;if(!t)return;const i=this.devices.find(s=>s.index===t.index&&qt(s)===t.key);if(i)try{this.enable(i,t.profile,!0)}catch{this.connectionStatus="invalid"}}poll(){const e=this.devices;try{this.devices=this.read().filter(r=>!!(r!=null&&r.connected)),this.error=""}catch{this.devices=[],this.error=p("m0309")}if(this.suppressed.size){const r=new Set(this.devices.map(kn));for(const o of this.suppressed)r.has(o)||this.suppressed.delete(o)}this.active||this.restoreSavedDevice();const t=this.output.motor??!1,i=this.output.functions;if(this.output={},!this.active||!this.profile)return;const a=this.devices.find(r=>r.index===this.activeIndex&&qt(r)===this.activeKey),s=a&&(ri.some(r=>{const o=this.profile.channels[r].axis;return o!==null&&!Number.isFinite(a.axes[o])})||this.profile.arm.source!=="none"&&!Number.isFinite(pa(a,this.profile.arm)));if(!a||s){const r={key:this.activeKey,profile:structuredClone(this.profile)},o=JSON.stringify([this.activeIndex,this.activeKey]),c=new Set(e.map(kn));this.deactivate(),this.reconnect=r,this.suppressed=new Set(this.devices.filter(l=>qt(l)!==r.key||kn(l)!==o&&c.has(kn(l))).map(kn)),this.onLost(s?p("m0310"):p("m0311"));return}this.output=Lo(a,this.profile,t,i)}enable(e,t,i=!1){var r;const a=this.devices.find(o=>o.index===e.index&&qt(o)===qt(e));if(!a)throw new Error(p("m0312"));const s=_n(t,a);if(s.length)throw new Error(s.join("；"));if(ri.some(o=>t.channels[o].axis!==null&&!Number.isFinite(a.axes[t.channels[o].axis])))throw new Error(p("m0307"));if(t.arm.source!=="none"&&!Number.isFinite(pa(a,t.arm)))throw new Error(p("m0313"));this.profile=structuredClone(t),this.restoreCandidate=void 0,this.reconnect=void 0,this.suppressed.clear(),this.activeIndex=a.index,this.activeKey=qt(a),this.activeName=a.id,this.automatic=i,this.connectionStatus="connected",this.active=!0,this.output=Lo(a,this.profile),(r=this.store)==null||r.rememberDevice(a)}profileFor(e){return this.active&&this.profile&&e.index===this.activeIndex&&qt(e)===this.activeKey?structuredClone(this.profile):null}deactivate(){this.restoreSignature="",this.restoreCandidate=void 0,this.reconnect=void 0,this.automatic=!1,this.connectionStatus="waiting",this.active=!1,this.activeIndex=null,this.activeName="",this.output={},this.profile=null}disable(){this.deactivate(),this.suppressed=new Set(this.devices.map(kn)),this.connectionStatus="keyboard"}}function Hu(n,e,t=0){const i=n.querySelector("[data-section-tabs]"),a=Array.from(n.querySelectorAll("[data-section-label]"));i.setAttribute("role","tablist"),i.setAttribute("aria-label",e);const s=a.map((o,c)=>{const l=document.createElement("button");l.type="button",l.id=o.id+"-tab",l.textContent=o.dataset.sectionLabel;const d=document.createElement("img");return d.src="/ftr-ipad-9x4k2/FlighTR/ui/flight/"+o.id+".svg",d.alt="",l.prepend(d),l.setAttribute("role","tab"),l.setAttribute("aria-controls",o.id),o.setAttribute("role","tabpanel"),o.setAttribute("aria-labelledby",l.id),l.onclick=()=>r(c),l.onkeydown=h=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(h.key))return;h.preventDefault();const m=s.filter(_=>!_.hidden),v=h.key==="Home"?0:h.key==="End"?m.length-1:(m.indexOf(l)+m.length+(h.key==="ArrowLeft"?-1:1))%m.length;m[v].click(),m[v].focus()},i.append(l),l});function r(o){s.forEach((c,l)=>{a[l].hidden=l!==o,c.tabIndex=l===o?0:-1,c.setAttribute("aria-selected",String(l===o))})}r(t)}const Ed={roll:p("m0001"),pitch:p("m0002"),collective:p("m0016"),yaw:p("m0003")};class e1{constructor(e,t,i,a){f(this,"dialog");f(this,"controller");f(this,"store");f(this,"draft",null);f(this,"dirty",!1);f(this,"selectedIndex",null);f(this,"selectedKey","");f(this,"devicesSignature","");f(this,"lastPaint",0);f(this,"popover");f(this,"activePicker",null);f(this,"calibration",null);f(this,"onOpen");f(this,"onClose");this.controller=e,this.store=t,this.onOpen=i,this.onClose=a,this.dialog=document.createElement("dialog"),this.dialog.id="gamepad-dialog",this.dialog.setAttribute("aria-labelledby","gamepad-title"),this.dialog.innerHTML=`
      <header class="dialog-head gp-head"><div class="gp-title-group"><small>${p("m0230")}</small><h2 id="gamepad-title">${p("m0173")}</h2>
        <select id="gp-device" aria-label="${p("m0231")}" title="${p("m0231")}"><option value="">${p("m0232")}</option></select></div>
        <div class="gp-head-actions"><span id="gp-status"></span><button type="button" id="gp-close" class="dialog-back" aria-label="${p("m0055")}">${p("m0056")}</button></div></header>
      <div class="gp-body"><div class="section-tabs" data-section-tabs></div>
        <div id="gp-empty" class="gp-empty"><strong>${p("m0233")}</strong><p>${p("m0234")}</p><p id="gp-connection" class="gp-intro"></p></div>
        <div id="gp-content" hidden>
          <section id="gp-controls" data-section-label="${p("m0235")}">
            <div id="gp-mappings"></div>
            <div class="gp-mapping-row"><label for="gp-arm-source">${p("m0236")}</label><button type="button" id="gp-arm-source" class="gp-picker-trigger" aria-label="${p("m0237")}" aria-haspopup="listbox" aria-expanded="false"><span>${p("m0238")}</span></button>
              <label class="gp-invert"><span>${p("m0239")}</span><input id="gp-arm-invert" type="checkbox"></label>
              <div class="gp-output" id="gp-motor-output"><div class="gp-bar"><i></i><b></b></div><output>—</output></div></div>
            <div class="gp-mapping-row"><label for="gp-profile-source">${p("m0240")}</label><button type="button" id="gp-profile-source" class="gp-picker-trigger" aria-label="${p("m0241")}" aria-haspopup="listbox" aria-expanded="false"><span>${p("m0242")}</span></button>
              <label class="gp-invert"><span>${p("m0239")}</span><input id="gp-profile-invert" aria-label="${p("m0243")}" type="checkbox"></label>
              <div class="gp-output" id="gp-profile-output"><div class="gp-bar"><i></i><b></b></div><output>—</output></div></div>
          </section>
          <section id="gp-functions" data-section-label="${p("m0244")}">
            <div id="gp-function-mappings"></div>
            <p class="gp-functions-note">${p("m0245")}</p>
          </section>
        </div>
        <section id="gp-calibration" aria-label="${p("m0246")}" hidden>
          <ol class="gp-cal-steps" aria-label="${p("m0247")}"><li id="gp-cal-step-center" aria-current="step"><span>01</span> ${p("m0248")}</li><li id="gp-cal-step-travel"><span>02</span> ${p("m0249")}</li></ol>
          <div class="gp-cal-intro"><h3 id="gp-cal-heading" tabindex="-1"></h3><p id="gp-cal-instruction"></p></div>
          <div id="gp-cal-readings"></div>
        </section>
      </div>
      <footer class="gp-footer"><button type="button" id="gp-calibrate" class="text-button" disabled>${p("m0250")}</button><button type="button" id="gp-cal-reset" class="text-button" hidden>${p("m0251")}</button><p id="gp-message" class="gp-message" role="status" aria-live="polite"></p><button type="button" id="gp-save" class="primary" disabled>${p("m0027")}</button><button type="button" id="gp-cal-next" class="primary" hidden>${p("m0252")}</button></footer>
      <div class="gp-picker-popover" hidden>
        <div class="gp-picker-head"><span>${p("m0253")}</span><button type="button" class="gp-picker-clear" data-ui-sound="select"></button></div>
        <div class="gp-picker-list" role="listbox" aria-label="${p("m0254")}"></div>
      </div>
    `,this.popover=this.dialog.querySelector(".gp-picker-popover"),Hu(this.dialog,p("m0255")),document.body.appendChild(this.dialog),this.el("gp-close").onclick=()=>this.calibration?this.leaveCalibration():this.dialog.close(),this.dialog.addEventListener("close",()=>{this.closePicker(!1),this.leaveCalibration(!1),this.onClose()}),this.dialog.addEventListener("cancel",s=>{this.activePicker?(s.preventDefault(),this.closePicker(!0)):this.calibration&&(s.preventDefault(),this.leaveCalibration())}),this.dialog.addEventListener("pointerdown",s=>{if(!this.activePicker)return;const r=s.target;!this.popover.contains(r)&&!this.activePicker.trigger.contains(r)&&this.closePicker(!1)}),this.dialog.querySelector(".gp-body").addEventListener("scroll",()=>{this.activePicker&&this.closePicker(!1)}),this.popover.addEventListener("keydown",s=>{if(!this.activePicker)return;if(s.key==="Escape"){s.preventDefault(),s.stopPropagation(),this.closePicker(!0);return}const r=[...this.popover.querySelectorAll(".gp-picker-item")],o=r.indexOf(document.activeElement);if(!r.length||!["ArrowUp","ArrowDown","Home","End"].includes(s.key))return;s.preventDefault();const c=s.key==="Home"?0:s.key==="End"?r.length-1:o<0?0:(o+(s.key==="ArrowDown"?1:-1)+r.length)%r.length;r[c].focus()}),this.el("gp-device").onchange=s=>this.select(s.target.value,!0),this.el("gp-save").onclick=()=>this.save(),this.el("gp-calibrate").onclick=()=>this.startCalibration(),this.el("gp-cal-next").onclick=()=>this.advanceCalibration(),this.el("gp-cal-reset").onclick=()=>{this.draft&&this.applyCalibration(Y_(this.draft))}}el(e){return this.dialog.querySelector(`#${e}`)}selected(){return this.controller.devices.find(e=>e.index===this.selectedIndex&&qt(e)===this.selectedKey)}message(e,t=!1){this.el("gp-message").textContent=e,this.el("gp-message").classList.toggle("error",t)}changed(){this.dirty=!0,this.message(p("m0033")),this.updateAvailability()}isDirty(){return this.dirty}discard(){this.closePicker(!1),this.leaveCalibration(!1),this.dirty=!1;const e=this.selected();e&&(this.draft=this.controller.profileFor(e)??this.store.load(e),this.buildRows(e),this.updateAvailability()),this.message("")}open(){this.dialog.open||(this.closePicker(!1),this.onOpen(),this.dirty=!1,this.message(""),this.controller.poll(),this.devicesSignature="",this.selectedIndex=null,this.selectedKey="",this.draft=null,this.updateDevices(!0),this.dialog.showModal(),this.dialog.querySelector(".gp-body").scrollTop=0,this.update(performance.now()))}select(e,t=!1){this.closePicker(!1),this.leaveCalibration(!1),this.dirty=!1;const i=e===""?void 0:this.controller.devices.find(a=>a.index===Number(e));if(this.selectedIndex=(i==null?void 0:i.index)??null,this.selectedKey=i?qt(i):"",this.draft=i?this.controller.profileFor(i)??this.store.load(i):null,this.el("gamepad-title").textContent=(i==null?void 0:i.id.split(" (Vendor:")[0])||p("m0173"),this.el("gp-status").textContent=i?p("m0256"):p("m0257"),this.el("gp-status").classList.toggle("connected",!!i),this.el("gp-content").hidden=!i,this.el("gp-empty").hidden=!!i,this.el("gp-device").value=i?String(i.index):"",t)if(i&&this.draft)try{this.controller.enable(i,this.draft),this.message(p("m0258"))}catch(a){this.message(a.message,!0)}else this.controller.disable(),this.message(p("m0259"));i&&this.buildRows(i),this.updateAvailability()}startCalibration(){const e=this.selected();!e||!this.draft||_n(this.draft,e).length||(this.closePicker(!1),this.calibration={center:null,travel:null},this.el("gp-cal-readings").innerHTML=["pitch","roll","yaw","collective"].map(t=>`
      <div class="gp-cal-row" data-channel="${t}"><span>${Ed[t]}</span>
        <div class="gp-output"><div class="gp-bar"><i></i><b></b></div><output>—</output></div>
        <span class="gp-cal-endpoints" aria-label="${p("m0260",{v2:Sn[t]})}"><span data-end="min">−</span><span data-end="max">+</span></span>
      </div>`).join(""),this.message(""),this.renderCalibrationStep(),this.syncCalibrationView(),this.el("gp-cal-heading").focus())}syncCalibrationView(){const e=!!this.calibration,t=this.selected();this.dialog.classList.toggle("is-calibrating",e),this.el("gp-calibration").hidden=!e,this.el("gp-content").hidden=e||!t,this.el("gp-empty").hidden=e||!!t,this.dialog.querySelector("[data-section-tabs]").hidden=e,this.el("gamepad-title").textContent=e?p("m0250"):(t==null?void 0:t.id.split(" (Vendor:")[0])||p("m0173"),this.el("gp-device").disabled=e,this.el("gp-device").hidden=e,this.el("gp-calibrate").hidden=e,this.el("gp-cal-reset").hidden=!e,this.el("gp-save").hidden=e,this.el("gp-cal-next").hidden=!e,this.dialog.querySelector(".gp-body").scrollTop=0,this.updateAvailability()}leaveCalibration(e=!0){this.calibration&&(this.calibration=null,this.syncCalibrationView(),this.message(this.dirty?p("m0033"):""),e&&this.dialog.open&&this.el("gp-calibrate").focus({preventScroll:!0}))}renderCalibrationStep(){var i,a,s;const e=!!((i=this.calibration)!=null&&i.travel);this.el("gp-cal-step-center").toggleAttribute("aria-current",!e),this.el("gp-cal-step-travel").toggleAttribute("aria-current",e),this.el(e?"gp-cal-step-travel":"gp-cal-step-center").setAttribute("aria-current","step"),this.el("gp-cal-heading").textContent=e?p("m0261"):p("m0262"),this.el("gp-cal-instruction").textContent=e?p("m0263"):p("m0264");const t=this.el("gp-cal-next");t.textContent=e?p("m0265"):(a=this.calibration)!=null&&a.center?p("m0266"):p("m0252"),t.disabled=e?!!this.calibration.travel.incomplete.length:!!((s=this.calibration)!=null&&s.center),this.el("gp-cal-readings").classList.toggle("is-travel",e)}advanceCalibration(){const e=this.selected(),t=this.calibration;if(!(!e||!this.draft||!t))try{t.travel?(t.travel.observe(e),this.applyCalibration(t.travel.finish())):t.center||(t.center=new K_(e,this.draft),this.message(p("m0267")),this.renderCalibrationStep())}catch(i){this.message(i.message,!0)}}applyCalibration(e){const t=this.draft;if(this.draft=e,!this.save()){this.draft=t;return}const i=this.el("gp-message").textContent;this.leaveCalibration();const a=this.selected();a&&this.buildRows(a),this.message(i)}sampleCalibration(e,t){const i=this.calibration;if(i)try{if(i.center){const a=i.center.observe(e,t);a&&(i.travel=a,i.center=null,this.message(""),this.renderCalibrationStep(),this.el("gp-cal-heading").focus({preventScroll:!0}))}else i.travel&&i.travel.observe(e)}catch(a){this.leaveCalibration(),this.message(a.message,!0)}}paintCalibration(e){const t=this.calibration;!t||!this.draft||(this.el("gp-cal-readings").querySelectorAll(".gp-cal-row").forEach(i=>{var l;const a=i.dataset.channel,s=this.draft.channels[a],r=(l=t.travel)==null?void 0:l.samples[a],o=s.axis===null?void 0:e.axes[s.axis],c=o===void 0?void 0:r?Gu(o,{...s,...r}):o;this.paintOutput(i.querySelector(".gp-output"),c),o===void 0&&(i.querySelector("output").textContent=p("m0242")),i.querySelectorAll("[data-end]").forEach(d=>{var m;const h=d.dataset.end,u=((m=t.travel)==null?void 0:m.hasEndpoint(a,h))??!1;d.classList.toggle("is-reached",u),d.textContent=u?"✓":h==="min"?"−":"+",d.setAttribute("aria-label",`${h==="min"?p("m0268"):p("m0269")}${o===void 0?p("m0242"):u?p("m0270"):p("m0271")}`)})}),t.travel&&(this.el("gp-cal-next").disabled=t.travel.incomplete.length>0))}updateDevices(e=!1){const t=JSON.stringify([this.controller.error,this.controller.activeIndex,this.controller.automatic,this.controller.connectionStatus,this.controller.devices.map(s=>[s.index,qt(s)])]);if(!e&&t===this.devicesSignature)return;this.devicesSignature=t;const i=this.selected(),a=this.el("gp-device");if(a.replaceChildren(new Option(this.controller.devices.length?p("m0272"):p("m0232"),"")),this.controller.devices.forEach(s=>a.add(new Option(s.id,String(s.index)))),i)a.value=String(i.index),this.updateAvailability();else{const s=this.selectedIndex!==null,r=this.controller.devices.find(o=>o.index===this.controller.activeIndex);this.select(r?String(r.index):""),s?this.message(p("m0273"),!0):r&&this.message("")}this.controller.error&&this.message(this.controller.error,!0)}setTriggerLabel(e,t,i){var s;const a=t.find(r=>r.value===i);e.querySelector("span").textContent=(a==null?void 0:a.label)??((s=t[0])==null?void 0:s.label)??p("m0242"),e.classList.toggle("is-empty",!a||a.kind==="none")}bindChannelTrigger(e,t,i,a){this.setTriggerLabel(e,t,i()),e.onclick=()=>{var s;if(!e.disabled){if(((s=this.activePicker)==null?void 0:s.trigger)===e){this.closePicker(!1);return}this.openPicker(e,t,i(),r=>{a(r),this.setTriggerLabel(e,t,r),this.closePicker(!0)})}}}openPicker(e,t,i,a){const s=this.selected();if(!s)return;this.closePicker(!1),e.setAttribute("aria-expanded","true");const r=t.find(h=>h.kind==="none"),o=this.popover.querySelector(".gp-picker-clear");r?(o.hidden=!1,o.textContent=r.label,o.setAttribute("aria-pressed",String(i===r.value)),o.onclick=()=>a(r.value)):o.hidden=!0;const c=this.popover.querySelector(".gp-picker-list");c.replaceChildren();const l=t.filter(h=>h.kind!=="none");for(const h of l){const u=document.createElement("button");u.type="button",u.className="gp-picker-item"+(h.kind==="button"?" is-button":""),u.setAttribute("role","option"),u.setAttribute("aria-selected",String(h.value===i)),u.setAttribute("data-ui-sound","select"),u.dataset.kind=h.kind,u.dataset.index=String(h.index??0),u.innerHTML=`<span class="gp-picker-label">${h.label}</span><span class="gp-picker-bar">${h.kind==="axis"?"<i></i>":""}<b></b></span>`,u.onclick=()=>a(h.value),c.append(u)}this.activePicker={trigger:e,options:l,baselineAxes:s.axes.map(h=>Number.isFinite(h)?h:0),onSelect:a},this.popover.hidden=!1,this.paintPicker(s),this.positionPicker(e);const d=c.querySelector('[aria-selected="true"]');d==null||d.scrollIntoView({block:"nearest"})}positionPicker(e){const t=this.dialog.getBoundingClientRect(),i=e.getBoundingClientRect(),a=this.dialog.offsetWidth>0?t.width/this.dialog.offsetWidth:1,s=this.popover.offsetWidth||264,r=this.popover.offsetHeight||240,o=this.dialog.clientWidth,c=this.dialog.clientHeight,l=Math.max(12,Math.min((i.left-t.left)/a,o-s-12)),d=(i.bottom-t.top)/a+6,h=(i.top-t.top)/a-r-6,u=d+r<=c-12?d:Math.max(12,h);this.popover.style.left=`${Math.round(l)}px`,this.popover.style.top=`${Math.round(u)}px`}closePicker(e){const t=this.activePicker;t&&(this.activePicker=null,t.trigger.setAttribute("aria-expanded","false"),this.popover.hidden=!0,e&&this.dialog.open&&t.trigger.focus({preventScroll:!0}))}paintPicker(e){const t=this.activePicker;if(!t||this.popover.hidden)return;this.popover.querySelectorAll(".gp-picker-item").forEach(a=>{const s=a.dataset.kind,r=Number(a.dataset.index),o=a.querySelector(".gp-picker-bar b");if(s==="axis"){const c=e.axes[r],l=typeof c=="number"&&Number.isFinite(c),d=l?Math.max(-1,Math.min(1,c)):0,h=t.baselineAxes[r]??0;o.style.setProperty("--level",`${(d+1)*50}%`),a.classList.toggle("is-moving",l&&Math.abs(d-h)>.14)}else if(s==="button"){const c=e.buttons[r],l=!!(c&&(c.pressed||c.value>.1));o.style.setProperty("--level",l?"100%":"0%"),a.classList.toggle("is-moving",l)}})}buildRows(e){var u,m;this.closePicker(!1);const t=this.el("gp-mappings");t.replaceChildren();const i=[{value:"",label:p("m0242"),kind:"none"},...e.axes.map((v,_)=>({value:String(_),label:`CH${_+1}`,kind:"axis",index:_}))],a=v=>[{value:"none",label:v,kind:"none"},...e.axes.map((_,g)=>({value:`axis:${g}`,label:`CH${g+1}`,kind:"axis",index:g})),...e.buttons.map((_,g)=>({value:`button:${g}`,label:g<e.buttons.length-1?`B${g+1} + B${g+2}`:`B${g+1}`,kind:"button",index:g}))];for(const v of["pitch","roll","yaw","collective"]){const _=this.draft.channels[v],g=document.createElement("div");g.className="gp-mapping-row",g.dataset.channel=v,g.innerHTML=`<label class="gp-channel-name" for="gp-axis-${v}">${Ed[v]}</label><button type="button" id="gp-axis-${v}" class="gp-picker-trigger" aria-label="${p("m0274",{v3:Sn[v]})}" aria-haspopup="listbox" aria-expanded="false"><span></span></button><label class="gp-invert"><span>${p("m0239")}</span><input id="gp-invert-${v}" type="checkbox" aria-label="${p("m0275",{v5:Sn[v]})}" /></label><div class="gp-output"><div class="gp-bar"><i></i><b></b></div><output>—</output></div>`;const b=g.querySelector(".gp-picker-trigger");this.bindChannelTrigger(b,i,()=>this.draft.channels[v].axis===null?"":String(this.draft.channels[v].axis),T=>{Object.assign(this.draft.channels[v],{axis:T===""?null:Number(T),min:-1,center:0,max:1}),this.changed()});const E=g.querySelector("input[type=checkbox]");E.checked=_.inverted,E.onchange=()=>{this.draft.channels[v].inverted=E.checked,this.changed()},t.appendChild(g)}const s=this.el("gp-profile-source"),r=this.el("gp-profile-invert");r.checked=((u=this.draft.profileSwitch)==null?void 0:u.inverted)??!1,this.bindChannelTrigger(s,[...i,...e.buttons.map((_,g)=>({value:`button:${g}`,label:`B${g+1}`,kind:"button",index:g}))],()=>{var v=this.draft.profileSwitch;return !v?"":v.source==="button"?`button:${v.index}`:v.axis.toString()},v=>{v===""?delete this.draft.profileSwitch:v.startsWith("button:")?this.draft.profileSwitch={source:"button",index:Number(v.split(":")[1]),inverted:r.checked}:this.draft.profileSwitch={axis:Number(v),inverted:r.checked},this.changed()}),r.onchange=()=>{this.draft.profileSwitch&&(this.draft.profileSwitch.inverted=r.checked),this.changed()};const o=this.draft.arm,c=this.el("gp-arm-source");this.bindChannelTrigger(c,a(p("m0238")),()=>this.draft.arm.source==="none"?"none":`${this.draft.arm.source}:${this.draft.arm.index}`,v=>{const[_,g]=v.split(":");this.draft.arm.source=_,this.draft.arm.index=Number(g??0),this.changed()});const l=this.el("gp-arm-invert");l.checked=o.inverted,l.onchange=()=>{this.draft.arm.inverted=l.checked,this.changed()};const d=this.el("gp-function-mappings");d.replaceChildren();const h=a(p("m0242"));for(const v of sr){const _=(m=this.draft.functions)==null?void 0:m[v],g=document.createElement("div");g.className="gp-mapping-row",g.dataset.fn=v,g.innerHTML=`<label class="gp-channel-name" for="gp-fn-${v}">${aa[v]}</label><button type="button" id="gp-fn-${v}" class="gp-picker-trigger" aria-label="${p("m0276",{v3:aa[v]})}" aria-haspopup="listbox" aria-expanded="false"><span></span></button><label class="gp-invert"><span>${p("m0239")}</span><input id="gp-fn-invert-${v}" type="checkbox" aria-label="${p("m0275",{v5:aa[v]})}" /></label><div class="gp-output"><div class="gp-bar"><i></i><b></b></div><output>—</output></div>`;const b=g.querySelector(".gp-picker-trigger"),E=g.querySelector("input[type=checkbox]");E.checked=(_==null?void 0:_.inverted)??!1,this.bindChannelTrigger(b,h,()=>{var x;const T=(x=this.draft.functions)==null?void 0:x[v];return!T||T.source==="none"?"none":`${T.source}:${T.index}`},T=>{var x;if((x=this.draft).functions??(x.functions={}),T==="none")delete this.draft.functions[v],Object.keys(this.draft.functions).length||delete this.draft.functions;else{const[y,S]=T.split(":");this.draft.functions[v]={source:y,index:Number(S??0),inverted:E.checked}}this.changed()}),E.onchange=()=>{var x;const T=(x=this.draft.functions)==null?void 0:x[v];T&&(T.inverted=E.checked,this.changed())},d.appendChild(g)}}updateAvailability(){const e=this.selected(),t=e&&this.draft?_n(this.draft,e):[],i=this.el("gp-save");i.disabled=!e||!this.draft||t.length>0||!this.dirty,i.textContent=this.dirty?p("m0032"):p("m0027"),i.title=t.join("；"),this.el("gp-calibrate").disabled=!e||!this.draft||t.length>0;const a={waiting:"",keyboard:p("m0277"),ambiguous:p("m0278"),select:p("m0279"),invalid:p("m0280"),connected:p("m0281")};this.el("gp-connection").textContent=e&&this.controller.profileFor(e)?p("m0283",{v0:this.controller.automatic?p("m0282"):p("m0256")}):a[this.controller.connectionStatus],t.length&&this.message(t.join("；"),!0)}save(){const e=this.selected();if(!e||!this.draft)return!1;const t=_n(this.draft,e);if(t.length)return this.message(t.join("；"),!0),lt("error"),!1;try{this.controller.enable(e,this.draft);const i=this.store.save(e,this.draft);return this.dirty=!1,this.message(i?p("m0030"):p("m0031")),lt("confirm"),this.updateAvailability(),!0}catch(i){return this.message(i.message,!0),lt("error"),!1}}update(e){if(!this.dialog.open)return;this.updateDevices();const t=this.selected();if(!t||!this.draft)return;this.sampleCalibration(t,e);const i=this.activePicker?33:50;if(e-this.lastPaint<i)return;if(this.lastPaint=e,this.calibration){this.paintCalibration(t);return}this.activePicker&&this.paintPicker(t);const a=this.paintOutput,s=Lo(t,this.draft),r=this.el("gp-profile-output");a(r,s.profileIndex===void 0?void 0:s.profileIndex-1),r.querySelector("output").textContent=s.profileIndex===void 0?"—":`Profile ${s.profileIndex+1}`;const o=pa(t,this.draft.arm);a(this.el("gp-motor-output"),o),o===void 0&&(this.el("gp-motor-output").querySelector("output").textContent="—"),this.el("gp-mappings").querySelectorAll(".gp-mapping-row").forEach(c=>{const l=c.dataset.channel;a(c.querySelector(".gp-output"),s[l]),s[l]===void 0&&(c.querySelector("output").textContent="—")}),this.el("gp-function-mappings").querySelectorAll(".gp-mapping-row").forEach(c=>{var v,_;const l=c.dataset.fn,d=(v=this.draft.functions)==null?void 0:v[l],h=c.querySelector(".gp-output"),u=d?pa(t,d):void 0;a(h,u);const m=(_=s.functions)==null?void 0:_[l];h.querySelector("output").textContent=u===void 0?"—":m?p("m0284"):p("m0285")})}paintOutput(e,t){e.classList.toggle("unassigned",t===void 0);const i=typeof t=="number"&&Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0;e.querySelector(".gp-bar b").style.setProperty("--level",`${(i+1)*50}%`),e.querySelector("output").textContent=Number.isFinite(t)?`${Math.round(i*100)}%`:p("m0286")}}const t1=["free"],zu="roto.flight-mode.v1",ec=n=>typeof n=="string"&&t1.includes(n);function i1(n){try{const e=n==null?void 0:n.getItem(zu);if(ec(e))return e}catch{}return"free"}function n1(n,e){if(!n||!ec(e))return!1;try{return n.setItem(zu,e),!0}catch{return!1}}const Td="/ftr-ipad-9x4k2/FlighTR/ui/flight/",a1=[["field-settings","map",p("m0172")],["controller-settings","radio",p("m0173")],["recording-settings","flylog",p("m0131")],["simulator-settings","settings",p("m0174")]],s1=[["training",p("m0175")],["free",p("m0176")],["music",p("m0177")]];class r1{constructor(e,t,i="free"){f(this,"settings",document.createElement("dialog"));f(this,"onModeChange");f(this,"history",[]);f(this,"current");f(this,"launcher",document.getElementById("aircraft-settings"));f(this,"suspendedForHud",!1);this.aircraft=e;const a=ec(i)?i:"free",s=()=>document.documentElement.style.setProperty("--hud-scale",String(Math.min(innerWidth/1920,innerHeight/1080)));s(),window.addEventListener("resize",s);const r=this.current=e.dialog;r.classList.add("flight-hud"),r.setAttribute("aria-label",p("m0178")),r.removeAttribute("aria-labelledby");const o=document.createElement("nav");o.className="flight-modes",o.setAttribute("aria-label",p("m0179")),o.innerHTML=s1.map(([m,v])=>`<button type="button" ${m===a?"autofocus":""} aria-pressed="${m===a}" data-mode="${m}"><img src="${Td}${m}.svg" alt=""><span>${v}</span></button>`).join("");const c=document.querySelector(".flight-view");c==null||c.setAttribute("data-flight-mode",a),o.onclick=m=>{var g;const v=m.target.closest("button");if(!v)return;for(const b of o.querySelectorAll("button")){const E=b===v;b.setAttribute("aria-pressed",String(E)),b.autofocus=E,b.classList.remove("is-activating")}const _=v.dataset.mode;_&&(c==null||c.setAttribute("data-flight-mode",_),(g=this.onModeChange)==null||g.call(this,_)),v.offsetWidth,v.classList.add("is-activating"),v.addEventListener("animationend",()=>v.classList.remove("is-activating"),{once:!0})};const l=document.createElement("nav");l.className="hud-destinations",l.setAttribute("aria-label",p("m0180")),l.innerHTML=a1.map(([m,v,_])=>`<button id="${m}" aria-haspopup="dialog"><img src="${Td}${v}.svg" alt="">${_}</button>`).join("");const d=e.tuningStage;d.prepend(o),d.append(l);const h=r.querySelector("#aircraft-close");h.innerHTML=`<kbd>Esc</kbd> ${p("m0019")}`,h.onclick=()=>r.close("flight"),d.append(h),this.settings.id="simulator-dialog",this.settings.setAttribute("aria-labelledby","simulator-title"),this.settings.innerHTML=`<header class="dialog-head"><div><small>${p("m0182")}</small><h2 id="simulator-title">${p("m0174")}</h2></div><button type="button" class="dialog-back" aria-label="${p("m0055")}">${p("m0056")}</button></header>
      <div data-section-tabs class="section-tabs"></div><div class="settings-tools">
      <section id="settings-general" data-section-label="${p("m0183")}"></section>
      <section id="settings-graphics" data-section-label="${p("m0184")}"></section>
      <section id="settings-vr" data-section-label="VR Beta"></section>
      <section id="settings-camera" data-section-label="${p("m0185")}"></section>
      <section id="settings-hud" data-section-label="HUD"></section>
      <section id="settings-audio" data-section-label="${p("m0186")}"></section>
      <section id="settings-other" data-section-label="${p("m0187")}"><button type="button" id="performance-toggle">${p("m0188")}<kbd>F8</kbd></button>
      <button type="button" id="welcome-help">${p("m0189")}<span>↗</span></button><button type="button" id="language-toggle">${localStorage.getItem('roto.language.v1')==='tr'?'Dil / Language':'Language / Dil'}<span style="display:inline-flex;align-items:center;gap:6px;"><img src="/ftr-ipad-9x4k2/FlighTR/ui/flags/${localStorage.getItem('roto.language.v1')==='tr'?'tr.png':'us.png'}" style="width:18px;height:12px;object-fit:cover;">${localStorage.getItem('roto.language.v1')==='tr'?'Türkçe':'English'}</span></button>
      ${t?`<button type="button" id="return-home">${p("m0181")}<span>↗</span></button>`:""}</section></div>`,Hu(this.settings,p("m0190")),document.body.append(this.settings),this.settings.querySelector(".dialog-back").onclick=()=>this.settings.close(),this.settings.querySelector("#language-toggle").onclick=()=>{localStorage.setItem('roto.language.v1',localStorage.getItem('roto.language.v1')==='tr'?'en':'tr');location.reload();};let u=null;document.addEventListener("pointerdown",m=>{u=m.button===0&&m.target instanceof HTMLDialogElement&&m.target===this.current?m.target:null}),document.addEventListener("pointercancel",()=>{u=null}),document.addEventListener("click",m=>{const v=u;u=null,!(!v||m.target!==v||!v.open||v.getAttribute("aria-busy")==="true")&&(v.close("flight"),lt("back"))}),this.launcher.onclick=()=>{this.suspendedForHud||document.querySelector("dialog[open]")||(this.history.length=0,this.current=r,e.open(),this.launcher.setAttribute("aria-expanded","true"))},document.addEventListener("keydown",m=>{if(!(this.suspendedForHud||m.key!=="Escape"||m.isComposing||m.defaultPrevented)){if(m.repeat){m.preventDefault();return}document.querySelector("dialog[open]")||(m.preventDefault(),(!this.history.length||this.current.returnValue==="flight")&&this.launcher.click())}}),document.addEventListener("close",m=>{const v=m.target;if(!(v instanceof HTMLDialogElement)||v!==this.current||v.open||v.returnValue==="hud-edit")return;v.returnValue==="flight"&&(this.history.length=0);const _=this.history.pop();_?(this.current=_.page,_.page===r?e.resume():(_.page.returnValue="",_.page.showModal()),_.trigger.focus({preventScroll:!0})):(this.current=r,this.launcher.setAttribute("aria-expanded","false"),this.launcher.focus({preventScroll:!0}))},!0)}suspendForHudEdit(){this.suspendedForHud=!0,this.settings.open&&this.settings.close("hud-edit")}resumeFromHudEdit(){this.suspendedForHud&&(this.suspendedForHud=!1,this.current=this.settings,this.settings.returnValue="",this.settings.open||this.settings.showModal())}openStandalone(e,t){this.history.length=0,this.current=e,e.returnValue="",this.launcher.setAttribute("aria-expanded","true"),t()}bind(e,t,i){e.setAttribute("aria-haspopup","dialog"),t.classList.add("hud-dialog","hud-secondary");const a=t.querySelector(".dialog-back");a&&(a.onclick=()=>{t.getAttribute("aria-busy")!=="true"&&t.close()});const s=e.closest("dialog");e.onclick=()=>{this.history.push({page:s,trigger:e}),this.current=t,s.open&&s.close(),t.returnValue="",i()}}setReplay(e){const t=this.aircraft.dialog.querySelector(".aircraft-workspace");t.inert=e,t.classList.toggle("replay-locked",e);for(const i of["field-settings","controller-settings","gp-help-controller"]){const a=document.getElementById(i);a&&(a.disabled=e)}}}const o1="heli-lab.aircraft.v1",tc=n=>`rotorever.aircraft.${n.manifest.id}.tuning.v5`,Vu=(n=dn)=>structuredClone(n.tuning),Ad=er,Rd=n=>!n||typeof n!="object"?!1:go.some(e=>{var i;const t=(i=n[e])==null?void 0:i.d;return typeof t=="number"&&t>0&&t<3&&!Number.isInteger(t)});function Do(n,e=dn){const t=Vu(e);try{const i=po(JSON.parse((n==null?void 0:n.getItem(tc(e)))??"null"),e.performance.motor.rpmRange);if(i)return i;if((n==null?void 0:n.getItem(`rotorever.aircraft.${e.manifest.id}.tuning.v4`))!==null||(n==null?void 0:n.getItem(`rotorever.aircraft.${e.manifest.id}.tuning.v3`))!==null||(n==null?void 0:n.getItem(`rotorever.aircraft.${e.manifest.id}.tuning.v2`))!==null)return t}catch{}if(e.manifest.id!==dn.manifest.id)return t;try{const i=JSON.parse((n==null?void 0:n.getItem(o1))??"null");if(i&&!Rd(i.fbl)){const a=po({...t,...i,fbl:cm(i.fbl)},e.performance.motor.rpmRange);if(a)return a}}catch{}try{const i=(n==null?void 0:n.getItem("heli-lab.fbl.v1"))??null;i&&!Rd(JSON.parse(i))&&(t.fbl=lm(i,t.fbl))}catch{}try{const i=JSON.parse((n==null?void 0:n.getItem("heli-lab.rates.v1"))??"null");er({...t,rates:i})&&(t.rates={...i})}catch{}return t}function Cd(n,e,t){try{const a=JSON.parse((n==null?void 0:n.getItem(tc(e)))??"null");if(Array.isArray(a==null?void 0:a.profiles)&&a.profiles.length===3&&Number.isInteger(a.active)&&a.active>=0&&a.active<3){const s=a.profiles.map(r=>po(r,e.performance.motor.rpmRange));if(s.every(r=>r!==null))return s[a.active]=structuredClone(t),{active:a.active,slots:s}}}catch{}const i=Gh(e.tuning,e.performance.motor.rpmRange);return i[1]=structuredClone(t),{active:1,slots:i}}function Pd(n,e,t){const i=t.slots.map(a=>dm(a,e.performance.motor.rpmRange));if(i.length!==3||!i.every(Boolean)||!i[t.active])throw new Error(p("m0075"));try{return n?(n.setItem(tc(e),JSON.stringify({...i[t.active],active:t.active,profiles:i})),!0):!1}catch{return!1}}function ko(n,e,t){if(!er(t,n.params.motor.rpmRange))throw new Error(p("m0075"));e.governorStrength=t.governorStrength,n.params.rotor.maxPitch=Ct(t.pitch),e.targetRPM=t.rpm,e.rates={...t.rates},e.fbl=mo(t.fbl),n.resetController()}function Ld(n,e,t,i=Vu(t),a=nr()){if(!er(i,t.performance.motor.rpmRange))throw new Error(p("m0075"));const s=Os(t,a);Object.assign(n.params,s),ko(n,e,i)}const On=44,Bn=20,qi=260,Dd=On+qi,kd=Bn+qi,Xr=n=>On+(n+1)*qi/2,jr=n=>Bn+(1-n)*qi/2,Id={pitch:p("m0390"),roll:p("m0391"),yaw:p("m0392"),collective:p("m0341")},Kr=n=>n==="collective"||n==="pitch";class c1{constructor(e){f(this,"profile",null);f(this,"rateLimit",1);f(this,"sample",0);f(this,"input",null);f(this,"svg");f(this,"source");f(this,"last",new Map);f(this,"probes");this.root=e,e.innerHTML=`<svg class="rate-plot" viewBox="0 0 348 300" tabindex="0" role="group" aria-labelledby="rate-plot-title rate-plot-description">
      <title id="rate-plot-title">${p("m0393")}</title><desc id="rate-plot-description">${p("m0394")}</desc>
      <rect class="plot-surface" x="${On}" y="${Bn}" width="${qi}" height="${qi}"/>
      <path class="plot-cross" d="M${Xr(0)} ${Bn}v${qi} M${On} ${jr(0)}h${qi}"/>
      ${["collective","yaw","pitch","roll"].map(a=>`<path class="curve-line curve-${a}" data-curve="${a}"/>`).join("")}
      ${ri.map(a=>`<circle class="rate-dot" data-marker="${a}" r="2.5"/><g class="rate-rail" data-channel="${a}"><title></title><rect x="-22" y="-8" width="44" height="16"/><text text-anchor="middle" dy="3.9"></text></g>`).join("")}
      </svg><div class="rate-input-source visually-hidden"><span id="rate-input-source"></span><span>${p("m0395")}</span></div>
      <p class="rate-preview-error" role="status" hidden>${p("m0396")}</p>`,this.svg=e.querySelector("svg"),this.source=e.querySelector("#rate-input-source"),this.probes=ri.map(a=>{const s=this.svg.querySelector(`[data-channel="${a}"]`);return{channel:a,rail:s,dot:this.svg.querySelector(`[data-marker="${a}"]`),text:s.querySelector("text"),title:s.querySelector("title")}}),this.select("roll");let t;const i=a=>{const s=this.svg.getScreenCTM();if(!this.profile||this.input||!s)return;const r=new DOMPoint(a.clientX,a.clientY).matrixTransform(s.inverse());if(!(!(r.x>=On&&r.x<=Dd&&r.y>=Bn&&r.y<=kd)&&!this.svg.hasPointerCapture(a.pointerId))){if(t&&Kr(t)){const c=t==="collective"?18:this.rateLimit,l=(1-2*(r.y-Bn)/qi)*c;let d=-1,h=1;for(let u=0;u<15;u++){const m=(d+h)/2;this.output(t,m)<l?d=m:h=m}this.sample=(d+h)/2}else this.sample=z(2*(r.x-On)/qi-1,-1,1);this.paint()}};this.svg.onpointerdown=a=>{var s;this.input||(t=(s=a.target.closest("[data-channel]"))==null?void 0:s.dataset.channel,t&&this.select(t),this.svg.setPointerCapture(a.pointerId),i(a))},this.svg.onpointermove=a=>{(a.pointerType==="mouse"||this.svg.hasPointerCapture(a.pointerId))&&i(a)},this.svg.onlostpointercapture=()=>{t=void 0},this.svg.onkeydown=a=>{this.input||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(a.key)||(a.preventDefault(),this.sample=a.key==="Home"?-1:a.key==="End"?1:z(this.sample+(["ArrowLeft","ArrowDown"].includes(a.key)?-.01:.01),-1,1),this.paint())}}select(e){for(const i of this.svg.querySelectorAll("[data-curve],[data-marker],[data-channel]"))i.classList.toggle("selected",[i.dataset.curve,i.dataset.marker,i.dataset.channel].includes(e));const t=this.svg.querySelector(`[data-curve="${e}"]`);this.svg.insertBefore(t,this.svg.querySelector("[data-marker]"))}updateInput(e){this.input=e,this.paint()}update(e){if(this.profile=e,this.last.clear(),this.svg.style.visibility=e?"":"hidden",this.root.querySelector(".rate-preview-error").hidden=!!e,!!e){this.rateLimit=Math.max(e.rates.cyclic,e.rates.pitchMax??0,e.rates.yaw,1);for(const t of ri){const i=t==="collective"?18:this.rateLimit,a=Array.from({length:81},(s,r)=>{const o=r/40-1;return`${r?"L":"M"}${Xr(o).toFixed(2)} ${jr(this.output(t,o)/i).toFixed(2)}`}).join(" ");this.svg.querySelector(`[data-curve="${t}"]`).setAttribute("d",a)}this.paint()}}output(e,t){const i=this.profile;return e==="collective"?ar(t,i.rates.collectiveExpo??0)*i.pitch:di(As(t,i.rates,e))}paint(){if(!this.profile)return;const e=this.input?"gamepad":"mouse";this.root.dataset.inputSource!==e&&(this.root.dataset.inputSource=e,this.source.textContent=this.input?p("m0397"):p("m0398"));for(const{channel:t,rail:i,dot:a,text:s,title:r}of this.probes){const o=this.input?this.input[t]:this.sample,c=o===void 0||!Number.isFinite(o)?null:z(o,-1,1);if(c===this.last.get(t))continue;this.last.set(t,c);const l=this.output(t,c??0),d=Xr(c??0),h=jr(l/(t==="collective"?18:this.rateLimit)),u=Kr(t)?t==="collective"?On-24:Dd+24:d,m=Kr(t)?h:t==="roll"?Bn-12:kd+12;i.setAttribute("transform",`translate(${u} ${m})`),a.setAttribute("cx",String(d)),a.setAttribute("cy",String(h)),a.style.display=c===null?"none":"";const v=c===null?"—":String(Number(l.toFixed(t==="collective"?1:0)));s.textContent=c===null?v:v+"°",r.textContent=c===null?p("m0399",{v0:Id[t]}):p("m0400",{v0:Id[t],v1:Math.round(c*100),v2:v,v3:t==="collective"?"°":"°/s"})}}}const Fd={roll:p("m0001"),pitch:p("m0002"),yaw:p("m0003")},ka=["p","i","d","ff"],Nd={p:p("m0004"),i:p("m0005"),d:p("m0006"),ff:p("m0007")},Gi=[["flight",p("m0008")],["rates",p("m0009")]];class l1{constructor(e,t,i,a,s=dn,r,o=!1){f(this,"dialog");f(this,"tuningStage");f(this,"stageHost");f(this,"portraitSlot");f(this,"onShown");f(this,"onResize");f(this,"profile");f(this,"bank");f(this,"drafts");f(this,"sessionBanks",new Map);f(this,"rateCurves");f(this,"saveButton");f(this,"liveryId",null);f(this,"portraitFallbackImg");f(this,"portraitLoaderEl");this.storage=t,this.onApply=i,this.onOpen=a,this.aircraft=s,this.bank=Cd(t,s,e),this.drafts=structuredClone(this.bank),this.profile=structuredClone(e);const c=this.dialog=document.createElement("dialog");c.className="hud-dialog",c.id="aircraft-dialog",c.dataset.view="tuning",c.setAttribute("aria-labelledby","aircraft-title");const l="/ftr-ipad-9x4k2/FlighTR/ui/flight/",d={flight:"profile",rates:"rates"},h=`<span>${p("m0010")}</span><strong id="aircraft-model-label"></strong>`,u=o?`<button type="button" id="aircraft-select" title="${p("m0011")}" aria-label="${p("m0012")}">${h}<img src="${l}model.svg" alt=""></button>`:`<div class="model-label">${h}</div>`,m=(y,S,A,w="")=>`<div class="tuning-meter"><input id="${y}" class="tuning-range" aria-label="${S}" type="range" min="${A.min}" max="${A.max}" step="any" data-step="${A.step}" data-unit="${w}"><span class="meter-readout" aria-hidden="true"><span></span></span><span class="meter-readout meter-ink" aria-hidden="true"><span></span></span></div>`,v=(y,S)=>`<td>${m(`fbl-${y}-${S}`,`${Fd[y]} ${Nd[S]}`,um[S])}</td>`,_=(y,S,A,w="")=>m(`aircraft-${y}`,A,fm[S],w),g=`<div class="fbl-table-wrap"><table class="fbl-table"><thead><tr><th scope="col"><span class="visually-hidden">${p("m0013")}</span></th>${ka.map(y=>`<th scope="col">${Nd[y]}</th>`).join("")}</tr></thead><tbody>${["roll","pitch","yaw"].map(y=>`<tr><th scope="row">${Fd[y]}</th>${ka.map(S=>v(y,S)).join("")}</tr>`).join("")}</tbody></table></div>`;c.innerHTML=`
      <div class="hud-stage-tuning">
      <div class="aircraft-workspace">
      <div class="dialog-head aircraft-hero"><h1 id="aircraft-title" class="visually-hidden">${p("m0018")}</h1>${u}<div id="aircraft-portrait" class="aircraft-portrait-slot" aria-hidden="true"><div class="fui-loader portrait-loader" hidden><span></span><span></span><span></span></div><img class="aircraft-portrait-fallback" alt="" decoding="async" hidden></div><button type="button" class="icon-button" id="aircraft-close" aria-label="${p("m0019")}">×</button></div>
      <div class="setting-tabs" role="tablist" aria-label="${p("m0020")}">${Gi.map(([y,S])=>`<button type="button" id="tab-${y}" role="tab" aria-controls="panel-${y}"><img src="${l}${d[y]}.svg" alt="">${S}</button>`).join("")}</div>
      <form id="aircraft-form" novalidate>
        <div class="profile-track"><div class="profile-switch" aria-label="${p("m0021")}"><button type="button" class="profile-chevron" data-profile-step="-1" aria-label="${p("m0022")}"></button><strong data-profile-name aria-live="polite"></strong><button type="button" class="profile-chevron is-right" data-profile-step="1" aria-label="${p("m0023")}"></button></div></div>
        <div class="settings-content">
          <section id="panel-flight" role="tabpanel" aria-labelledby="tab-flight" hidden>
            ${g}
            <div class="governor-row">
              <label for="aircraft-rpm">${p("m0014")}</label>${_("rpm","rpm",p("m0014"))}
              <label for="aircraft-governorStrength">${p("m0015")}</label>${_("governorStrength","governorStrength",p("m0015"),"%")}
            </div>
          </section>
          <section id="panel-rates" role="tabpanel" aria-labelledby="tab-rates" hidden>
            <div class="rates-layout">
              <div class="rates-parameters">
                <table class="rates-table"><thead><tr><th scope="col"><span class="visually-hidden">${p("m0024")}</span></th><th scope="col">${p("m0017")}</th><th scope="col">${p("m0025")}</th></tr></thead><tbody>
                  ${[["roll",p("m0001"),"cyclic","cyclic","expo"],["pitch",p("m0002"),"pitchMax","cyclic","pitchExpo"],["yaw",p("m0003"),"yaw","yaw","yawExpo"],["collective",p("m0016"),"pitch","pitch","collectiveExpo"]].map(([y,S,A,w,R])=>`<tr data-axis="${y}"><th scope="row">${S}</th><td>${_(A,w,S+" · "+p("m0017"),y==="collective"?"°":"°/s")}</td><td>${_(R,"expo",S+" Expo","%")}</td></tr>`).join("")}
                </tbody></table>
              </div>
              <div class="rates-curves"></div>
            </div>
          </section>
        </div>
        <footer class="dialog-footer">
          <div class="tuning-tip"><img src="${l}tips.svg" alt=""><span id="aircraft-tip"></span><span id="aircraft-message" role="status"></span></div>
          <button type="button" class="text-button" id="aircraft-defaults">${p("m0026")}</button>
          <button type="submit" id="aircraft-save" class="primary" disabled>${p("m0027")}</button>
        </footer>
      </form></div></div>
      <div class="hud-aircraft-3d" aria-hidden="true"></div>`,document.body.append(c),this.tuningStage=c.querySelector(".hud-stage-tuning"),this.stageHost=c.querySelector(".hud-aircraft-3d"),this.portraitSlot=c.querySelector("#aircraft-portrait"),this.portraitLoaderEl=this.portraitSlot.querySelector(".portrait-loader"),this.portraitFallbackImg=this.portraitSlot.querySelector(".aircraft-portrait-fallback"),this.saveButton=c.querySelector("#aircraft-save"),this.rateCurves=new c1(c.querySelector(".rates-curves"));for(const y of["cyclic","yaw","expo","pitch","pitchMax","pitchExpo","yawExpo","collectiveExpo"])this.field(`aircraft-${y}`).addEventListener("input",()=>this.updateRateCurves());const b=c.querySelector("form");b.addEventListener("input",()=>{this.syncDraftState()}),c.querySelector("#aircraft-close").onclick=()=>c.close(),Gi.forEach(([y],S)=>{const A=c.querySelector(`#tab-${y}`);A.onclick=()=>this.selectTab(y),A.onkeydown=w=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(w.key))return;w.preventDefault();const R=w.key==="Home"?0:w.key==="End"?Gi.length-1:(S+(w.key==="ArrowRight"?1:-1)+Gi.length)%Gi.length;this.selectTab(Gi[R][0]),c.querySelector(`#tab-${Gi[R][0]}`).focus()}}),window.addEventListener("resize",()=>{var y;this.dialog.open&&(this.alignProfileBadge(!1),(y=this.onResize)==null||y.call(this))});for(const y of c.querySelectorAll("[data-profile-step]"))y.onclick=()=>{const S=Number(y.dataset.profileStep);this.selectRadioProfile((this.drafts.active+S+3)%3)};const E=c.querySelector(".aircraft-workspace"),T=y=>{var P,I,N,O;if(!y)return"";const S=(P=y.closest(".tuning-meter"))==null?void 0:P.querySelector(".tuning-range");if(S)return S.id;const A=y.closest("label[for]");if(A)return A.htmlFor;if(y.closest(".profile-switch"))return"profile-switch";if(y.closest(".rates-curves"))return"rates-curves";const w=y.closest(".fbl-table th,.rates-table th");if(w){const L=w.closest("table");if(((N=(I=w.parentElement)==null?void 0:I.parentElement)==null?void 0:N.tagName)==="THEAD"&&w.cellIndex>0)return L.classList.contains("fbl-table")?`fbl-col-${ka[w.cellIndex-1]}`:w.cellIndex===1?"rates-col-max":"rates-col-expo";if(w.scope==="row")return L.classList.contains("fbl-table")?"fbl-row-axis":((O=w.parentElement)==null?void 0:O.dataset.axis)==="collective"?"aircraft-pitch":"rates-row-axis"}const R=y.closest("#aircraft-select,#aircraft-defaults,#tab-flight,#tab-rates");return(R==null?void 0:R.id)??""};E.addEventListener("pointerover",y=>this.tip(T(y.target))),E.addEventListener("pointerleave",()=>this.tip("")),E.addEventListener("focusin",y=>this.tip(T(y.target))),E.addEventListener("focusout",()=>queueMicrotask(()=>{const y=c.querySelector(":focus-visible");this.tip(y?T(y):"")})),c.querySelector("#aircraft-defaults").onclick=()=>{const S=Gh(this.aircraft.tuning,this.aircraft.performance.motor.rpmRange)[this.drafts.active]??structuredClone(this.aircraft.tuning);this.drafts.slots[this.drafts.active]=S,this.fill(S),this.tip(""),this.syncDraftState(p("m0028"))},b.onsubmit=y=>{y.preventDefault(),this.save()},this.selectTab("flight"),this.bindMeters();const x=document.getElementById("aircraft-settings");x&&(x.onclick=()=>this.open())}get activeProfileIndex(){return this.bank.active}open(){this.dialog.open||(this.onOpen(),this.resetDrafts(),this.tip(""),this.message(""),this.resume(),this.dialog.focus({preventScroll:!0}))}resume(){var e;this.dialog.returnValue="",this.dialog.dataset.view="tuning",this.dialog.showModal(),this.alignProfileBadge(!1),(e=this.onShown)==null||e.call(this)}setPortraitLoading(e){this.portraitLoaderEl.hidden=!e}setPortraitFallback(e){if(e){const t="/ftr-ipad-9x4k2/FlighTR/"+Hs(this.aircraft);this.portraitFallbackImg.getAttribute("src")!==t&&(this.portraitFallbackImg.src=t),this.portraitFallbackImg.hidden=!1}else this.portraitFallbackImg.hidden=!0}normalizeProfile(e){return{rpm:e.rpm,governorStrength:e.governorStrength??this.aircraft.performance.motor.torquePercent,pitch:e.pitch,rates:{curve:e.rates.curve??"cubic",cyclic:e.rates.cyclic,pitchMax:e.rates.pitchMax??e.rates.cyclic,yaw:e.rates.yaw,expo:Number(e.rates.expo.toFixed(8)),pitchExpo:Number((e.rates.pitchExpo??e.rates.expo).toFixed(8)),yawExpo:Number((e.rates.yawExpo??e.rates.expo).toFixed(8)),collectiveExpo:Number((e.rates.collectiveExpo??0).toFixed(8))},fbl:mo(e.fbl)}}isDirty(){const e=structuredClone(this.drafts);return e.slots[e.active]=this.readDraft(),e.active!==this.bank.active||e.slots.some((t,i)=>JSON.stringify(this.normalizeProfile(t))!==JSON.stringify(this.normalizeProfile(this.bank.slots[i])))}save(){const t=[...this.dialog.querySelector("form").querySelectorAll("input")].find(s=>!s.disabled&&!s.validity.valid);if(t){const s=t.closest("section").id.replace("panel-","");return this.selectTab(s),lt("error"),t.reportValidity(),!1}const i=this.readDraft();if(!Ad(i,this.aircraft.performance.motor.rpmRange))return this.message(p("m0029"),!0),lt("error"),!1;this.drafts.slots[this.drafts.active]=i,this.bank=structuredClone(this.drafts),this.profile=structuredClone(i),this.onApply(i);const a=Pd(this.storage,this.aircraft,this.bank);return lt("confirm"),this.tip(""),this.syncDraftState(a?p("m0030"):p("m0031")),!0}discard(){this.resetDrafts(),this.message("")}syncDraftState(e){const t=this.isDirty();this.saveButton.disabled=!t,this.saveButton.textContent=t?p("m0032"):p("m0027"),e!==void 0?this.message(e):this.message(t?p("m0033"):"")}bindMeters(){for(const e of this.dialog.querySelectorAll(".tuning-range")){const t=Number(e.dataset.step);e.addEventListener("input",()=>{const i=Number(e.min),a=Number(e.max),s=i+Math.round((e.valueAsNumber-i)/t)*t;e.value=String(Number(Math.max(i,Math.min(a,s)).toFixed(8))),this.paintMeter(e)},{capture:!0}),e.onkeydown=i=>{const a=Number(e.min),s=Number(e.max),r={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-10,PageUp:10};!(i.key in r)&&i.key!=="Home"&&i.key!=="End"||(i.preventDefault(),e.value=String(i.key==="Home"?a:i.key==="End"?s:e.valueAsNumber+r[i.key]*t),e.dispatchEvent(new Event("input",{bubbles:!0})))}}for(const e of this.dialog.querySelectorAll(".fbl-table,.rates-table")){let t=null;const i=()=>{var s,r;const a=t??((s=e.querySelector(".tuning-range:focus-visible"))==null?void 0:s.closest("td"));for(const o of e.querySelectorAll("th"))o.classList.remove("is-active");for(const o of e.querySelectorAll(".is-active"))o.classList.remove("is-active");e.classList.contains("rates-table")&&this.rateCurves.select(((r=a==null?void 0:a.parentElement)==null?void 0:r.dataset.axis)??"roll"),a&&(a.classList.add("is-active"),a.parentElement.querySelector("th").classList.add("is-active"),e.tHead.rows[0].cells[a.cellIndex].classList.add("is-active"))};e.onpointerover=a=>{t=a.target.closest("td"),i()},e.onpointerleave=()=>{t=null,i()},e.addEventListener("focusin",i),e.addEventListener("focusout",()=>queueMicrotask(i))}}paintMeter(e){const t=(e.valueAsNumber-Number(e.min))/(Number(e.max)-Number(e.min)),a=e.id==="aircraft-governorStrength"&&e.valueAsNumber>=100?"Infinity":e.value+(e.dataset.unit??"");e.setAttribute("aria-valuetext",a);for(const s of e.parentElement.querySelectorAll(".meter-readout > span"))s.textContent=a;e.parentElement.style.setProperty("--fill",`${100*t}%`)}savedTune(e){const t=this.sessionBanks.get(e.manifest.id);return t?structuredClone(t.slots[t.active]):Do(this.storage,e)}setAircraft(e,t,i=null){this.sessionBanks.set(this.aircraft.manifest.id,this.bank),this.aircraft=e,this.profile=structuredClone(t),this.liveryId=i,this.bank=this.sessionBanks.get(e.manifest.id)??Cd(this.storage,e,t),this.resetDrafts(),this.message("")}setLivery(e){this.liveryId=e;const t=this.dialog.querySelector("#aircraft-model-label");if(!t)return;const[i,a]=vd(this.aircraft,this.liveryId);t.style.setProperty("--livery-a",i),t.style.setProperty("--livery-b",a)}selectRadioProfile(e){if(!this.bank.slots[e]||this.bank.active===e&&this.drafts.active===e)return!1;if(this.dialog.open){const t=this.readDraft();Ad(t,this.aircraft.performance.motor.rpmRange)&&(this.drafts.slots[this.drafts.active]=t)}return this.bank.active=e,this.drafts.active=e,this.profile=structuredClone(this.bank.slots[e]),this.onApply(this.profile),Pd(this.storage,this.aircraft,this.bank),this.dialog.open&&(this.fill(this.drafts.slots[e]),this.syncDraftState(),lt("select")),!0}updateInput(e){this.dialog.open&&this.dialog.dataset.activeTab==="rates"&&this.rateCurves.updateInput(e)}selectTab(e){this.dialog.dataset.activeTab=e,this.tip();for(const[t]of Gi){const i=t===e,a=this.dialog.querySelector(`#tab-${t}`);a.setAttribute("aria-selected",String(i)),a.tabIndex=i?0:-1,this.dialog.querySelector(`#panel-${t}`).hidden=!i}this.alignProfileBadge(!0)}alignProfileBadge(e){const t=this.dialog.querySelector(".profile-switch"),i=this.dialog.querySelector(`#tab-${Gi[0][0]}`),a=this.dialog.querySelector(`#tab-${this.dialog.dataset.activeTab??Gi[0][0]}`);if(!t||!i||!a)return;const s=Math.max(0,a.offsetLeft-i.offsetLeft);e?t.style.setProperty("--profile-x",`${s}px`):(t.style.transition="none",t.style.setProperty("--profile-x",`${s}px`),t.offsetWidth,t.style.transition="")}readRates(){const e=this.drafts.slots[this.drafts.active].rates,t=this.value("aircraft-cyclic"),i=this.value("aircraft-yaw"),a={cyclic:t,yaw:i,expo:this.value("aircraft-expo")/100,pitchMax:this.value("aircraft-pitchMax"),pitchExpo:this.value("aircraft-pitchExpo")/100,yawExpo:this.value("aircraft-yawExpo")/100,collectiveExpo:this.value("aircraft-collectiveExpo")/100,curve:e.curve??"cubic"};return a.curve==="actual"&&(a.centerCyclic=Math.min(t,e.centerCyclic??200),a.centerYaw=Math.min(i,e.centerYaw??280)),a}resetDrafts(){this.drafts=structuredClone(this.bank),this.fill(this.drafts.slots[this.drafts.active]),this.syncDraftState("")}readDraft(){const e=this.drafts.slots[this.drafts.active],t=this.value("aircraft-governorStrength"),i=e.governorStrength===void 0&&t===this.aircraft.performance.motor.torquePercent;return{rpm:this.value("aircraft-rpm"),...i?{}:{governorStrength:t},pitch:this.value("aircraft-pitch"),rates:this.readRates(),fbl:this.readFbl()}}readFbl(){const e=mo(this.drafts.slots[this.drafts.active].fbl);for(const t of go)for(const i of ka)e[t][i]=this.value(`fbl-${t}-${i}`);return e}field(e){return this.dialog.querySelector(`#${e}`)}value(e){return this.field(e).valueAsNumber}fillFbl(e){for(const t of go)for(const i of ka)this.field(`fbl-${t}-${i}`).value=String(e[t][i]);for(const t of this.dialog.querySelectorAll(".tuning-range[id^=fbl-]"))this.paintMeter(t)}fill(e=this.profile){const t=this.field("aircraft-rpm"),i=this.aircraft.performance.motor.rpmRange;t.min=String(i.min),t.max=String(i.max),this.dialog.querySelector("[data-profile-name]").textContent="Profile "+(this.drafts.active+1),this.field("aircraft-governorStrength").value=String(e.governorStrength??this.aircraft.performance.motor.torquePercent);for(const o of["rpm","pitch"])this.field(`aircraft-${o}`).value=String(e[o]);const a=this.dialog.querySelector("#aircraft-model-label");a.textContent=zs(this.aircraft);const[s,r]=vd(this.aircraft,this.liveryId);if(a.style.setProperty("--livery-a",s),a.style.setProperty("--livery-b",r),!this.portraitFallbackImg.hidden){const o="/ftr-ipad-9x4k2/FlighTR/"+Hs(this.aircraft);this.portraitFallbackImg.getAttribute("src")!==o&&(this.portraitFallbackImg.src=o)}this.field("aircraft-cyclic").value=String(e.rates.cyclic),this.field("aircraft-yaw").value=String(e.rates.yaw),this.field("aircraft-expo").value=String(Number((e.rates.expo*100).toFixed(8))),this.field("aircraft-pitchMax").value=String(e.rates.pitchMax??e.rates.cyclic);for(const[o,c]of[["pitchExpo",e.rates.pitchExpo??e.rates.expo],["yawExpo",e.rates.yawExpo??e.rates.expo],["collectiveExpo",e.rates.collectiveExpo??0]])this.field("aircraft-"+o).value=String(Number((c*100).toFixed(8)));for(const o of this.dialog.querySelectorAll(".tuning-range[id^=aircraft-]"))this.paintMeter(o);this.fillFbl(e.fbl),this.updateRateCurves()}updateRateCurves(){const e=this.readRates(),t=this.field("aircraft-pitch");this.rateCurves.update(t.validity.valid&&hm(e)?{rates:e,pitch:t.valueAsNumber}:null)}tip(e=""){const t=this.dialog.querySelector("#aircraft-tip");if(!e){t.textContent="";return}const i={p:p("m0034"),i:p("m0035"),d:p("m0036"),ff:p("m0037")},a={"aircraft-rpm":p("m0038"),"aircraft-governorStrength":p("m0039"),"aircraft-pitch":p("m0040"),"aircraft-cyclic":p("m0041"),"aircraft-pitchMax":p("m0042"),"aircraft-yaw":p("m0043"),"rates-col-max":p("m0044"),"rates-col-expo":p("m0045"),"rates-row-axis":p("m0046"),"fbl-row-axis":p("m0047"),"profile-switch":p("m0048"),"rates-curves":p("m0049"),"aircraft-select":p("m0050"),"aircraft-defaults":p("m0051"),"tab-flight":p("m0052"),"tab-rates":p("m0053")};if(e in a){t.textContent=a[e];return}if(e.toLowerCase().includes("expo")){t.textContent=a["rates-col-expo"];return}t.textContent=i[e.split("-")[2]]??""}message(e,t=!1){const i=this.dialog.querySelector("#aircraft-message");i.textContent=e,i.classList.toggle("error",t)}}const qu="roto.field.selected.v1";function d1(n){try{return an.find(e=>e.field.id===(n==null?void 0:n.getItem(qu)))??Ft}catch{return Ft}}function h1(n,e){try{return n?(n.setItem(qu,e.field.id),!0):!1}catch{return!1}}async function u1(n,e){const t=async i=>{try{return await e(i)}catch{return!1}};return await t(n)?{map:n,ok:!0,fallback:!1}:n===Ft?{map:Ft,ok:!1,fallback:!1}:{map:Ft,ok:await t(Ft),fallback:!0}}const f1=n=>n.kind==="procedural"?"3D":"Skybox",p1=n=>`${(n>0?Math.max(.1,n/1e6):0).toFixed(1)}MB`;function m1(n,e){const t=f1(n),i=e.downloading?p("m0111",{v0:e.progress??0}):e.switching?p("m0112"):e.loading?p("m0113"):e.errorMessage?e.errorMessage:n===Ft?p("field.status.default"):n.kind==="procedural"||e.cached?p("field.status.downloaded"):p("field.status.notDownloaded",{v0:p1(Ts(n))});return`${t} - ${i}`}class g1{constructor(e,t,i,a=Ft){f(this,"dialog");f(this,"active",Ft.field.id);f(this,"initialLoading",!0);f(this,"initialFailed",!1);f(this,"switching","");f(this,"states",new Map(an.map(e=>[e.field.id,{cached:e.kind==="procedural",downloading:!1,progress:0,message:"",error:!1}])));f(this,"assets");f(this,"onSelect");f(this,"onOpen");this.assets=e,this.onSelect=t,this.onOpen=i,this.active=a.field.id;const s=this.dialog=document.createElement("dialog");s.id="field-dialog",s.setAttribute("aria-labelledby","field-title"),s.innerHTML=`
      <header class="dialog-head"><div><small>${p("m0106")}</small><h2 id="field-title">Airfield</h2></div><button type="button" class="dialog-back" aria-label="${p("m0055")}">${p("m0056")}</button></header>
      <div class="field-body">
      <div class="field-list">${an.map((r,o)=>`
        <article class="field-card" data-map="${r.field.id}" aria-labelledby="field-name-${o}">
          <div class="field-thumbnail">
            <span class="field-thumbnail-fallback" aria-hidden="true">${p("m0103")}</span>
            <img data-src="${_y(r,"/ftr-ipad-9x4k2/FlighTR/")}" width="${r.thumbnail.width}" height="${r.thumbnail.height}" alt="${p("m0104",{v5:r.field.name})}" loading="lazy" decoding="async">
          </div>
          <div class="field-card-content">
            <div class="field-card-heading"><h3 id="field-name-${o}">${r.field.name}</h3></div>
            <p class="field-state" id="field-state-${o}" role="status"></p>
          </div>
          <button type="button" class="field-cover-button" aria-describedby="field-state-${o}"></button>
          <progress max="100" value="0" aria-label="${p("m0105",{v9:r.field.name})}" hidden></progress>
        </article>`).join("")}</div>
      </div>`,document.body.append(s),s.querySelector(".dialog-head button").onclick=()=>s.close(),an.forEach(r=>{this.card(r).querySelector(".field-cover-button").onclick=()=>{this.act(r)};const o=this.card(r).querySelector("img");o.onerror=()=>{o.hidden=!0,this.card(r).querySelector(".field-thumbnail-fallback").textContent=p("m0107")},this.render(r)})}open(){this.onOpen(),this.dialog.showModal(),this.dialog.querySelectorAll("img[data-src]").forEach(e=>{e.src=e.dataset.src,delete e.dataset.src}),this.refresh()}async loadedInitial(e,t){this.active=e.field.id,this.initialLoading=!1,this.initialFailed=!t,await this.refresh()}async refresh(){await Promise.all(an.map(async e=>{this.states.get(e.field.id).cached=await this.assets.isCached(e),this.render(e)}))}card(e){return this.dialog.querySelector(`[data-map="${e.field.id}"]`)}render(e){const t=this.states.get(e.field.id),i=this.card(e),a=this.active===e.field.id&&!this.initialFailed,s=i.querySelector(".field-cover-button"),r=i.querySelector(".field-state"),o=this.switching===e.field.id,c=e.field.id===this.active&&this.initialLoading;i.classList.toggle("is-active",a),r.classList.toggle("error",t.error);const l=t.downloading?p("m0111",{v0:t.progress}):o?p("m0112"):c?p("m0113"):a?p("m0114"):t.cached||e===Ft?p("m0115"):t.error?p("m0116"):p("m0117");r.textContent=m1(e,{cached:t.cached,downloading:t.downloading,progress:t.progress,switching:o,loading:c,errorMessage:t.error?t.message:""}),s.setAttribute("aria-label",`${i.querySelector("h3").textContent} · ${l}`),s.setAttribute("aria-pressed",String(a)),s.setAttribute("aria-busy",String(t.downloading||o||c)),s.disabled=t.downloading||!!this.switching||this.initialLoading||a;const d=i.querySelector("progress");d.hidden=!t.downloading,d.value=t.progress}async act(e){const t=this.states.get(e.field.id);if(!(t.downloading||this.switching||this.initialLoading||this.active===e.field.id&&!this.initialFailed)){if(t.error=!1,t.message="",e!==Ft&&!t.cached){t.downloading=!0,t.progress=0,this.render(e);try{await this.assets.download(e,(i,a)=>{t.progress=a>0?Math.floor(i/a*100):0,this.render(e)}),t.cached=!0,t.message="",lt("confirm")}catch(i){t.error=!0,t.message=i.message,lt("error")}finally{t.downloading=!1,this.render(e)}return}this.switching=e.field.id,an.forEach(i=>this.render(i));try{if(e!==Ft&&!await this.assets.isCached(e))throw new Error(p("m0119"));await this.onSelect(e);for(const i of this.states.values())!i.downloading&&!i.error&&(i.message="");this.active=e.field.id,this.initialFailed=!1,t.message="",lt("confirm")}catch(i){t.error=!0,t.message=i.message,lt("error")}finally{this.switching="",await this.refresh()}}}}class b1{constructor(e,t,i,a=null){f(this,"dialog");f(this,"onOpen");this.onOpen=t;const s=this.dialog=document.createElement("dialog");s.id="welcome-dialog",s.setAttribute("aria-labelledby","welcome-title");const r=!e.firstRun;s.classList.toggle("release-update",r);const o=$a(),c=`<section class="release-notes" aria-labelledby="release-title"><div><h3 id="release-title">${p("m0421")}</h3><span>v${Nn.notesVersion} · <time datetime="${Nn.date}">${Nn.date}</time></span></div><ul></ul></section>`,l=`<ol class="welcome-steps">
      <li><span>01</span><div><strong>${p("m0422")}</strong><p>${p("m0423")}</p></div></li>
      <li><span>02</span><div><strong>${p("m0424")}</strong><p>${p("m0425")}</p></div></li>
      <li><span>03</span><div><strong>${p("m0426")}</strong><p>${p("m0427")}</p></div></li>
    </ol>`,d=r?"":`<div class="welcome-lang-box"><div class="welcome-languages" role="group" aria-label="${p("language.title")}">${Qd.map(g=>`<button type="button" class="welcome-lang" data-locale="${g.id}" lang="${g.id}" data-ui-sound="select" aria-pressed="${g.id===o}">${tu(g,!0)}</button>`).join("")}</div><span class="welcome-lang-status" role="status" aria-live="polite"></span></div>`,h="/ftr-ipad-9x4k2/FlighTR/ui/welcome-hero.webp";s.innerHTML=`
      <div class="welcome-layout">
        <figure class="welcome-art" aria-hidden="true">
          <img src="${h}" width="1600" height="572" alt="" decoding="async">
        </figure>
        <div class="welcome-main">
          <header class="dialog-head"><div><h2 id="welcome-title">${r?p("m0428",{v0:Nn.notesVersion}):p("m0429")}</h2></div><button type="button" class="dialog-back" aria-label="${p("m0055")}">${p("m0056")}</button></header>
          <div class="welcome-body"><p class="welcome-lead">${r?p("m0430"):`${p("m0431")}<br>${p("m0432")} <b>${p("m0433")}</b>`}</p>
            ${r?c:l+c}
          </div>
          <footer class="dialog-footer">${d}<button id="gp-help-controller" class="text-button welcome-controller">${r?p("m0422"):p("m0434")}</button><button class="primary welcome-start" autofocus>${r?p("m0435"):p("m0436")} <span aria-hidden="true">↗</span></button></footer>
        </div>
      </div>`;const u=s.querySelector(".release-notes ul");for(const g of Nn.features){const b=document.createElement("li"),E=g.search(/：|: /);if(E>=0){const T=document.createElement("strong");T.textContent=g.slice(0,E+1),b.append(T,document.createTextNode(g.slice(E+1)))}else b.textContent=g;u.append(b)}const m=[...s.querySelectorAll(".welcome-lang")],v=s.querySelector(".welcome-lang-status");let _=!1;for(const g of m)g.onclick=async()=>{const b=g.dataset.locale;if(!(_||!eh(b)||b===o)){_=!0;for(const E of m)E.disabled=!0;v&&(v.textContent=p("language.loading"));try{if(await th(b),!ih(a,b)){v&&(v.textContent=p("language.storage"));return}window.location.reload()}catch{v&&(v.textContent=p("language.failed"))}finally{_=!1;for(const E of m)E.disabled=!1}}};document.body.append(s),s.querySelector(".dialog-head button").onclick=()=>s.close(),s.querySelector(".welcome-start").onclick=()=>s.close("flight"),s.querySelector(".welcome-controller").onclick=()=>{s.close(),i()},s.addEventListener("close",()=>e.complete())}open(){this.onOpen(),this.dialog.showModal()}}const v1={soundEnabled:!0,volume:40,channelVolumes:{motor:87,gear:65,belt:55,main:120,tail:115},enabled:{motor:!0,gear:!0,belt:!0,main:!0,tail:!0},mainTransients:!0,mainImpact:88,mainCrisp:62,transients:!0,impact:100,dynamic:39,pitchShift:.6,tailBurstPitch:-1.5,tailVoice:"hybrid",tailDecay:.2,mainDirectivity:100},x1={profile:v1},Ud=["motor","gear","belt","main","tail"],y1=()=>structuredClone(x1.profile),S1="rotor-worklet.js?v=22";function Yr(n){const e=Number.isFinite(n)?Math.max(0,Math.min(1,n)):0,t=Math.sqrt(e),i=.92*t;return{pitch:2**(-5*e/12),cutoff:18e3*(700/18e3)**t,dry:1-i,wet:i}}function Od(n,e,t){const i=Math.max(0,n.rotorSpeed*30/Math.PI),a=z(Math.hypot(n.collective,n.cyclicPitch*.24)/Ct(12),0,1),s=Math.sqrt(a),r=sn(n.rotorSpeed,e),o=r>1e-4?-n.tailForce/r:0,c=r>1e-4?n.mainRotorTorque/(e.tailArm*r):0,l=z(n.rotorChoke??0,0,1),d=ts(n.attitude),h=Ze(d,n.velocity),u=ge(Math.sin(n.discPitch),1,Math.sin(n.discRoll)),m=si(u),v=m>1e-9?St(u,1/m):ge(0,1,0),_=nn(h,v),g=Math.sqrt(Math.max(0,nn(h,h)-_*_)),b=Math.max(.5,e.motor.maxTorque*z(e.motor.torquePercent,10,100)/50),E=z(Math.max(0,n.motorTorque)/b,0,1.4),T=z(Math.abs(n.mainRotorTorque)/b,0,1.4),x=n,y=Number.isFinite(x.rotorSeparation)?z(x.rotorSeparation,0,1):n.rotorSpeed>30?z(gu(n.rotorSpeed,n.collective,n.cyclicPitch,_,n.inflow,e),0,1):0,S=Number.isFinite(x.wakeTurbulence)?z(x.wakeTurbulence,0,1):0;let A=Number.isFinite(n.bladeScrape)?z(n.bladeScrape,0,1):0,w=Number.isFinite(n.bladeScrapeSteepness)?z(n.bladeScrapeSteepness,0,1):0,R=Number.isFinite(n.tailScrape)?z(n.tailScrape,0,1):0;if(!Number.isFinite(n.bladeScrape)&&n.rotorSpeed>20){const I=e.geometry,N=e.centerOfMass,O=Ye(n.position,Ze(n.attitude,ge(-N.x,I.headHeight-N.y,-N.z))),L=Ze(n.attitude,ge(0,1,0)),B=Math.hypot(L.x,L.z),q=O.y-I.mainRadius*B,$=z((-L.y-.65)/.27,0,1),ne=.035*$*$*(3-2*$),k=B>1e-4?I.mainRadius*L.y/B:0,ae=((t==null?void 0:t(O.x+L.x*k,O.z+L.z*k))??ai.groundY)+ne-q,me=z((n.rotorSpeed-20)/140,0,1);ae>0&&(A=z(ae/(Math.min(.068,Math.max(.035,.085*I.mainRadius))+.03*$*$*(3-2*$)+ne),0,1)*me,w=z(B,0,1));const le=Ze(n.attitude,ge(0,0,1)),ze=Ye(n.position,Ze(n.attitude,ge(-I.tailArm-N.x,I.tailHeight-N.y,I.tailOffsetZ-N.z))),Xe=Math.sqrt(Math.max(0,1-le.y*le.y)),Re=(t==null?void 0:t(ze.x,ze.z))??ai.groundY,Y=(n.grounded?jo(n.position,n.attitude,Re,I,N):Re)-(ze.y-I.tailRadius*Xe);Y>0&&(R=z(Y/Math.max(.06,I.tailRadius*.45),0,1)*me)}const P=Number.isFinite(n.skidImpact)?z(n.skidImpact,0,1):0;return{rpm:i,load:s,pitchLoad:a,yaw:z((o-c)/.2,-1,1),yawRate:-n.rates.y,tailDrive:z(o/.2,-1.5,1.5),tailRatio:e.tailRatio,choke:l,bladeScrape:A,bladeScrapeSteepness:w,tailScrape:R,tailDamage:Number.isFinite(n.tailDamage)?z(n.tailDamage,0,1):0,skidImpact:P,collective:n.collective,cyclicPitch:n.cyclicPitch,discRoll:n.discRoll,discPitch:n.discPitch,rollRate:n.rates.x,pitchRate:n.rates.z,cyclicGain:e.rotor.maxCyclicPitch/Math.max(e.rotor.maxDiscTilt,1e-4),inflow:n.inflow,axialAir:_,inplaneAir:g,motorLoad:E,gearLoad:T,tailTravel:z(o,-1.3,1.3),tailTrim:z(c,-1.3,1.3),separation:y,wakeTurbulence:S,rotorRadius:Math.abs(e.rotor.radius-.6205)<.005?.785:e.rotor.radius,tailRadius:Math.abs(e.rotor.radius-.6205)<.005?.141:e.geometry.tailRadius,blades:e.rotor.blades,maxPitch:e.rotor.maxPitch}}const w1=9,_1=.55,Jr=n=>Math.min(1.5,w1/Math.max(.5,n));function M1(n,e,t=100){const i=si(n)*si(e),a=i>1e-9?z(Math.abs(nn(n,e))/i,0,1):1;return 1-z(t/100,0,1)*(1-_1)*(1-a**1.5)}function E1(n,e,t,i,a,s=100,r){const o={...n.position},c=a.geometry,l=Ye(o,Ze(n.attitude,ge(-a.centerOfMass.x,c.headHeight-a.centerOfMass.y,-a.centerOfMass.z))),d=Ye(o,Ze(n.attitude,ge(-c.tailArm-a.centerOfMass.x,c.tailHeight-a.centerOfMass.y,c.tailOffsetZ-a.centerOfMass.z))),h=ge(Math.sin(i),1,Math.sin(t)),u=Ze(n.attitude,St(h,1/si(h))),m=b=>Ye(e,St(b,-1)),v={body:si(m(o)),main:si(m(l)),tail:si(m(d))},_=M1(u,m(l),s);let g=1;if(r){const b=Ye(o,St(e,-1)),E=si(b);if(E>.25){const T=nn(r,St(b,1/E));g=z(343/(343+T),.84,1.18)}}return{body:o,main:l,tail:d,normal:u,distances:v,mainFacing:_,doppler:g,gains:{body:Jr(v.body),main:Jr(v.main)*_,tail:Jr(v.tail)}}}function T1(n,e){const t=Math.min(n.length,Math.round(.155*e)),i=new Float32Array(t);let a=0,s=0,r=0,o=0;const c=Math.tan(Math.PI*z(50,14,e*.43)/e),l=1/.707,d=1/(1+c*(c+l)),h=c*d,u=c*h,m=1/.75;for(let v=0;v<t;v++){const _=v/e,g=n[v],b=g-s,E=d*a+h*b,T=s+h*a+u*b;a=2*E-a,s=2*T-s;const x=g-l*E-T,y=_<.02?2800:250+2550*Math.exp(-(_-.02)/.015),S=Math.tan(Math.PI*z(y,14,e*.43)/e),A=1/(1+S*(S+m)),w=S*A,R=S*w,P=x-o,I=A*r+w*P,N=o+w*r+R*P;r=2*I-r,o=2*N-o;const O=Math.min(1,_/.002),L=_<.07?1:Math.max(0,Math.cos((_-.07)/.085*Math.PI*.5))**1.6;i[v]=N*O*L}return i}const tn=(n,e,t)=>{const i=z((t-n)/(e-n),0,1);return i*i*(3-2*i)},A1=(n,e)=>{const t=z((n-1.25)/15,0,1),i=tn(26,780,e);return{severity:z(Math.pow(t,.56)*(.28+.72*Math.pow(i,.65)),0,1),snap:i}};function Wu(n,e=0,t=0,i=0){const a=Math.max(.18,n.maxPitch??Ct(12)),s=n.collective!==void 0?n.collective/a:n.pitchLoad,r=tn(.5,.83,Math.abs(s)),o=Math.max(n.rpm*Math.PI/30*.75*(n.rotorRadius??.785),25),c=Math.atan2((n.axialAir??0)+(n.inflow??0),o),l=Math.max((n.cyclicPitch??0)*.68,Math.hypot(n.discRoll??0,n.discPitch??0)*1.18),d=Math.abs((n.collective??0)-c)+l,h=tn(Ct(10.8),Ct(15.8),d),u=z((n.separation??0)*.68,0,1),m=z(r*(.55+.45*Math.max(h,u*.95)),0,1);let v;if(t>0||e>0||i>0){const _=tn(Ct(3800),Ct(11500),t),g=tn(Ct(48),Ct(155),e),b=tn(Ct(2200),Ct(5800),i);v=z(_*(.5+.5*Math.max(g,b))+.32*b*g,0,1)}else v=tn(Ct(8.8),Ct(12.5),n.cyclicPitch??0)*Math.max(h,u);return z(m*v,0,1)}const $u=Ct(3250);function R1(n,e){const t=z((Math.abs(n)-$u)/Ct(13500),0,1),i=tn(Ct(65),Ct(270),Math.abs(e));return Math.pow(t,.5)*Math.pow(i,.55)}class C1{constructor(){f(this,"stage",0);f(this,"position",0);f(this,"velocity",0);f(this,"active",!1);f(this,"quiet",0);f(this,"colStage",0);f(this,"colPos",0);f(this,"colVel",0);f(this,"colDirActive",0);f(this,"colQuiet",0);f(this,"strokeDir",0);f(this,"strokeOrigin",0);f(this,"peakStrokeAccel",0);f(this,"cycR1",0);f(this,"cycR2",0);f(this,"cycRV",0);f(this,"cycP1",0);f(this,"cycP2",0);f(this,"cycPV",0);f(this,"lastRollRate",0);f(this,"lastPitchRate",0);f(this,"bodyAngAcc",0);f(this,"cycVelEnv",0);f(this,"cycAccEnv",0);f(this,"bodyAccEnv",0);f(this,"cycSnapActive",!1);f(this,"cycQuiet",0);f(this,"lastHit",-10);f(this,"pending",null);f(this,"lastYawRate",0);f(this,"tailAcceleration",0);f(this,"tailSign",0);f(this,"tailQuiet",0);f(this,"lastTail",-10);f(this,"tailPending",null);f(this,"time",0);f(this,"initialized",!1);f(this,"swashSpeed",0)}reset(e){this.stage=this.position=(e==null?void 0:e.pitchLoad)??0,this.velocity=0,this.active=!1,this.quiet=0;const t=(e==null?void 0:e.collective)!==void 0?e.collective/Math.max(.18,e.maxPitch??Ct(12)):0;this.colStage=this.colPos=t,this.colVel=0,this.colDirActive=0,this.colQuiet=0,this.strokeDir=0,this.strokeOrigin=t,this.peakStrokeAccel=0;const i=(e==null?void 0:e.cyclicGain)??4/3;this.cycR1=this.cycR2=((e==null?void 0:e.discRoll)??0)*i,this.cycRV=0,this.cycP1=this.cycP2=((e==null?void 0:e.discPitch)??0)*i,this.cycPV=0,this.lastRollRate=(e==null?void 0:e.rollRate)??0,this.lastPitchRate=(e==null?void 0:e.pitchRate)??0,this.bodyAngAcc=0,this.cycVelEnv=0,this.cycAccEnv=0,this.bodyAccEnv=0,this.cycSnapActive=!1,this.cycQuiet=0,this.swashSpeed=0,this.pending=null,this.lastHit=-10,this.time=0,this.lastYawRate=(e==null?void 0:e.yawRate)??0,this.tailAcceleration=0,this.tailPending=null,this.tailSign=0,this.tailQuiet=0,this.lastTail=-10,this.initialized=!!e}step(e,t){if(!this.initialized||!(t>0&&t<=.1)||e.rpm<600)return this.reset(e),[];this.time+=t;const i=[],a=1-Math.exp(-t/.014),s=1-Math.exp(-t/.018);let r=0,o=0;if(e.discRoll!==void 0&&e.discPitch!==void 0){const w=e.cyclicGain??1.3333333333333333,R=this.cycR2,P=this.cycRV,I=this.cycP2,N=this.cycPV;this.cycR1+=(e.discRoll*w-this.cycR1)*a,this.cycR2+=(this.cycR1-this.cycR2)*s,this.cycP1+=(e.discPitch*w-this.cycP1)*a,this.cycP2+=(this.cycP1-this.cycP2)*s,this.cycRV=(this.cycR2-R)/t,this.cycPV=(this.cycP2-I)/t;const O=(this.cycRV-P)/t,L=(this.cycPV-N)/t;r=Math.hypot(this.cycRV,this.cycPV),o=Math.hypot(O,L),o<Ct(2800)&&r<Ct(48)?(this.cycQuiet+=t,this.cycQuiet>.045&&(this.cycSnapActive=!1)):this.cycQuiet=0}if(e.rollRate!==void 0&&e.pitchRate!==void 0){const w=Math.hypot((e.rollRate-this.lastRollRate)/t,(e.pitchRate-this.lastPitchRate)/t);this.lastRollRate=e.rollRate,this.lastPitchRate=e.pitchRate,this.bodyAngAcc+=(w-this.bodyAngAcc)*a}const c=Math.exp(-t/.045);this.cycVelEnv=Math.max(r,this.cycVelEnv*c),this.cycAccEnv=Math.max(o,this.cycAccEnv*c),this.bodyAccEnv=Math.max(this.bodyAngAcc,this.bodyAccEnv*c);const l=this.position,d=this.velocity;this.stage+=(e.pitchLoad-this.stage)*(1-Math.exp(-t/.022)),this.position+=(this.stage-this.position)*(1-Math.exp(-t/.028));const h=(this.position-l)/t,u=(h-d)/t;this.velocity=h;const m=e.collective!==void 0?Wu(e,this.cycVelEnv,this.cycAccEnv,this.bodyAccEnv):1;let v=0,_=0,g=!1,b=!1,E=h,T=u;if(e.collective!==void 0){const w=Math.max(.18,e.maxPitch??Ct(12)),R=e.collective/w,P=this.colPos,I=this.colVel;this.colStage+=(R-this.colStage)*a,this.colPos+=(this.colStage-this.colPos)*s;const N=(this.colPos-P)/t,O=(N-I)/t;this.colVel=N;const L=Math.abs(N),B=Math.sign(N),q=r/w,$=o/w;this.swashSpeed=Math.hypot(L*w,r*.45),L<.45?(this.colQuiet+=t,this.colQuiet>.045&&(this.colDirActive=0,this.strokeDir=0,this.strokeOrigin=this.colPos,this.peakStrokeAccel=0)):(this.colQuiet=0,B!==this.strokeDir&&(this.strokeDir=B,this.strokeOrigin=P,this.peakStrokeAccel=0,this.colDirActive!==0&&B!==this.colDirActive&&(this.colDirActive=0)),this.peakStrokeAccel=Math.max(this.peakStrokeAccel,O*B));const ne=(this.colPos-this.strokeOrigin)*B,k=this.colPos*N>0&&Math.abs(this.colPos)>.28,re=.58+.42*tn(.28,.82,Math.max(0,ne)),ae=L*re,me=this.peakStrokeAccel*re,le=m>.3?q*.9:0,ze=m>.3?$*.95:0;E=Math.max(ae,le),T=Math.max(me,ze),k&&ne>.28&&L>3.2&&this.peakStrokeAccel>38&&this.colDirActive!==B&&(v=Math.max(ae,le),_=Math.max(me,ze),g=!0),m>.4&&(o>Ct(7400)||this.bodyAngAcc>Ct(3200))&&!this.cycSnapActive&&(v=Math.max(v,q*.9,ae),_=Math.max(_,$*.95,me),b=!0)}else h>.8&&u>9&&!this.active&&(v=h,_=u);if(v>0&&!this.pending&&this.time-this.lastHit>.11&&(this.pending={start:this.time,rate:v,acceleration:_,smack:m},g&&(this.colDirActive=Math.sign(this.colVel)),b&&(this.cycSnapActive=!0)),this.pending&&(this.pending.smack=Math.max(this.pending.smack,m),this.pending.rate=Math.max(this.pending.rate,E),this.pending.acceleration=Math.max(this.pending.acceleration,T),g&&!this.colDirActive&&(this.colDirActive=Math.sign(this.colVel)),b&&(this.cycSnapActive=!0),this.time-this.pending.start>=.02)){const w=e.collective!==void 0?{layer:"main",rate:this.pending.rate,acceleration:this.pending.acceleration,smack:this.pending.smack}:{layer:"main",rate:this.pending.rate,acceleration:this.pending.acceleration};i.push(w),this.active=!0,this.lastHit=this.time,this.pending=null}this.quiet=h<.2?this.quiet+t:0,this.quiet>.045&&(this.active=!1);const x=this.lastYawRate,y=(e.yawRate-x)/t;this.lastYawRate=e.yawRate,this.tailAcceleration+=(y-this.tailAcceleration)*(1-Math.exp(-t/.01));const S=Math.abs(this.tailAcceleration),A=Math.sign(this.tailAcceleration);if(S<Ct(700)?(this.tailQuiet+=t,this.tailQuiet>.03&&(this.tailSign=0)):this.tailQuiet=0,!this.tailPending&&S>$u&&(this.tailSign===0||A!==this.tailSign)&&this.time-this.lastTail>.095&&(this.tailPending={start:this.time,origin:x,sign:A,acceleration:S,speedChange:0},this.tailSign=A),this.tailPending){const w=this.tailPending;if(w.acceleration=Math.max(w.acceleration,this.tailAcceleration*w.sign),w.speedChange=Math.max(w.speedChange,(e.yawRate-w.origin)*w.sign),this.time-w.start>=.044){const R=R1(w.acceleration,w.speedChange);R>=.025&&(i.push({layer:"tail",strength:R,rising:w.sign>0}),this.lastTail=this.time),this.tailPending=null}}return i}}const Bd=6.5,P1=60,L1=1.15*qa,Zr=(n,e,t)=>{const i=z((t-n)/(e-n),0,1);return i*i*(3-2*i)};class D1{constructor(e,t,i){f(this,"heightAt");f(this,"onFlightEvent");f(this,"ctx");f(this,"master");f(this,"trainingFilter");f(this,"trainingPenalty",0);f(this,"fallbackBus");f(this,"layers");f(this,"buses");f(this,"worklet");f(this,"workletParams");f(this,"workletPromise");f(this,"needsWorkletReset",!1);f(this,"pendingPunchSync",!1);f(this,"debugTune");f(this,"pendingTuneSync",!1);f(this,"mainBuffer");f(this,"cleanMainBuffer");f(this,"cleanPunchSamples");f(this,"tailBuffer");f(this,"samplesPromise");f(this,"loadAbort",new AbortController);f(this,"targets",new WeakMap);f(this,"continuous",[]);f(this,"bursts",new Set);f(this,"motion",new C1);f(this,"point",{rpm:0,load:0,pitchLoad:0,yaw:0,yawRate:0,tailDrive:0,tailRatio:80/19,collective:0,cyclicPitch:0,inflow:0,axialAir:0,inplaneAir:0,motorLoad:0,gearLoad:0,tailTravel:0,tailTrim:0,separation:0,wakeTurbulence:0,rotorRadius:.785,tailRadius:.141,blades:2});f(this,"geometry");f(this,"profile");f(this,"paused",!1);f(this,"background",!1);f(this,"disposed",!1);f(this,"failed",!1);f(this,"lastControlTick",-1);f(this,"monitoring",!1);f(this,"automationUpdates",0);f(this,"sleepTimer");f(this,"lastMainCount",0);f(this,"lastTailCount",0);f(this,"lastSkidImpact",0);f(this,"skidCooldown",0);f(this,"error","");f(this,"assetBase");f(this,"session");this.profile=structuredClone(e),this.assetBase=t,this.session=i}setMonitoring(e){this.monitoring=e,this.automationUpdates=0}get diagnostics(){var e,t,i,a;return{context:((e=this.ctx)==null?void 0:e.state)??"locked",engine:this.worklet?"worklet":"native",samplesReady:!!(this.mainBuffer&&this.tailBuffer),error:this.error,contextTime:((t=this.ctx)==null?void 0:t.currentTime)??null,baseLatency:((i=this.ctx)==null?void 0:i.baseLatency)??null,outputLatency:((a=this.ctx)==null?void 0:a.outputLatency)??null,automationUpdates:this.automationUpdates,continuousNodes:this.worklet?1:this.continuous.length,transientNodes:this.bursts.size,paused:this.paused,background:this.background,activeMain:[...this.bursts].filter(s=>s.layer==="main"&&!s.ending).length,activeTail:[...this.bursts].filter(s=>s.layer==="tail"&&!s.ending).length,mainEvents:this.lastMainCount,tailEvents:this.lastTailCount,operatingPoint:{...this.point},geometry:this.geometry,trainingPenalty:this.trainingPenalty,trainingFeedback:Yr(this.trainingPenalty)}}async unlock(){var t;if(this.disposed||!this.profile.soundEnabled||this.background)return;let e=this.ctx;try{if(((t=this.ctx)==null?void 0:t.state)==="closed"&&(this.releaseGraph(),e=void 0),this.failed=!1,!this.ctx){const a=window.AudioContext||window.webkitAudioContext;if(!a){this.error=p("m0440");return}const s=this.ctx=this.session?this.session.acquire(this):new a({latencyHint:"interactive"});e=s,this.build(s),s.onstatechange=()=>this.protect(()=>{this.ctx===s&&(this.lastControlTick=-1,s.state!=="running"?(this.clearBursts(),this.needsWorkletReset=!0):this.targets=new WeakMap)})}this.session&&this.session.acquire(this),clearTimeout(this.sleepTimer);const i=this.ctx;if(i.state!=="running"&&await i.resume(),this.disposed||this.ctx!==i||(this.error="",this.updateSound(),this.lastControlTick=-1,!this.worklet&&!this.workletPromise&&i.audioWorklet&&typeof AudioWorkletNode<"u"&&(this.workletPromise=this.attachWorklet(i)),!this.samplesPromise&&!(this.mainBuffer&&this.tailBuffer)&&(this.samplesPromise=this.loadSamples()),await Promise.all([this.workletPromise,this.samplesPromise]),this.disposed||this.ctx!==i))return;(this.background||!this.profile.soundEnabled)&&this.sleep()}catch(i){!this.disposed&&this.ctx===e&&this.fail(i)}}async attachWorklet(e){try{if(await e.audioWorklet.addModule(`${this.assetBase}${S1}`),this.disposed||this.ctx!==e||!this.buses)return;const t=new AudioWorkletNode(e,"helicopter-rotor-dsp",{numberOfInputs:0,numberOfOutputs:3,outputChannelCount:[1,1,1]});t.connect(this.buses.body.gain,0),t.connect(this.buses.main.gain,1),t.connect(this.buses.tail.gain,2);const i=new Map;if(t.parameters.forEach((a,s)=>i.set(s,a)),this.worklet=t,this.workletParams=i,this.needsWorkletReset=!0,this.pendingPunchSync=!!this.cleanPunchSamples,this.pendingTuneSync=!!this.debugTune,this.fallbackBus)for(const a of Object.values(this.fallbackBus))a.gain.value=0,this.disconnect(a);for(const a of this.continuous){try{a.stop()}catch{}this.disconnect(a)}this.continuous=[],this.clearBursts(),this.targets=new WeakMap,e.state==="running"&&this.updateSound()}catch{this.ctx===e&&(this.workletPromise=void 0)}}async loadSamples(){const e=this.ctx;try{const t=async s=>{const r=await fetch(`${this.assetBase}${s}`,{signal:this.loadAbort.signal});if(!r.ok)throw new Error(p("m0441"));return e.decodeAudioData(await r.arrayBuffer())},[i,a]=await Promise.all([t("main-smack.wav"),t("tail-switch-hybrid.wav")]);if(!this.disposed&&this.ctx===e)if(this.mainBuffer=i,this.tailBuffer=a,typeof i.getChannelData=="function"&&i.length>32){const s=T1(i.getChannelData(0),i.sampleRate||e.sampleRate);this.cleanPunchSamples=s;const r=e.createBuffer(1,s.length,i.sampleRate||e.sampleRate);r.getChannelData(0).set(s),this.cleanMainBuffer=r,this.pendingPunchSync=!0,this.worklet&&e.state==="running"&&this.syncWorkletPunch()}else this.cleanMainBuffer=i}catch(t){!this.disposed&&this.ctx===e&&(this.samplesPromise=void 0,this.error=t instanceof Error?t.message:p("m0442"))}}syncWorkletPunch(){var e;!this.worklet||!this.cleanPunchSamples||((e=this.ctx)==null?void 0:e.state)!=="running"||(this.worklet.port.postMessage({type:"punchBuffer",samples:this.cleanPunchSamples}),this.pendingPunchSync=!1)}setDebugTune(e){this.debugTune=e?{...e}:void 0,this.pendingTuneSync=!0,this.protect(()=>{var t;!this.worklet||((t=this.ctx)==null?void 0:t.state)!=="running"||(this.debugTune?this.worklet.port.postMessage({type:"tune",values:this.debugTune}):this.worklet.port.postMessage({type:"resetTune"}),this.pendingTuneSync=!1)})}setProfile(e){const t=this.profile;this.profile=structuredClone(e),this.protect(()=>{for(const i of["main","tail"])(!e.soundEnabled||!e.enabled[i]||e.channelVolumes[i]===0||(i==="main"?!e.mainTransients:!e.transients||t.tailVoice!==e.tailVoice))&&this.clearBursts(i);if(t.tailDecay!==e.tailDecay)for(const i of this.bursts)i.layer==="tail"&&this.tailRelease(i);this.updateSound(),e.soundEnabled||this.sleep()})}setPaused(e){e!==this.paused&&(this.paused=e,this.reset(),this.protect(()=>this.updateSound()))}setTrainingPenalty(e){this.trainingPenalty=Number.isFinite(e)?z(e,0,1):0}setBackground(e){this.background=e,this.reset(),e?this.protect(()=>this.sleep()):this.ctx&&this.profile.soundEnabled&&this.unlock()}reset(){this.trainingPenalty=0,this.motion.reset(this.point),this.lastSkidImpact=0,this.skidCooldown=0,this.lastControlTick=-1,this.needsWorkletReset=!0,this.protect(()=>{var e;this.clearBursts(),this.worklet&&((e=this.ctx)==null?void 0:e.state)==="running"&&(this.worklet.port.postMessage({type:"reset"}),this.needsWorkletReset=!1)})}observeFlight(e,t,i){var s;this.point=Od(e,t,this.heightAt),this.skidCooldown=Math.max(0,this.skidCooldown-i);const a=this.point.skidImpact??0;a>.08&&a>this.lastSkidImpact+.06&&this.skidCooldown<=0&&(this.skidCooldown=.14,this.protect(()=>{var r;this.worklet&&((r=this.ctx)==null?void 0:r.state)==="running"&&this.profile.soundEnabled&&!this.paused&&!this.background&&this.worklet.port.postMessage({type:"skidThump",strength:a})})),this.lastSkidImpact=a;for(const r of this.motion.step(this.point,i))(s=this.onFlightEvent)==null||s.call(this,r),this.playEvent(r)}playEvent(e){this.protect(()=>{e.layer==="main"?this.mainStrike(e.rate,e.acceleration,e.smack):this.tailStrike(e.strength,e.rising)})}playPilotStrike(){this.protect(()=>{const e=this.ctx;if(!e||e.state!=="running"||!this.profile.soundEnabled||this.background||this.profile.volume<=0)return;const t=e.currentTime,i=Math.min(.95,z(this.profile.volume/100,0,1)*.62*qa),a=e.createGain();a.gain.setValueAtTime(i,t),a.connect(e.destination);const s=e.createWaveShaper(),r=new Float32Array(256);for(let T=0;T<256;T++){const x=T/255*2-1;r[T]=Math.tanh(x*2.4)}s.curve=r,s.connect(a);const o=e.createOscillator(),c=e.createGain();o.type="sawtooth",o.frequency.setValueAtTime(820,t),o.frequency.exponentialRampToValueAtTime(165,t+.085),c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(.55,t+.003),c.gain.exponentialRampToValueAtTime(.001,t+.24),o.connect(c),c.connect(s),o.start(t),o.stop(t+.28);const l=e.createOscillator(),d=e.createGain();l.type="triangle",l.frequency.setValueAtTime(132,t),l.frequency.exponentialRampToValueAtTime(34,t+.65),d.gain.setValueAtTime(.001,t),d.gain.linearRampToValueAtTime(1,t+.004),d.gain.exponentialRampToValueAtTime(.001,t+2.6),l.connect(d),d.connect(s),l.start(t),l.stop(t+2.68);let h=null,u=0;for(const[T,x,y]of[[98,.38,4.2],[147,.3,3.8],[291,.22,3.1],[462,.16,2.2]]){const S=e.createOscillator(),A=e.createGain();S.type="sine",S.frequency.setValueAtTime(T,t),S.frequency.exponentialRampToValueAtTime(T*.965,t+y),A.gain.setValueAtTime(.001,t),A.gain.linearRampToValueAtTime(x,t+.004),A.gain.exponentialRampToValueAtTime(.001,t+y),S.connect(A),A.connect(s),S.start(t),S.stop(t+y+.06),y>=u&&(u=y,h=S)}const m=Math.max(1,Math.floor(e.sampleRate*.32)),v=e.createBuffer(1,m,e.sampleRate),_=v.getChannelData(0);for(let T=0;T<m;T++){const x=T/e.sampleRate,y=.72*Math.exp(-x/.016)+.28*Math.exp(-x/.11);_[T]=(Math.random()*2-1)*y}const g=e.createBufferSource(),b=e.createBiquadFilter(),E=e.createGain();g.buffer=v,b.type="lowpass",b.frequency.setValueAtTime(2200,t),b.frequency.exponentialRampToValueAtTime(340,t+.28),E.gain.setValueAtTime(.75,t),E.gain.exponentialRampToValueAtTime(.001,t+.32),g.connect(b),b.connect(E),E.connect(s),g.start(t),h&&(h.onended=()=>{this.disconnect(s),this.disconnect(a)})})}playGroundCrash(e=1,t=.5){this.protect(()=>{const i=this.ctx;if(!i||i.state!=="running"||!this.profile.soundEnabled||this.background||this.profile.volume<=0)return;const a=i.currentTime,s=i.sampleRate,r=z(e,.25,1.2),o=z(t,0,1),c=z(this.profile.volume/100,0,1)*.185*r*qa,l=i.createGain();l.gain.setValueAtTime(c,a),l.connect(i.destination);const d=.96,h=Math.max(1,Math.floor(s*d)),u=i.createBuffer(1,h,s),m=u.getChannelData(0);let v=0;const _=[[0,1,.055],[.045,.48,.085],[.14+.05*Math.random(),.26,.11],[.32+.08*Math.random(),.12,.12]];for(let me=0;me<h;me++){const le=me/s,ze=Math.random()*2-1;v=v*.965+ze*.26;let Xe=0;for(const[Q,Y,we]of _)if(le>=Q){const Ie=le-Q,be=Ie<.004?Ie/.004:1;Xe+=Y*be*Math.exp(-Ie/we)}const Re=le>d-.15?Math.max(0,(d-le)/.15):1;m[me]=v*Xe*Re}const g=i.createBufferSource(),b=i.createBiquadFilter(),E=i.createGain();g.buffer=u,b.type="lowpass",b.frequency.setValueAtTime(210+70*o,a),b.frequency.exponentialRampToValueAtTime(85,a+.45),b.Q.setValueAtTime(.7,a),E.gain.setValueAtTime(1.02,a),g.connect(b),b.connect(E),E.connect(l),g.start(a);const T=i.createBuffer(1,h,s),x=T.getChannelData(0);let y=0,S=0,A=0;const w=[[0,1,.014],[.015+.006*Math.random(),.85,.02],[.036+.01*Math.random(),.62,.034],[.075+.018*Math.random(),.38,.055],[.18+.05*Math.random(),.2,.045],[.36+.09*Math.random(),.11,.04],[.54+.1*Math.random(),.06,.045]];for(let me=0;me<h;me++){const le=me/s,ze=Math.random()*2-1;y=.997*y+ze*.099,S=.963*S+ze*.296,A=.57*A+ze*.55;const Xe=(y+S+A)*.34+ze*(.35+.25*o);let Re=.24*Math.exp(-le/.24);for(const[we,Ie,be]of w)if(le>=we){const Ve=le-we,tt=Ve<.0015?Ve/.0015:1;Re+=Ie*tt*Math.exp(-Ve/be)}const Q=.72+.28*Math.sin(le*210+Math.sin(le*67)*2.5),Y=le>d-.18?Math.cos((le-(d-.18))/.18*Math.PI*.5):1;x[me]=Xe*Re*Q*Math.max(0,Y)}const R=i.createBufferSource(),P=i.createBiquadFilter(),I=i.createGain();R.buffer=T,P.type="bandpass",P.frequency.setValueAtTime(1450+900*o,a),P.frequency.exponentialRampToValueAtTime(520,a+.75),P.Q.setValueAtTime(.62,a),I.gain.setValueAtTime(1.15,a),R.connect(P),P.connect(I),I.connect(l),R.start(a);const N=.72,O=Math.round(s*N),L=i.createBuffer(1,O,s),B=L.getChannelData(0),q=5+Math.round(3*r),$=[];for(let me=0;me<q;me++){const le=me<q-2,ze=le?me===0?0:.012+me/Math.max(1,q-2)*.14+Math.random()*.022:.22+(me-(q-2))*.15+Math.random()*.09;$.push({t0:ze,amp:le?(.9-me*.09)*(.78+.3*Math.random()):.34*Math.pow(.7,me-(q-2)),fc:380+Math.random()*900,q:1.5+Math.random()*1.1,tau:.009+Math.random()*.014,bodyTau:.022+Math.random()*.018,s1:0,s2:0})}let ne=0;for(let me=0;me<O;me++){const le=me/s,ze=Math.random()*2-1;ne=ne*.88+ze*.38;let Xe=0;for(let Q=0;Q<$.length;Q++){const Y=$[Q],we=le-Y.t0;if(we<0||we>Y.bodyTau*7)continue;const Ie=we<.0014?we/.0014:1,be=ze*Math.exp(-we/Y.tau),Ve=Math.tan(Math.PI*Math.min(Y.fc,s*.38)/s),tt=1/Y.q,qe=1/(1+Ve*(Ve+tt)),Ke=Ve*qe,nt=Ve*Ke,$e=be-Y.s2,Je=qe*Y.s1+Ke*$e,Qe=Y.s2+Ke*Y.s1+nt*$e;Y.s1=2*Je-Y.s1,Y.s2=2*Qe-Y.s2;const fe=ne*.42*Math.exp(-we/Y.bodyTau);Xe+=Y.amp*Ie*(Je*1.65+fe)}const Re=le>N-.08?Math.max(0,(N-le)/.08):1;B[me]=Math.tanh(Xe*1.2)*.88*Re}const k=i.createBufferSource(),re=i.createBiquadFilter(),ae=i.createGain();k.buffer=L,re.type="lowpass",re.frequency.setValueAtTime(1950+450*o,a),re.frequency.exponentialRampToValueAtTime(950,a+.55),re.Q.setValueAtTime(.7,a),ae.gain.setValueAtTime(.72+.24*r,a),k.connect(re),re.connect(ae),ae.connect(l),k.start(a),R.onended=()=>{this.disconnect(g),this.disconnect(b),this.disconnect(E),this.disconnect(R),this.disconnect(P),this.disconnect(I),this.disconnect(k),this.disconnect(re),this.disconnect(ae),this.disconnect(l)}})}playDebrisImpact(e,t=.6){!this.profile.soundEnabled||this.paused||this.background||this.profile.volume<=0||this.protect(()=>{var ze;const i=this.ctx;if(!i||i.state!=="running")return;const a=i.currentTime,s=i.sampleRate,r=z(t,.12,1),o=z((((ze=this.geometry)==null?void 0:ze.gains.body)??.65)*1.35,.14,1),c=e==="carbonTube"?.17:e==="canopy"?.18:.14,l=Math.round(s*c),d=i.createBuffer(1,l,s),h=d.getChannelData(0),u=.88+Math.random()*.24;let m=560*u,v=1080*u,_=1.9,g=1.6,b=.013,E=.45,T=.95,x=1650;const y=[[0,1]];e==="plastic"?(m=620*u,v=1220*u,_=2,g=1.5,b=.01,E=.35,T=.9,x=1850,r>.35&&y.push([.02+Math.random()*.018,.5])):e==="canopy"?(m=290*u,v=680*u,_=1.7,g=1.4,b=.02,E=.72,T=.95,x=1350,y.push([.024+Math.random()*.02,.44])):e==="carbonTube"?(m=360*u,v=860*u,_=2.6,g=2,b=.021,E=.4,T=.92,x=1650,r>.4&&y.push([.028+Math.random()*.022,.38])):(m=240*u,v=760*u,_=1.3,g=1.3,b=.014,E=.65,T=.82,x=1500);const S=Math.tan(Math.PI*Math.min(m,s*.35)/s),A=1/_,w=1/(1+S*(S+A)),R=S*w,P=S*R,I=Math.tan(Math.PI*Math.min(v,s*.35)/s),N=1/g,O=1/(1+I*(I+N)),L=I*O,B=I*L;let q=0,$=0,ne=0,k=0,re=0;for(let Xe=0;Xe<l;Xe++){const Re=Xe/s,Q=Math.random()*2-1;re=re*.945+Q*.28;let Y=0,we=0;for(let Qe=0;Qe<y.length;Qe++){const[fe,ce]=y[Qe],ee=Re-fe;if(ee<0||ee>b*8)continue;const F=ee<.0018?ee/.0018:1;Y+=ce*F*Q*Math.exp(-ee/b),we+=ce*F*Math.exp(-ee/(b*1.9))}const Ie=Y-$,be=w*q+R*Ie,Ve=$+R*q+P*Ie;q=2*be-q,$=2*Ve-$;const tt=Y-k,qe=O*ne+L*tt,Ke=k+L*ne+B*tt;ne=2*qe-ne,k=2*Ke-k;const nt=(be*1.45+qe*.95)*T,$e=re*we*E*1.4,Je=Re>c-.03?Math.max(0,(c-Re)/.03):1;h[Xe]=Math.tanh((nt+$e)*1.15)*Je}const ae=i.createBufferSource(),me=i.createBiquadFilter(),le=i.createGain();ae.buffer=d,me.type="lowpass",me.frequency.setValueAtTime(x,a),me.Q.setValueAtTime(.65,a),le.gain.setValueAtTime(z(this.profile.volume/100,0,1)*.12*r*o*qa,a),ae.connect(me),me.connect(le),le.connect(i.destination),ae.start(a),ae.onended=()=>{this.disconnect(ae),this.disconnect(me),this.disconnect(le)}})}render(e,t,i,a,s=performance.now()){var c;this.point=Od(e,t,this.heightAt);window.__krakenFX&&window.__krakenFX.setTelemetry(this.point,this.profile);const r=this.geometry=E1(i,a.position,e.discRoll,e.discPitch,t,this.profile.mainDirectivity,e.velocity);if(((c=this.ctx)==null?void 0:c.state)!=="running"||!this.buses)return;const o=Math.floor(s*P1/1e3+1e-6);o!==this.lastControlTick&&(this.lastControlTick=o,this.protect(()=>this.renderSound(r,a)))}renderSound(e,t){const i=this.ctx,a=i.listener,s=Ze(t.attitude,ge(0,0,-1)),r=Ze(t.attitude,ge(0,1,0));if(a.positionX){this.position(a,t.position);for(const[h,u]of[[a.forwardX,s.x],[a.forwardY,s.y],[a.forwardZ,s.z],[a.upX,r.x],[a.upY,r.y],[a.upZ,r.z]])this.smooth(h,u,.01)}else a.setPosition(t.position.x,t.position.y,t.position.z),a.setOrientation(s.x,s.y,s.z,r.x,r.y,r.z);const o=this.point,l=((o.rpm>15?Math.max(15,o.rpm+o.yawRate*(30/Math.PI)):o.rpm)*Math.PI/30*(o.rotorRadius??.785)+Math.max(0,o.inplaneAir??0)+.35*Math.abs(o.axialAir??0))/343,d=Zr(.57,.73,l);for(const h of["body","main","tail"]){const u=this.buses[h];this.position(u.panner,e[h]);let m=e.gains[h];if(d>0&&h!=="body"&&e.distances[h]>9){const _=Math.min(1.85,Math.pow(e.distances[h]/9,.28*d));m*=_}this.smooth(u.gain.gain,m,.012);const v=.012*(1-.45*d);this.smooth(u.filter.frequency,Math.min(i.sampleRate*.45,18e3/(1+v*Math.max(0,e.distances[h]-9))),.04)}this.updateSound()}position(e,t){this.smooth(e.positionX,t.x,.01),this.smooth(e.positionY,t.y,.01),this.smooth(e.positionZ,t.z,.01)}smooth(e,t,i=.055){var r;if(((r=this.ctx)==null?void 0:r.state)!=="running")return;if(!Number.isFinite(t))throw new Error(p("m0443"));const a=this.targets.get(e),s=Math.max(1e-5,Math.min(.01,Math.abs(a??0)*1e-4));a===t||t!==0&&a!==void 0&&Math.abs(a-t)<s||(e.setTargetAtTime(t,this.ctx.currentTime,i),this.monitoring&&this.automationUpdates++,this.targets.set(e,t))}build(e){this.master=e.createGain(),this.master.gain.value=0;const t=e.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=10,t.ratio.value=3,t.attack&&(t.attack.value=.018),t.release&&(t.release.value=.14);const i=e.createGain();i.gain.value=.9;const a=e.createGain();a.gain.value=.5;const s=e.createWaveShaper(),r=new Float32Array(8193);for(let E=0;E<r.length;E++){const T=4*E/(r.length-1)-2,x=Math.abs(T);r[E]=x<=.8?T:Math.sign(T)*(.8+.18*Math.tanh((x-.8)/.18))}s.curve=r;const o=e.createBiquadFilter(),c=e.createGain(),l=e.createGain();o.type="lowpass",o.frequency.value=Math.min(18e3,e.sampleRate*.45),o.Q.value=.707,c.gain.value=1,l.gain.value=0,this.trainingFilter={lowpass:o,dry:c,wet:l},this.master.connect(c),c.connect(t),this.master.connect(o),o.connect(l),l.connect(t),t.connect(i),i.connect(a),a.connect(s),s.connect(e.destination),this.buses=Object.fromEntries(["body","main","tail"].map(E=>{const T=e.createGain(),x=e.createBiquadFilter(),y=e.createPanner();return x.type="lowpass",x.frequency.value=Math.min(18e3,e.sampleRate*.45),x.Q.value=.5,y.panningModel="equalpower",y.rolloffFactor=0,y.coneInnerAngle=y.coneOuterAngle=360,T.gain.value=0,T.connect(x),x.connect(y),y.connect(this.master),[E,{gain:T,filter:x,panner:y}]})),this.fallbackBus=Object.fromEntries(["body","main","tail"].map(E=>{const T=e.createGain();return T.gain.value=1,T.connect(this.buses[E].gain),[E,T]})),this.layers=Object.fromEntries(Ud.map(E=>{const T=e.createGain(),x=e.createGain();T.gain.value=0,x.gain.value=this.profile.channelVolumes[E]/100,x.connect(this.fallbackBus[E==="main"||E==="tail"?E:"body"]);let y;return E==="gear"?(y=e.createBiquadFilter(),y.type="highpass",y.Q.value=.707,y.frequency.value=1200,T.connect(y),y.connect(x)):T.connect(x),[E,{output:T,channel:x,highpass:y,tones:[],bands:[]}]}));const d=e.createBuffer(1,e.sampleRate*3,e.sampleRate),h=d.getChannelData(0);let u=0,m=0,v=0,_=0;for(let E=0;E<h.length;E++){const T=Math.random()*2-1;u=.99765*u+T*.099046,m=.963*m+T*.2965164,v=.57*v+T*1.0526913,h[E]=(u+m+v+T*.1848)*.26,_+=h[E]}_/=h.length;for(let E=0;E<h.length;E++)h[E]-=_;const g=(E,T,x)=>{const y=this.layers[E],S=e.createOscillator(),A=e.createGain();S.frequency.value=1,A.gain.value=x,S.connect(A),A.connect(y.output),S.start(),this.continuous.push(S),y.tones.push({oscillator:S,gain:A,ratio:T,level:x})},b=(E,T,x,y,S,A=0)=>{const w=this.layers[E],R=e.createBufferSource(),P=e.createBiquadFilter(),I=e.createGain();R.buffer=d,R.loop=!0,P.type="bandpass",P.frequency.value=x,P.Q.value=y,I.gain.value=S,R.connect(P),P.connect(I),I.connect(w.output),R.start(0,Math.random()*2.5),this.continuous.push(R);const N={name:T,filter:P,pulse:I,amount:S,modulation:A};A&&(N.lfo=e.createOscillator(),N.depth=e.createGain(),N.lfo.frequency.value=1,N.depth.gain.value=S*A,N.lfo.connect(N.depth),N.depth.connect(I.gain),N.lfo.start(),this.continuous.push(N.lfo)),w.bands.push(N)};g("motor",1,.042),g("motor",1/5,.03),b("motor","body",480,.75,.12,.18),g("gear",1,.022),b("gear","body",3400,1.4,.22,.08),b("belt","belt",1200,.75,.14),g("main",1,.22),g("main",2,.34),g("main",3,.13),g("main",4,.11),b("main","body",340,.85,1.05,.88),b("main","air",1100,.65,.78,.85),g("tail",1,.11),g("tail",2,.055),b("tail","air",920,.85,.65,.85),b("tail","strain",2400,.7,.48,.75)}setBand(e,t,i,a=1,s=1,r){const o=e.bands.find(c=>c.name===t);this.smooth(o.filter.frequency,Math.min(this.ctx.sampleRate*.45,i)),this.smooth(o.pulse.gain,o.amount*a,.04),o.lfo&&o.depth&&(this.smooth(o.lfo.frequency,Math.max(.01,s)),this.smooth(o.depth.gain,o.amount*a*(r??o.modulation),.04))}setWorkletParam(e,t,i=.025){var s;const a=(s=this.workletParams)==null?void 0:s.get(e);a&&this.smooth(a,t,i)}updateSound(){var R,P,I,N;if(((R=this.ctx)==null?void 0:R.state)!=="running"||!this.master)return;const e=this.profile,t=this.point,i=e.soundEnabled&&!this.paused&&!this.background;this.smooth(this.master.gain,i?e.volume/100*L1:0,.03);const a=Yr(i?this.trainingPenalty:0);if(this.trainingFilter&&(this.smooth(this.trainingFilter.lowpass.frequency,Math.min(this.ctx.sampleRate*.45,a.cutoff),.12),this.smooth(this.trainingFilter.dry.gain,a.dry,.12),this.smooth(this.trainingFilter.wet.gain,a.wet,.12)),this.worklet&&this.workletParams){this.needsWorkletReset&&(this.worklet.port.postMessage({type:"reset"}),this.needsWorkletReset=!1),this.pendingPunchSync&&this.syncWorkletPunch(),this.pendingTuneSync&&(this.debugTune?this.worklet.port.postMessage({type:"tune",values:this.debugTune}):this.worklet.port.postMessage({type:"resetTune"}),this.pendingTuneSync=!1);const O=((P=this.geometry)==null?void 0:P.doppler)??1,L=((I=this.geometry)==null?void 0:I.mainFacing)??1;this.setWorkletParam("rpm",t.rpm,.018),this.setWorkletParam("collective",t.collective??0,.008),this.setWorkletParam("cyclicPitch",t.cyclicPitch??0,.01),this.setWorkletParam("inflow",t.inflow??0,.02),this.setWorkletParam("axialAir",t.axialAir??0,.02),this.setWorkletParam("inplaneAir",t.inplaneAir??0,.025),this.setWorkletParam("motorLoad",t.motorLoad??t.load,.018),this.setWorkletParam("gearLoad",t.gearLoad??t.load,.02),this.setWorkletParam("tailTravel",t.tailTravel??z(t.tailDrive*.2,-1.2,1.2),.008),this.setWorkletParam("tailTrim",t.tailTrim??0,.015),this.setWorkletParam("tailRatio",t.tailRatio,.04),this.setWorkletParam("yawRate",t.yawRate,.008),this.setWorkletParam("separation",t.separation??0,.02),this.setWorkletParam("wakeTurbulence",t.wakeTurbulence??0,.03),this.setWorkletParam("choke",z(t.choke??0,0,1),.025),this.setWorkletParam("bladeScrape",z(t.bladeScrape??0,0,1),.008),this.setWorkletParam("bladeScrapeSteepness",z(t.bladeScrapeSteepness??0,0,1),.01),this.setWorkletParam("tailScrape",z(t.tailScrape??0,0,1),.008),this.setWorkletParam("tailDamage",z(t.tailDamage??0,0,1),.008),this.setWorkletParam("mainFacing",L,.016),this.setWorkletParam("doppler",O,.02),this.setWorkletParam("trainingPitch",a.pitch,.12),this.setWorkletParam("rotorRadius",t.rotorRadius??.785,.05),this.setWorkletParam("tailRadius",t.tailRadius??.141,.05),this.setWorkletParam("blades",t.blades??2,.05),this.setWorkletParam("swashSpeed",this.motion.swashSpeed,.016),this.setWorkletParam("gainMotor",e.enabled.motor?e.channelVolumes.motor/100:0,.02),this.setWorkletParam("gainGear",e.enabled.gear?e.channelVolumes.gear/100:0,.02),this.setWorkletParam("gainBelt",e.enabled.belt?e.channelVolumes.belt/100:0,.02),this.setWorkletParam("gainMain",e.enabled.main?e.channelVolumes.main/100:0,.02),this.setWorkletParam("gainTail",e.enabled.tail?e.channelVolumes.tail/100:0,.02),this.setWorkletParam("mainImpact",e.mainImpact/100,.025),this.setWorkletParam("mainCrisp",e.mainCrisp/100,.025),this.setWorkletParam("tailImpact",e.impact/100,.025),this.setWorkletParam("tailDynamic",e.dynamic/100,.025),this.setWorkletParam("tailPitchShift",e.pitchShift,.025),this.setWorkletParam("tailBurstPitch",e.tailBurstPitch,.025),this.setWorkletParam("tailDecay",e.tailDecay,.025),this.setWorkletParam("mainTransients",e.mainTransients?1:0,.01),this.setWorkletParam("tailTransients",e.transients?1:0,.01),this.setWorkletParam("tailVoiceMode",e.tailVoice==="recording"?1:0,.015);return}if(!this.layers)return;const s=t.rpm/60,r=t.rpm/2100,o=t.load,c=((N=this.geometry)==null?void 0:N.doppler)??1,l=z(t.choke??0,0,1),d=(1-.06*l)*c*a.pitch,h=t.motorLoad??o,u=.03+.97*Zr(.015,.22,h),m=Math.abs(t.tailTravel??z(t.tailDrive*.2,-1.2,1.2)),v=z(t.tailScrape??0,0,1),_=Math.max(v,z(t.tailDamage??0,0,1)),g=Math.max(0,t.yaw),b=Math.max(0,-t.yaw),E=((1-_)*e.dynamic+_*80)/100,T=1+_*(1.3/.2-1),x=1+_*(1.8/.66-1),y=2**(e.pitchShift*t.yaw/12),S={motor:s*48*d,gear:s*110*d,belt:s*42*d,main:s*(t.blades??2)*d,tail:s*t.tailRatio*2*y*d},A=(t.rpm/2100)**1.3;for(const O of Ud){const L=this.layers[O],B=O==="main"?(.34+1.45*o)*(1+.85*l):O==="tail"?(.3+.85*m+.35*o)*(1+E*(.24*g+.14*b)):O==="motor"?(.24+.75*h)*u*(1+.9*l):.22+.55*(t.gearLoad??o);this.smooth(L.channel.gain,e.enabled[O]?e.channelVolumes[O]/100:0,.025),this.smooth(L.output.gain,A*B,.035);for(const q of L.tones)this.smooth(q.oscillator.frequency,z(S[O]*q.ratio,.01,this.ctx.sampleRate*.45)),O==="main"?this.smooth(q.gain.gain,q.level*(.45+1.35*o)*(1+.8*l)):O==="motor"||O==="gear"?this.smooth(q.gain.gain,q.level*(.6+.9*h+.7*l)):O==="tail"&&this.smooth(q.gain.gain,q.level*T,.008)}this.smooth(this.layers.gear.highpass.frequency,750+850*r),this.setBand(this.layers.motor,"body",240+520*r,.6+.6*h+.5*l,s*10),this.setBand(this.layers.gear,"body",1900+2100*r,.6+.6*(t.gearLoad??o),s*6),this.setBand(this.layers.belt,"belt",650+1100*r,.8+.3*l);const w=Zr(.2,.88,o)**1.4;this.setBand(this.layers.main,"body",200+220*r+240*o,.45+1.35*w+.7*l,S.main,.88),this.setBand(this.layers.main,"air",680+950*r+1100*o,.4+1.25*w+.9*l,S.main,.85),this.setBand(this.layers.tail,"air",(620+750*r+550*m)*y,.55+E*(.65*g+.55*b),S.tail,.85),this.setBand(this.layers.tail,"strain",(1650+1350*r+900*m)*y,(.35+E*(.75*g+.85*b))*x,S.tail,.75)}canStrike(e){var t;return((t=this.ctx)==null?void 0:t.state)==="running"&&!this.paused&&!this.background&&this.profile.soundEnabled&&this.profile.enabled[e]&&this.profile.channelVolumes[e]>0&&this.point.rpm>=(e==="main"?600:350)}mainStrike(e,t,i){var h,u;const a=this.profile,{severity:s,snap:r}=A1(e,t);if(!this.canStrike("main")||!a.mainTransients||!a.mainImpact||s<.045)return;const o=i!==void 0?z(i,0,1):Wu(this.point);if(this.worklet){this.worklet.port.postMessage({type:"mainStrike",severity:s,snap:r,smack:o,rpm:this.point.rpm,doppler:((h=this.geometry)==null?void 0:h.doppler)??1}),this.lastMainCount++;return}const c=this.cleanMainBuffer??this.mainBuffer;if(!c)return;const l=this.ctx.createBiquadFilter();l.type="highshelf",l.frequency.value=1800,l.gain.value=(a.mainCrisp-50)*.05+1.6*(r-.5);const d=.25+.75*o;this.playBurst("main",c,z(this.point.rpm/2e3*(((u=this.geometry)==null?void 0:u.doppler)??1),.72,1.38),Bd*s**.65*d*a.mainImpact/100,[l]),this.lastMainCount++}tailStrike(e,t){const i=this.profile;if(!this.canStrike("tail")||!i.transients||!i.impact||e<.025)return;if(this.worklet){this.worklet.port.postMessage({type:"tailStrike",strength:z(e,0,1.2),rising:t}),this.lastTailCount++;return}const a=i.tailVoice==="hybrid"?this.tailBuffer:this.cleanMainBuffer??this.mainBuffer;if(!a)return;const s=this.ctx.createBiquadFilter(),r=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.value=280,s.Q.value=.65,r.type="lowpass",r.frequency.value=t?2800:3400,r.Q.value=.7;const o=z((this.point.rpm/1940)**.45,.75,1.35)*2**(i.tailBurstPitch/12);this.playBurst("tail",a,o,Bd*z(e,0,1)*i.impact/100*(t?1:.88),[s,r]),this.lastTailCount++}playBurst(e,t,i,a,s){i*=Yr(this.trainingPenalty).pitch;const r=this.ctx,o=r.createBufferSource(),c=r.createGain(),l=r.currentTime;o.buffer=t,o.playbackRate.value=i,c.gain.value=a;const d=e==="tail"?r.createGain():void 0;d&&s.push(d);let h=o;for(const v of s)h.connect(v),h=v;h.connect(c),c.connect(this.layers[e].channel);const u=[...this.bursts].filter(v=>v.layer===e&&!v.ending);u.length>=4&&this.endBurst(u[0]);const m={layer:e,source:o,gain:c,nodes:s,envelope:d,start:l,rate:i,duration:t.duration/i,ending:!1};this.bursts.add(m),o.onended=()=>this.releaseBurst(m),o.start(l),d&&this.tailRelease(m)}tailRelease(e){var o;if(!e.envelope||e.ending)return;if(((o=this.ctx)==null?void 0:o.state)!=="running"){this.endBurst(e);return}const t=this.ctx.currentTime,i=Math.min(this.profile.tailDecay,e.source.buffer.duration/e.rate),a=Math.max(e.start+i,t+.03),s=e.start+Math.min(.035,i*.25),r=e.envelope.gain;this.hold(r,t),t<=s?(r.setValueAtTime(1,t),r.setValueAtTime(1,s)):r.linearRampToValueAtTime(.001**z((t+.008-s)/Math.max(.001,e.start+i-.012-s),0,1),t+.008),r.exponentialRampToValueAtTime(.001,a-.012),r.linearRampToValueAtTime(0,a),e.duration=i,e.source.stop(a+.004)}hold(e,t){if(e.cancelAndHoldAtTime)e.cancelAndHoldAtTime(t);else{const i=e.value;e.cancelScheduledValues(t),e.setValueAtTime(i,t)}}endBurst(e){var i;if(((i=this.ctx)==null?void 0:i.state)!=="running"){try{e.source.stop()}catch{}this.releaseBurst(e);return}if(e.ending)return;e.ending=!0;const t=this.ctx.currentTime;this.hold(e.gain.gain,t),e.gain.gain.linearRampToValueAtTime(0,t+.012);try{e.source.stop(t+.015)}catch{}}clearBursts(e){for(const t of this.bursts)(!e||e===t.layer)&&this.endBurst(t)}releaseBurst(e){e.source.onended=null,this.bursts.delete(e);for(const t of[e.source,...e.nodes,e.gain])this.disconnect(t)}sleep(){this.clearBursts(),this.updateSound(),clearTimeout(this.sleepTimer),this.sleepTimer=setTimeout(()=>this.protect(()=>{const e=this.ctx;(this.background||!this.profile.soundEnabled)&&(this.session?this.session.release(this):(e==null?void 0:e.state)==="running"&&e.suspend().catch(t=>{this.ctx===e&&!this.disposed&&this.fail(t)}))}),150)}protect(e){if(!(this.disposed||this.failed))try{e()}catch(t){this.fail(t)}}fail(e){this.failed=!0,this.error=p("m0445",{v0:e instanceof Error?e.message:p("m0444")}),this.releaseGraph()}disconnect(e){try{e.disconnect()}catch{}}releaseGraph(){const e=this.ctx;this.ctx=void 0,e&&(e.onstatechange=null),this.loadAbort.abort(),this.loadAbort=new AbortController,this.samplesPromise=void 0,this.workletPromise=void 0,clearTimeout(this.sleepTimer);for(const t of this.bursts){try{t.source.stop()}catch{}this.releaseBurst(t)}for(const t of this.continuous){try{t.stop()}catch{}this.disconnect(t)}if(this.worklet&&(this.worklet.port.onmessage=null,this.disconnect(this.worklet)),this.master&&this.disconnect(this.master),this.trainingFilter)for(const t of Object.values(this.trainingFilter))this.disconnect(t);if(this.trainingFilter=void 0,this.continuous=[],this.master=void 0,this.layers=void 0,this.buses=void 0,this.fallbackBus=void 0,this.worklet=void 0,this.workletParams=void 0,this.targets=new WeakMap,this.lastControlTick=-1,this.session)this.session.release(this);else try{e&&e.state!=="closed"&&e.close().catch(()=>{})}catch{}}dispose(){this.disposed=!0,this.releaseGraph(),this.mainBuffer=this.cleanMainBuffer=this.tailBuffer=void 0,this.cleanPunchSamples=void 0}}class k1{constructor(e){f(this,"session");f(this,"ctx");f(this,"noiseSource");f(this,"lowFilter");f(this,"lowGain");f(this,"gustFilter");f(this,"gustGain");f(this,"masterGain");f(this,"environmentGain",.8);f(this,"paused",!1);f(this,"background",!1);f(this,"unlocked",!1);f(this,"disposed",!1);f(this,"activeOwner",!1);f(this,"smoothedSpeed",0);f(this,"lastControlTime",0);this.session=e}setEnvironmentGain(e){this.environmentGain=z(Number.isFinite(e)?e:0,0,1),this.environmentGain<=1e-4&&this.silenceNow()}setPaused(e){this.paused!==e&&(this.paused=e,e&&this.silenceNow())}setBackground(e){this.background!==e&&(this.background=e,e&&this.silenceNow())}unlock(){this.disposed||(this.unlocked=!0,this.ctx&&this.ctx.state==="suspended"&&this.activeOwner&&this.ctx.resume().catch(()=>{}))}update(e,t){var b;if(this.disposed)return;const i=Number.isFinite(e)&&e>0?e:0;if(this.paused||this.background||this.environmentGain<=1e-4||i<.25){this.smoothedSpeed*=Math.exp(-Math.max(0,t)/.15),this.silenceNow();return}if(!this.unlocked||!this.ensureGraph()||!this.ctx||!this.masterGain||!this.lowFilter||!this.lowGain||!this.gustFilter||!this.gustGain)return;this.activeOwner||((b=this.session)==null||b.acquire(this),this.activeOwner=!0),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const s=this.ctx.currentTime;if(s-this.lastControlTime<1/45&&this.lastControlTime>0)return;this.lastControlTime=s;const r=t>0?1-Math.exp(-t/.65):.15;this.smoothedSpeed+=(i-this.smoothedSpeed)*r;const o=z((i-this.smoothedSpeed)/6,0,1),c=z((i-1.5)/33.5,0,1),l=Math.pow(c,1.15),d=120+300*c+70*o,h=(.04+.34*l)*(1+.22*o),u=320+1160*Math.pow(c,1.1)+280*o,m=1.05+1.15*c+.5*o,v=(.012+.24*Math.pow(c,1.45))*(1+.55*o),_=this.environmentGain*.42*qa,g=.06;this.lowFilter.frequency.setTargetAtTime(d,s,g),this.lowGain.gain.setTargetAtTime(h,s,g),this.gustFilter.frequency.setTargetAtTime(u,s,g),this.gustFilter.Q.setTargetAtTime(m,s,g),this.gustGain.gain.setTargetAtTime(v,s,g),this.masterGain.gain.setTargetAtTime(_,s,g)}silenceNow(){var e;if(this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(0,t,.035)}this.activeOwner&&(this.activeOwner=!1,(e=this.session)==null||e.release(this))}ensureGraph(){if(this.masterGain&&this.ctx&&this.ctx.state!=="closed")return!0;try{const e=this.session?this.session.acquire(this):(()=>{const d=window.AudioContext||window.webkitAudioContext;if(d)return new d({latencyHint:"interactive"})})();if(!e)return!1;this.ctx=e,this.activeOwner=!0;const t=Math.max(1,Math.floor(e.sampleRate*4)),i=e.createBuffer(2,t,e.sampleRate);for(let d=0;d<2;d++){const h=i.getChannelData(d);let u=0,m=0,v=0,_=0,g=0,b=0,E=0,T=d===0?608135816:2242054355;for(let y=0;y<t;y++){T=Math.imul(T,1664525)+1013904223>>>0;const S=T/4294967295*2-1;u=.99886*u+S*.0555179,m=.99332*m+S*.0750759,v=.969*v+S*.153852,_=.8665*_+S*.3104856,g=.55*g+S*.5329522,b=-.7616*b-S*.016898,h[y]=(u+m+v+_+g+b+E+S*.5362)*.085,E=S*.115926}const x=Math.min(2048,Math.floor(t/8));for(let y=0;y<x;y++){const S=y/x;h[y]=h[y]*S+h[t-x+y]*(1-S)}}const a=e.createBufferSource();a.buffer=i,a.loop=!0;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=160,s.Q.value=.7;const r=e.createGain();r.gain.value=0;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=500,o.Q.value=1.2;const c=e.createGain();c.gain.value=0;const l=e.createGain();return l.gain.value=0,a.connect(s),s.connect(r),r.connect(l),a.connect(o),o.connect(c),c.connect(l),l.connect(e.destination),a.start(),this.noiseSource=a,this.lowFilter=s,this.lowGain=r,this.gustFilter=o,this.gustGain=c,this.masterGain=l,!0}catch{return!1}}dispose(){var e,t,i,a,s,r,o;this.disposed=!0,this.silenceNow();try{(e=this.noiseSource)==null||e.stop()}catch{}(t=this.noiseSource)==null||t.disconnect(),(i=this.lowFilter)==null||i.disconnect(),(a=this.lowGain)==null||a.disconnect(),(s=this.gustFilter)==null||s.disconnect(),(r=this.gustGain)==null||r.disconnect(),(o=this.masterGain)==null||o.disconnect(),this.noiseSource=void 0,this.lowFilter=void 0,this.lowGain=void 0,this.gustFilter=void 0,this.gustGain=void 0,this.masterGain=void 0,this.ctx=void 0}}const Xu=160,ju=32,ic=7200,Ku=["position","velocity","rates","thrustWorld"],Yu=["rotorSpeed","rotorPhase","tailPhase","collective","discRoll","discPitch","cyclicPitch","tailForce","motorTorque","mainRotorTorque","thrust","inflow"],nc=["roll","pitch","yaw","collective"];function Ia(){return{time:0,state:{position:{x:0,y:0,z:0},velocity:{x:0,y:0,z:0},rates:{x:0,y:0,z:0},thrustWorld:{x:0,y:0,z:0},attitude:{x:0,y:0,z:0,w:1},rotorSpeed:0,rotorPhase:0,tailPhase:0,collective:0,discRoll:0,discPitch:0,cyclicPitch:0,tailForce:0,motorTorque:0,mainRotorTorque:0,thrust:0,inflow:0,time:0,grounded:!1,crashed:!1},input:{roll:0,pitch:0,yaw:0,collective:0,motor:!1,targetRPM:0},mass:1,gravity:9.80665,maxPitch:0,cut:!1}}function I1(n,e,t,i,a,s,r=!1){n.setFloat64(e,t,!0);let o=e+8;const c=l=>{n.setFloat32(o,l,!0),o+=4};for(const l of Ku)c(i[l].x),c(i[l].y),c(i[l].z);c(i.attitude.x),c(i.attitude.y),c(i.attitude.z),c(i.attitude.w);for(const l of Yu)c(i[l]);for(const l of nc)c(a[l]);c(a.targetRPM),c(s.mass),c(s.gravity),c(s.rotor.maxPitch),n.setUint32(e+152,Number(a.motor)|Number(i.grounded)<<1|Number(i.crashed)<<2|Number(r)<<3,!0),n.setFloat32(e+156,i.tailDamage??0,!0)}function F1(n,e,t){t.time=t.state.time=n.getFloat64(e,!0);let i=e+8;const a=()=>{const r=n.getFloat32(i,!0);return i+=4,r};for(const r of Ku)t.state[r].x=a(),t.state[r].y=a(),t.state[r].z=a();t.state.attitude.x=a(),t.state.attitude.y=a(),t.state.attitude.z=a(),t.state.attitude.w=a();for(const r of Yu)t.state[r]=a();for(const r of nc)t.input[r]=a();t.input.targetRPM=a(),t.mass=a(),t.gravity=a(),t.maxPitch=a();const s=n.getUint32(e+152,!0);return t.input.motor=!!(s&1),t.state.grounded=!!(s&2),t.state.crashed=!!(s&4),t.cut=!!(s&8),t.state.tailDamage=n.getFloat32(e+156,!0),t}function N1(n,e,t){n.setFloat64(e,t.time,!0);for(const[i,a]of["x","y","z","w"].entries())n.setFloat32(e+8+i*4,t.attitude[a],!0);n.setFloat32(e+24,t.fov,!0),n.setUint32(e+28,Number(t.cut),!0)}function U1(n,e,t){t.time=n.getFloat64(e,!0);for(const[i,a]of["x","y","z","w"].entries())t.attitude[a]=n.getFloat32(e+8+i*4,!0);return t.fov=n.getFloat32(e+24,!0),t.cut=!!n.getUint32(e+28,!0),t}const Kn=()=>{throw new Error(p("m0647"))};function Ha(n,e=-1e7,t=1e7){return typeof n=="number"&&Number.isFinite(n)&&n>=e&&n<=t}function Ju(n,e=Tn,t=!1){return typeof e=="number"?Ha(n,t?-1e7:0,1e7):!n||typeof n!="object"||Array.isArray(n)?!1:Object.entries(e).every(([i,a])=>Ju(n[i],a,t||["centerOfMass","headHeight","tailHeight","tailOffsetZ"].includes(i)))}function O1(n){if(!n||typeof n!="object"||Array.isArray(n))return n;const e=n,t=e.controls,i=e.rotor,a={centerOfMass:{x:0,y:0,z:0},ground:{...nr().ground,friction:.65},tailReferenceRPM:2100*80/19,tailEfficiency:.72,tailProfilePower:16,...e,motor:e.motor&&{rpmRange:{min:1200,max:5e3},...e.motor},rotor:i&&{stallDamping:6,axialCushion:0,...i},..."geometry"in e?{}:{geometry:{mainRadius:i==null?void 0:i.radius,headHeight:e.headHeight,tailArm:e.tailArm,tailHeight:e.tailHeight,tailOffsetZ:.0435,tailRadius:e.tailRadius,skidHeight:e.skidHeight,skidHalfLength:.15,skidHalfWidth:.078}}};return!t||typeof t!="object"||Array.isArray(t)||"collectiveSpeed"in t?a:{...a,controls:{...t,collectiveSpeed:t.servoSpeed}}}function B1(n){n.byteLength>1024*1024&&Kn();const e=JSON.parse(new TextDecoder().decode(n));(!Array.isArray(e)||e.length>1e4)&&Kn();for(const t of e)if((!t||!Ha(t.time,0,ic))&&Kn(),t.type==="config")t.params=O1(t.params),(!Ju(t.params)||t.params.tailArm<=0||t.params.rotor.radius<=0||t.params.tailRatio<=0)&&Kn();else if(t.type==="sound"){const i=t.sound;(!i||(i.layer==="main"?!Ha(i.rate,0)||!Ha(i.acceleration,0):i.layer!=="tail"||!Ha(i.strength,0,1)||typeof i.rising!="boolean"))&&Kn()}else t.type!=="reset"&&Kn();return e}class Gd{constructor(e,t,i,a){f(this,"buffer");f(this,"view");f(this,"count",0);f(this,"seq",0);f(this,"kind");f(this,"size");f(this,"capacity");f(this,"emit");this.kind=e,this.size=t,this.capacity=i,this.emit=a,this.buffer=new ArrayBuffer(t*i),this.view=new DataView(this.buffer)}append(e){e(this.view,this.count*this.size),++this.count===this.capacity&&this.flush()}flush(){if(!this.count)return;const e=this.count===this.capacity?this.buffer:this.buffer.slice(0,this.count*this.size);this.buffer=new ArrayBuffer(this.size*this.capacity),this.view=new DataView(this.buffer),this.count=0,this.emit({kind:this.kind,seq:this.seq++,data:e})}}class G1{constructor(e){f(this,"time",0);f(this,"steps",0);f(this,"frames");f(this,"cameras");f(this,"events",[]);f(this,"eventSeq",0);f(this,"lastCamera",-1);f(this,"lastFrame",-1);f(this,"cameraCut",!0);f(this,"finished",!1);f(this,"emit");this.emit=e,this.frames=new Gd("frames",Xu,100,e),this.cameras=new Gd("cameras",ju,120,e)}capture(e,t,i,a=!1){this.finished||this.time===this.lastFrame&&!a||(this.frames.append((s,r)=>I1(s,r,this.time,e,t,i,a)),this.lastFrame=this.time)}step(e,t,i,a){this.finished||(this.time=Math.min(ic,this.time+e),(++this.steps%5===0||t.crashed)&&this.capture(t,i,a),this.steps%500===0&&this.flushEvents())}reset(e,t,i){this.capture(e,t,i,!0),this.cameraCut=!0,this.event({time:this.time,type:"reset"})}camera(e,t,i){if(this.finished||e<0||e<=this.lastCamera||!this.cameraCut&&this.lastCamera>=0&&e-this.lastCamera<.004)return;const a={time:e,attitude:t,fov:i,cut:this.cameraCut};this.cameras.append((s,r)=>N1(s,r,a)),this.lastCamera=e,this.cameraCut=!1}event(e){this.finished||(this.events.push(e),this.events.length>=100&&this.flushEvents())}flushEvents(){this.events.length&&(this.emit({kind:"events",seq:this.eventSeq++,data:new TextEncoder().encode(JSON.stringify(this.events)).buffer}),this.events=[])}finish(e,t,i){this.capture(e,t,i),this.frames.flush(),this.cameras.flush(),this.flushEvents(),this.finished=!0}}class Hd{constructor(e,t){f(this,"blocks");f(this,"count",0);f(this,"size");this.size=t,this.blocks=e.sort((i,a)=>i.seq-a.seq).map(i=>{const a={view:new DataView(i.data),start:this.count,count:i.data.byteLength/t};return this.count+=a.count,a})}at(e){let t=0,i=this.blocks.length;for(;t+1<i;){const s=t+i>>>1;this.blocks[s].start<=e?t=s:i=s}const a=this.blocks[t];return{view:a.view,offset:(e-a.start)*this.size}}time(e){const t=this.at(e);return t.view.getFloat64(t.offset,!0)}before(e){let t=0,i=this.count;for(;t<i;){const a=t+i>>>1;this.time(a)<=e?t=a+1:i=a}return Math.max(0,t-1)}frame(e,t){const i=this.at(e);return F1(i.view,i.offset,t)}camera(e,t){const i=this.at(e);return U1(i.view,i.offset,t)}}const Qr=(n,e,t)=>n+(e-n)*t,bs=(n,e,t)=>Math.max(e,Math.min(t,n)),Fa=()=>({time:0,attitude:{x:0,y:0,z:0,w:1},fov:42,cut:!1});function vs(n,e,t,i,a,s,r,o,c,l){if(Math.abs(t-e)<1e-9)return e;const d=(t-e)/s,h=o?((e-n)/a*s+d*a)/(a+s):d,u=c?(d*r+(i-t)/r*s)/(s+r):d,m=l*l,v=m*l;return(2*v-3*m+1)*e+(v-2*m+l)*(s*h)+(-2*v+3*m)*t+(v-m)*(s*u)}function eo(n,e,t,i){const a=n.w*e.x-n.x*e.w-n.y*e.z+n.z*e.y,s=n.w*e.y+n.x*e.z-n.y*e.w-n.z*e.x,r=n.w*e.z-n.x*e.y+n.y*e.x-n.z*e.w,o=n.w*e.w+n.x*e.x+n.y*e.y+n.z*e.z,c=Math.hypot(a,s,r),l=(c>1e-8?2*Math.atan2(c,Math.max(0,o))/c:2/Math.max(o,1e-8))/t;return i.x=a*l,i.y=s*l,i.z=r*l,c}function zd(n,e,t,i,a,s){const r=Math.hypot(e,t,i),o=.5*r,c=r>1e-8?Math.sin(o)/r:.5;a.set(e*c,t*c,i*c,Math.cos(o)),s.multiplyQuaternions(n,a).normalize()}class H1{constructor(e){f(this,"recording");f(this,"frame",Ia());f(this,"camera",Fa());f(this,"duration");f(this,"time",0);f(this,"playing",!0);f(this,"speed",1);f(this,"params");f(this,"frames");f(this,"cameras");f(this,"events");f(this,"configurations");f(this,"p0",Ia());f(this,"a",Ia());f(this,"b",Ia());f(this,"p3",Ia());f(this,"c0",Fa());f(this,"ca",Fa());f(this,"cb",Fa());f(this,"c3",Fa());f(this,"qPrev",new At);f(this,"qa",new At);f(this,"qb",new At);f(this,"qNext",new At);f(this,"qc1",new At);f(this,"qc2",new At);f(this,"qExp",new At);f(this,"qs0",new At);f(this,"qs1",new At);f(this,"qs2",new At);f(this,"qt0",new At);f(this,"qt1",new At);f(this,"qOut",new At);f(this,"w0",{x:0,y:0,z:0});f(this,"w1",{x:0,y:0,z:0});f(this,"w2",{x:0,y:0,z:0});if(this.recording=e,this.frames=new Hd(e.chunks.filter(t=>t.kind==="frames"),Xu),this.cameras=new Hd(e.chunks.filter(t=>t.kind==="cameras"),ju),!this.frames.count)throw new Error(p("m0648"));this.duration=this.frames.time(this.frames.count-1),this.params=e.meta.params,this.events=e.chunks.filter(t=>t.kind==="events").sort((t,i)=>t.seq-i.seq).flatMap(t=>B1(t.data)),this.configurations=this.events.filter(t=>t.type==="config"),this.sample()}seek(e){this.time=Math.max(0,Math.min(this.duration,e)),this.duration-this.time<1e-6&&(this.time=this.duration),this.sample()}advance(e,t){if(!this.playing)return;const i=this.time;this.time=Math.min(this.duration,this.time+Math.max(0,Math.min(.1,e))*this.speed),this.sample();let a=0,s=this.events.length;for(;a<s;){const r=a+s>>>1;this.events[r].time<=i?a=r+1:s=r}for(;a<this.events.length&&this.events[a].time<=this.time;)t(this.events[a++]);this.time>=this.duration&&(this.playing=!1)}cubicRotation(e,t,i,a,s,r,o,c,l,d,h){const u=this.qa.set(t.x,t.y,t.z,t.w).normalize(),m=this.qb.set(i.x,i.y,i.z,i.w).normalize();if(u.dot(m)<0&&m.set(-m.x,-m.y,-m.z,-m.w),d<=0){h.x=u.x,h.y=u.y,h.z=u.z,h.w=u.w;return}if(d>=1){h.x=m.x,h.y=m.y,h.z=m.z,h.w=m.w;return}if(eo(u,m,r,this.w1)<1e-8){h.x=u.x,h.y=u.y,h.z=u.z,h.w=u.w;return}let _=this.w1.x,g=this.w1.y,b=this.w1.z;if(c){const S=this.qPrev.set(e.x,e.y,e.z,e.w).normalize();S.dot(u)<0&&S.set(-S.x,-S.y,-S.z,-S.w),eo(S,u,s,this.w0);const A=1/(s+r);_=(this.w0.x*r+this.w1.x*s)*A,g=(this.w0.y*r+this.w1.y*s)*A,b=(this.w0.z*r+this.w1.z*s)*A}let E=this.w1.x,T=this.w1.y,x=this.w1.z;if(l){const S=this.qNext.set(a.x,a.y,a.z,a.w).normalize();m.dot(S)<0&&S.set(-S.x,-S.y,-S.z,-S.w),eo(m,S,o,this.w2);const A=1/(r+o);E=(this.w1.x*o+this.w2.x*r)*A,T=(this.w1.y*o+this.w2.y*r)*A,x=(this.w1.z*o+this.w2.z*r)*A}const y=r/3;zd(u,_*y,g*y,b*y,this.qExp,this.qc1),zd(m,-E*y,-T*y,-x*y,this.qExp,this.qc2),this.qs0.slerpQuaternions(u,this.qc1,d),this.qs1.slerpQuaternions(this.qc1,this.qc2,d),this.qs2.slerpQuaternions(this.qc2,m,d),this.qt0.slerpQuaternions(this.qs0,this.qs1,d),this.qt1.slerpQuaternions(this.qs1,this.qs2,d),this.qOut.slerpQuaternions(this.qt0,this.qt1,d),h.x=this.qOut.x,h.y=this.qOut.y,h.z=this.qOut.z,h.w=this.qOut.w}sample(){const e=this.frames.before(this.time),t=Math.min(e+1,this.frames.count-1);this.frames.frame(e,this.a),this.frames.frame(t,this.b),this.frames.frame(e,this.frame);const i=this.a,a=this.b,s=this.frame,r=a.time-i.time,o=!a.cut&&r>0?bs((this.time-i.time)/r,0,1):0;if(o>0){let u=e>0&&!i.cut,m=0;u&&(this.frames.frame(e-1,this.p0),m=i.time-this.p0.time,m>1e-6||(u=!1));let v=t+1<this.frames.count,_=0;v&&(this.frames.frame(t+1,this.p3),_=this.p3.time-a.time,(this.p3.cut||!(_>1e-6))&&(v=!1));const g=this.p0,b=this.p3,E=i.state.grounded&&a.state.grounded;for(const T of["x","y","z"]){s.state.position[T]=E?Qr(i.state.position[T],a.state.position[T],o):vs(g.state.position[T],i.state.position[T],a.state.position[T],b.state.position[T],m,r,_,u,v,o);for(const x of["velocity","rates","thrustWorld"])s.state[x][T]=Qr(i.state[x][T],a.state[x][T],o)}this.cubicRotation(g.state.attitude,i.state.attitude,a.state.attitude,b.state.attitude,m,r,_,u,v,o,s.state.attitude);for(const T of["collective","discRoll","discPitch","cyclicPitch"])s.state[T]=vs(g.state[T],i.state[T],a.state[T],b.state[T],m,r,_,u,v,o);for(const T of["rotorSpeed","tailForce","motorTorque","mainRotorTorque","thrust","inflow"])s.state[T]=Qr(i.state[T],a.state[T],o);for(const T of nc)s.input[T]=bs(vs(g.input[T],i.input[T],a.input[T],b.input[T],m,r,_,u,v,o),-1,1)}this.params=this.recording.meta.params;let c=0,l=this.configurations.length;for(;c<l;){const u=c+l>>>1;this.configurations[u].time<=this.time?c=u+1:l=u}c&&(this.params=this.configurations[c-1].params);const d=o*Math.max(0,r),h=i.state.rotorSpeed*d+.5*(a.state.rotorSpeed-i.state.rotorSpeed)*d*o;if(s.state.rotorPhase=(i.state.rotorPhase+h)%(Math.PI*2),s.state.tailPhase=(i.state.tailPhase+h*this.params.tailRatio)%(Math.PI*2),s.time=s.state.time=this.time,this.cameras.count){const u=this.cameras.before(this.time),m=Math.min(u+1,this.cameras.count-1);this.cameras.camera(u,this.ca),this.cameras.camera(m,this.cb);const v=this.cb.time-this.ca.time,_=!this.cb.cut&&v>0?bs((this.time-this.ca.time)/v,0,1):0;if(_<=0){const g=this.ca.attitude;this.camera.attitude.x=g.x,this.camera.attitude.y=g.y,this.camera.attitude.z=g.z,this.camera.attitude.w=g.w,this.camera.fov=this.ca.fov}else{let g=u>0&&!this.ca.cut,b=0;g&&(this.cameras.camera(u-1,this.c0),b=this.ca.time-this.c0.time,b>1e-6||(g=!1));let E=m+1<this.cameras.count,T=0;E&&(this.cameras.camera(m+1,this.c3),T=this.c3.time-this.cb.time,(this.c3.cut||!(T>1e-6))&&(E=!1)),this.cubicRotation(this.c0.attitude,this.ca.attitude,this.cb.attitude,this.c3.attitude,b,v,T,g,E,_,this.camera.attitude),this.camera.fov=bs(vs(this.c0.fov,this.ca.fov,this.cb.fov,this.c3.fov,b,v,T,g,E,_),10,120)}this.camera.cut=this.ca.cut,this.camera.time=this.time}}get hasCamera(){return this.cameras.count>0}}class z1{constructor(){f(this,"worker");f(this,"nextId",0);f(this,"pending",new Map);f(this,"queuedBytes",0)}call(e,t,i=[]){return new Promise((a,s)=>{this.worker||(this.worker=new Worker(new URL("/ftr-ipad-9x4k2/FlighTR/assets/storage.worker-qq18U0xx.js",import.meta.url),{type:"module"}),this.worker.onmessage=o=>{const c=this.pending.get(o.data.requestId);c&&(this.pending.delete(o.data.requestId),o.data.error?c.reject(new Error(wf(o.data.error))):c.resolve(o.data.result))},this.worker.onerror=()=>{var o;for(const c of this.pending.values())c.reject(new Error(p("m0687")));this.pending.clear(),(o=this.worker)==null||o.terminate(),this.worker=void 0});const r=++this.nextId;this.pending.set(r,{resolve:a,reject:s});try{this.worker.postMessage({requestId:r,op:e,payload:t},i)}catch(o){this.pending.delete(r),s(o)}})}start(e){return this.call("start",e)}async append(e,t){const i=t.data.byteLength;if(this.queuedBytes+i>4*1024*1024)throw new Error(p("m0688"));this.queuedBytes+=i;try{await this.call("append",{id:e,chunk:t},[t.data])}finally{this.queuedBytes-=i}}finish(e,t=!1){return this.call("finish",{id:e,interrupted:t})}list(){return this.call("list")}load(e){return this.call("load",{id:e})}export(e){return this.call("export",{id:e})}import(e){return this.call("import",{file:e})}delete(e){return this.call("delete",{id:e})}}const In=n=>`${Math.floor(n/60).toString().padStart(2,"0")}:${Math.floor(n%60).toString().padStart(2,"0")}`;class V1{constructor(e,t){f(this,"toolbar",document.createElement("div"));f(this,"recorder",null);f(this,"player",null);f(this,"busy",!1);f(this,"store",new z1);f(this,"meta",null);f(this,"hooks");f(this,"drawer");f(this,"libraryToggle");f(this,"countBadge");f(this,"startButton");f(this,"stopButton");f(this,"timerOutput");f(this,"library");f(this,"summary");f(this,"statusLine");f(this,"transport",document.createElement("section"));f(this,"timeline");f(this,"playButton");f(this,"failure",!1);this.hooks=e,this.toolbar.className="rec-toolbar hud-autohide",this.toolbar.setAttribute("aria-label",p("m0649")),this.toolbar.innerHTML=`
      <div class="rec-bar">
        <button type="button" class="rec-btn rec-start" id="rec-start" aria-label="${p("m0650")}" data-ui-sound="click"><span class="rec-dot" aria-hidden="true"></span><span>${p("m0651")}</span></button>
        <div class="rec-live" hidden><span class="rec-dot is-pulsing" aria-hidden="true"></span><span class="rec-tag">REC</span><output id="rec-timer">00:00</output></div>
        <button type="button" class="rec-btn rec-stop" id="rec-stop" hidden aria-label="${p("m0652")}" data-ui-sound="click"><span class="rec-stop-square" aria-hidden="true"></span><span>${p("m0653")}</span></button>
        <span class="rec-sep" aria-hidden="true"></span>
        <button type="button" class="rec-btn rec-library-btn" id="rec-library-toggle" aria-haspopup="true" aria-expanded="false" aria-label="${p("m0654")}"><span>${p("m0655")}</span><span class="rec-count" hidden></span><span class="rec-caret" aria-hidden="true"></span></button>
      </div>
      <div class="rec-drawer" hidden role="region" aria-label="${p("m0656")}">
        <header class="rec-drawer-head">
          <div><strong>${p("m0657")}</strong><span class="rec-drawer-summary"></span></div>
          <button type="button" class="rec-import-btn" id="recording-import">${p("m0658")}</button>
          <input type="file" accept=".rvr" hidden id="recording-file">
        </header>
        <div class="rec-drawer-list"></div>
        <p class="rec-drawer-status" role="status" aria-live="polite"></p>
        <footer class="rec-drawer-foot">${p("m0659")}</footer>
      </div>`,t.prepend(this.toolbar),this.drawer=this.toolbar.querySelector(".rec-drawer"),this.libraryToggle=this.toolbar.querySelector("#rec-library-toggle"),this.countBadge=this.toolbar.querySelector(".rec-count"),this.startButton=this.toolbar.querySelector("#rec-start"),this.stopButton=this.toolbar.querySelector("#rec-stop"),this.timerOutput=this.toolbar.querySelector("#rec-timer"),this.library=this.toolbar.querySelector(".rec-drawer-list"),this.summary=this.toolbar.querySelector(".rec-drawer-summary"),this.statusLine=this.toolbar.querySelector(".rec-drawer-status"),this.startButton.onclick=()=>{this.run(()=>this.start())},this.stopButton.onclick=()=>{this.run(()=>this.stop())},this.libraryToggle.onclick=()=>{this.drawerOpen?this.closeDrawer():this.openDrawer()},this.toolbar.querySelector("#recording-import").onclick=()=>{this.toolbar.querySelector("#recording-file").click()},this.toolbar.querySelector("#recording-file").onchange=i=>{var r;const a=i.target,s=(r=a.files)==null?void 0:r[0];s&&this.run(async()=>{await this.store.import(s),await this.refresh(),this.statusLine.textContent=p("m0660"),lt("confirm")}).finally(()=>{a.value=""})},document.addEventListener("pointerdown",i=>{!this.drawerOpen||this.busy||this.toolbar.contains(i.target)||this.closeDrawer()},!0),document.addEventListener("keydown",i=>{i.key!=="Escape"||!this.drawerOpen||this.busy||i.isComposing||(i.preventDefault(),this.closeDrawer(),lt("back"),this.libraryToggle.focus({preventScroll:!0}))},!0),this.transport.className="replay-transport hud-autohide hud-autohide-bottom",this.transport.hidden=!0,this.transport.setAttribute("aria-label",p("m0661")),this.transport.innerHTML=`<div class="replay-heading"><span>REPLAY</span><strong></strong><button class="text-button" id="replay-exit">${p("m0662")}</button></div>
      <div class="replay-controls"><button id="replay-toggle" aria-label="${p("m0663")}">${p("m0228")}</button><output id="replay-time">00:00 / 00:00</output><input id="replay-timeline" aria-label="${p("m0664")}" type="range" min="0" max="1" step="any" value="0"><select aria-label="${p("m0665")}"><option value="0.25">0.25×</option><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select></div>`,document.querySelector(".flight-view").append(this.transport),this.timeline=this.transport.querySelector("input"),this.playButton=this.transport.querySelector("#replay-toggle"),this.playButton.onclick=()=>{const i=this.player;i&&(i.time>=i.duration&&!i.playing&&i.seek(0),i.playing=!i.playing,e.resetPlayback(),this.update())},this.timeline.oninput=()=>{var i;(i=this.player)==null||i.seek(this.timeline.valueAsNumber),e.resetPlayback(),this.update()},this.transport.querySelector("select").onchange=i=>{this.player&&(this.player.speed=Number(i.target.value)),e.resetPlayback()},this.transport.querySelector("#replay-exit").onclick=()=>{this.run(()=>this.exit())},document.addEventListener("visibilitychange",()=>{document.hidden&&this.player&&(this.player.playing=!1,e.resetPlayback(),this.update())}),this.refreshCount()}get drawerOpen(){return!this.drawer.hidden}get queuedBytes(){return this.store.queuedBytes}async run(e){if(!this.busy){this.busy=!0,this.statusLine.textContent=p("m0666"),this.setBusy(!0);try{await e()}catch(t){const i=t instanceof Error?t.message:p("m0667");this.statusLine.textContent=i,this.hooks.notify(i),lt("error")}finally{this.busy=!1,this.setBusy(!1),this.update()}}}setBusy(e){this.toolbar.setAttribute("aria-busy",String(e)),this.toolbar.querySelectorAll("button").forEach(t=>{t.disabled=e}),this.transport.querySelectorAll("button").forEach(t=>{t.disabled=e}),this.syncToolbarState()}syncToolbarState(){const e=!!this.recorder,t=!!this.player;this.toolbar.classList.toggle("is-recording",e),this.toolbar.classList.toggle("is-open",this.drawerOpen),this.startButton.hidden=e||t,this.startButton.disabled=this.busy||e||t,this.toolbar.querySelector(".rec-live").hidden=!e,this.stopButton.hidden=!e,this.stopButton.disabled=this.busy||!e,this.toolbar.querySelector(".rec-sep").hidden=t,this.libraryToggle.hidden=e,this.libraryToggle.disabled=this.busy||e}async openDrawer(){var e,t;if(!(this.recorder||this.busy)){this.hooks.open(),this.player&&(this.player.playing=!1,this.hooks.resetPlayback()),this.drawer.hidden=!1,this.libraryToggle.setAttribute("aria-expanded","true"),this.syncToolbarState(),(t=(e=this.hooks).onActivityChange)==null||t.call(e);try{await this.refresh()}catch(i){this.statusLine.textContent=i instanceof Error?i.message:p("m0668")}}}closeDrawer(){var e,t;this.drawerOpen&&(this.drawer.hidden=!0,this.libraryToggle.setAttribute("aria-expanded","false"),this.statusLine.textContent="",this.syncToolbarState(),(t=(e=this.hooks).onActivityChange)==null||t.call(e))}async refreshCount(){try{const e=await this.store.list();this.updateBadge(e.length)}catch{}}updateBadge(e){this.countBadge.textContent=String(e),this.countBadge.hidden=e===0}async refresh(){const e=await this.store.list();this.updateBadge(e.length);const t=e.reduce((i,a)=>i+a.duration,0);if(this.summary.textContent=e.length?p("m0669",{v0:e.length,v1:In(t)}):p("m0670"),this.library.replaceChildren(),!e.length){const i=document.createElement("p");i.className="rec-drawer-empty",i.textContent=p("m0671"),this.library.append(i)}for(const i of e){const a=document.createElement("article");a.className="rec-item";const s=document.createElement("div");s.className="rec-item-info";const r=document.createElement("h3");r.textContent=i.title;const o=document.createElement("p"),c=new Date(i.createdAt).toLocaleString($a(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});o.textContent=`${In(i.duration)} · ${c}${i.status!=="complete"?p("m0672"):""}`,s.append(r,o),a.append(s);const l=document.createElement("div");l.className="rec-item-actions";const d=(m,v,_)=>{const g=document.createElement("button");return g.type="button",v&&(g.className=v),g.textContent=m,g.setAttribute("aria-label",`${m} ${i.title}`),g.onclick=()=>{this.run(_)},l.append(g),g};d(p("m0229"),"is-primary",async()=>{var _,g;this.recorder&&await this.stop();const m=await this.store.load(i.id),v=new H1(m);await this.hooks.enter(m.meta),this.player=v,this.timeline.max=String(v.duration),this.transport.querySelector("strong").textContent=i.title,this.transport.querySelector("select").value="1",this.closeDrawer(),this.hooks.resetPlayback(),document.body.classList.add("is-replaying"),this.transport.hidden=!1,this.syncToolbarState(),(g=(_=this.hooks).onActivityChange)==null||g.call(_)}),d(p("m0673"),"",async()=>{const m=await this.store.export(i.id),v=URL.createObjectURL(m),_=document.createElement("a");_.href=v,_.download=`${i.title.replace(/[\\/:*?"<>|]/g,"_")||"flight"}.rvr`,_.click(),setTimeout(()=>URL.revokeObjectURL(v),1e4),this.statusLine.textContent=p("m0674")});let h=!1;const u=d(p("m0675"),"is-danger",async()=>{if(!h){h=!0,u.textContent=p("m0482"),this.statusLine.textContent=p("m0676",{v0:i.title});return}await this.store.delete(i.id),await this.refresh(),this.statusLine.textContent=p("m0677")});a.append(l),this.library.append(a)}this.statusLine.textContent=this.player?p("m0678"):"",this.syncToolbarState()}toggle(){this.busy||this.player||(this.recorder?this.run(()=>this.stop()):this.run(()=>this.start()))}async start(){var r,o,c,l;if(this.player||this.recorder)return;this.closeDrawer();const e=new Date().toLocaleString($a(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),i=`${((o=(r=this.hooks).aircraftLabel)==null?void 0:o.call(r))||p("m0226")} · ${e}`;this.meta={...structuredClone(this.hooks.metadata()),id:crypto.randomUUID(),title:i,version:1,sampleRate:50,createdAt:new Date().toISOString(),duration:0,bytes:0,status:"recording"},await this.store.start(this.meta),this.failure=!1;const a=this.meta.id;this.recorder=new G1(d=>{this.store.append(a,d).catch(h=>this.failed(h))});const s=this.hooks.snapshot();this.recorder.capture(s.state,s.input,s.params),this.timerOutput.textContent="00:00",this.syncToolbarState(),(l=(c=this.hooks).onActivityChange)==null||l.call(c),lt("on")}async stop(){var s,r;const e=this.recorder,t=this.meta;if(!e||!t)return;const i=this.hooks.snapshot();e.finish(i.state,i.input,i.params),this.recorder=null,this.syncToolbarState();const a=await this.store.finish(t.id);await this.refreshCount(),this.hooks.notify(a.status==="complete"?p("m0679"):p("m0680")),lt(a.status==="complete"?"confirm":"error"),(r=(s=this.hooks).onActivityChange)==null||r.call(s)}failed(e){var t,i;this.failure||(this.failure=!0,this.recorder=null,this.syncToolbarState(),this.hooks.notify(p("m0681",{v0:e.message})),this.meta&&this.store.finish(this.meta.id,!0).catch(()=>{}),(i=(t=this.hooks).onActivityChange)==null||i.call(t))}async exit(){var e,t;this.player&&(await this.hooks.exit(),this.player=null,this.transport.hidden=!0,document.body.classList.remove("is-replaying"),this.statusLine.textContent="",this.hooks.resetPlayback(),this.syncToolbarState(),(t=(e=this.hooks).onActivityChange)==null||t.call(e))}sound(e){var t;(t=this.recorder)==null||t.event({time:this.recorder.time,type:"sound",sound:e})}configuration(e){this.recorder&&this.recorder.event({time:this.recorder.time,type:"config",params:structuredClone(e)})}update(){if(this.recorder){const t=In(this.recorder.time);this.timerOutput.textContent!==t&&(this.timerOutput.textContent=t),this.recorder.time>=ic&&!this.busy&&this.run(()=>this.stop())}const e=this.player;e&&(this.timeline.value=String(e.time),this.timeline.setAttribute("aria-valuetext",p("m0682",{v0:In(e.time),v1:In(e.duration)})),this.transport.querySelector("#replay-time").textContent=`${In(e.time)} / ${In(e.duration)}`,this.playButton.textContent=e.playing?p("m0228"):e.time>=e.duration?p("m0683"):p("m0684"),this.playButton.setAttribute("aria-label",e.playing?p("m0663"):e.time>=e.duration?p("m0685"):p("m0686")))}}const Cs=["input","physics","render","audio","recording","ui","other"],Qi=["interval","total",...Cs,"steps","dropped","pollToRender","padAge","renderInterval"],Fn=2048,q1=5e3,xs=Qi.length+1;function Vs(n){const e=n.filter(Number.isFinite).sort((i,a)=>i-a),t=e.length;return{count:t,mean:t?e.reduce((i,a)=>i+a,0)/t:null,p95:t?e[Math.ceil(t*.95)-1]:null,max:t?e[t-1]:null}}class W1{constructor(e=()=>performance.now()){f(this,"data",new Float64Array(Fn*xs));f(this,"current",new Float64Array(Qi.length));f(this,"cursor",0);f(this,"count",0);f(this,"active",!1);f(this,"inFrame",!1);f(this,"previousFrame");f(this,"previousRender");f(this,"start",0);f(this,"markTime",0);f(this,"frameTime",0);f(this,"polledAt");f(this,"now");f(this,"frames",0);f(this,"slowFrames",0);f(this,"worstInterval",0);f(this,"droppedMs",0);f(this,"worstFrames",[]);this.now=e}setActive(e){this.active=e,this.breakContinuity()}breakContinuity(){this.previousFrame=this.previousRender=void 0,this.inFrame=!1}reset(){this.cursor=this.count=this.frames=this.slowFrames=this.worstInterval=this.droppedMs=0,this.worstFrames=[],this.breakContinuity()}begin(e){this.inFrame=this.active,this.inFrame&&(this.start=this.markTime=this.now(),this.frameTime=e,this.polledAt=void 0,this.current.fill(0),this.set("interval",this.previousFrame===void 0?NaN:Math.max(0,e-this.previousFrame)),this.set("padAge",NaN),this.set("pollToRender",NaN),this.set("renderInterval",NaN),this.previousFrame=e)}mark(e){if(!this.inFrame)return;const t=this.now();this.current[Qi.indexOf(e)]+=Math.max(0,t-this.markTime),this.markTime=t}inputPolled(e){this.inFrame&&(this.polledAt=this.now(),this.set("padAge",e&&Number.isFinite(e)&&e<=this.polledAt?this.polledAt-e:NaN))}rendered(){this.inFrame&&(this.polledAt!==void 0&&this.set("pollToRender",this.now()-this.polledAt),this.set("renderInterval",this.previousRender===void 0?NaN:this.frameTime-this.previousRender),this.previousRender=this.frameTime)}physicsStep(){this.inFrame&&this.current[Qi.indexOf("steps")]++}dropped(e){this.inFrame&&(this.current[Qi.indexOf("dropped")]+=Math.max(0,e*1e3))}set(e,t){this.current[Qi.indexOf(e)]=t}end(){if(!this.inFrame)return;this.mark("other"),this.set("total",this.markTime-this.start),this.inFrame=!1;const e=this.cursor*xs;this.data[e]=this.frameTime,this.data.set(this.current,e+1),this.cursor=(this.cursor+1)%Fn,this.count=Math.min(Fn,this.count+1),this.frames++;const t=this.current[0];if(this.droppedMs+=this.current[Qi.indexOf("dropped")],Number.isFinite(t)&&(this.worstInterval=Math.max(this.worstInterval,t)),t>50&&this.slowFrames++,t>33.34&&(this.worstFrames.length<8||t>this.worstFrames.at(-1).interval)){const i=this.count>1?this.read((this.cursor-2+Fn)%Fn*xs):null;this.worstFrames.push({...this.read(e),previous:i}),this.worstFrames.sort((a,s)=>s.interval-a.interval),this.worstFrames.length=Math.min(8,this.worstFrames.length)}}read(e){const t={time:this.data[e]};return Qi.forEach((i,a)=>{t[i]=this.data[e+a+1]}),t}samples(e){const t=[];for(let i=0;i<this.count;i++){const a=(this.cursor-this.count+i+Fn)%Fn*xs;this.data[a]>=e-q1&&t.push(this.read(a))}return t}snapshot(e){const t=this.samples(e),i=Object.fromEntries(Qi.map(a=>[a,Vs(t.map(s=>s[a]))]));return{frames:t,stats:i,fps:i.renderInterval.mean?1e3/i.renderInterval.mean:null,over33:t.filter(a=>a.interval>33.34).length,over50:t.filter(a=>a.interval>50).length,totals:{frames:this.frames,over50:this.slowFrames,worstInterval:this.worstInterval,droppedMs:this.droppedMs},worstFrames:this.worstFrames.slice()}}}class $1{constructor(e){f(this,"gl");f(this,"ext");f(this,"pending",[]);f(this,"current");f(this,"frame",0);f(this,"enabled",!1);f(this,"results",[]);f(this,"status",p("m0528"));this.gl=e}setEnabled(e){if(this.clear(),this.enabled=e,this.frame=0,this.ext=void 0,this.status=p("m0528"),!!e)try{this.ext=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")??void 0,this.status=this.ext?p("m0529"):p("m0530")}catch{this.status=p("m0531")}}begin(e){if(!this.enabled||!this.ext)return;const t=this.gl,i=this.ext;try{if(t.isContextLost()){this.clear(),this.status=p("m0532");return}if(t.getParameter(i.GPU_DISJOINT_EXT)){this.clear(),this.status=p("m0533");return}for(;this.pending.length&&t.getQueryParameter(this.pending[0].query,t.QUERY_RESULT_AVAILABLE);){const{query:s,time:r}=this.pending.shift(),o=t.getQueryParameter(s,t.QUERY_RESULT)/1e6;t.deleteQuery(s),Number.isFinite(o)&&o>=0&&(this.results.push({time:r,ms:o}),this.results.length>128&&this.results.shift(),this.status=p("m0534"))}for(;this.pending.length&&e-this.pending[0].time>5e3;)t.deleteQuery(this.pending.shift().query);if(++this.frame%10!==0||this.pending.length>=4||t.getQuery(i.TIME_ELAPSED_EXT,t.CURRENT_QUERY))return;const a=t.createQuery();if(!a)return;this.current=a,t.beginQuery(i.TIME_ELAPSED_EXT,a)}catch{this.fail()}}end(e){if(!(!this.current||!this.ext))try{this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push({query:this.current,time:e}),this.current=void 0}catch{this.fail()}}snapshot(e){return{status:this.status,samples:this.results.filter(t=>e-t.time<=5e3).map(t=>t.ms),pending:this.pending.length}}fail(){this.clear(),this.enabled=!1,this.status=p("m0531")}clear(){try{this.current&&(this.ext&&this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.gl.deleteQuery(this.current)),this.pending.forEach(e=>this.gl.deleteQuery(e.query))}catch{}this.current=void 0,this.pending=[],this.results=[]}}const Io=["roll","pitch","yaw","collective"],X1={roll:p("m0391"),pitch:p("m0390"),yaw:p("m0527"),collective:p("m0290")},Na=1251,to=30;class j1{constructor(){f(this,"data",new Float64Array(Na*to));f(this,"cursor",0);f(this,"count",0);f(this,"lastTime",-1/0);f(this,"active",!1)}setActive(e){e&&!this.active&&this.reset(),this.active=e}reset(){this.cursor=this.count=0,this.lastTime=-1/0}record(e,t,i){if(!this.active)return;e.time<=this.lastTime&&this.reset(),this.lastTime=e.time;const a=this.cursor*to,s=this.data;s[a]=e.time,s[a+1]=t.roll,s[a+2]=t.pitch,s[a+3]=t.yaw,s[a+4]=t.collective,s[a+5]=di(e.rateTarget.x),s[a+6]=-di(e.rateTarget.z),s[a+7]=-di(e.rateTarget.y),s[a+8]=di(ar(t.collective,t.rates.collectiveExpo??0)*i.rotor.maxPitch),s[a+9]=di(e.rates.x),s[a+10]=-di(e.rates.z),s[a+11]=-di(e.rates.y),s[a+12]=di(e.collective),s[a+13]=Number(e.pid.roll.saturated),s[a+14]=Number(e.pid.pitch.saturated),s[a+15]=Number(e.pid.yaw.saturated),s[a+16]=e.rotorSpeed*30/Math.PI,s[a+17]=di(e.discRoll),s[a+18]=di(e.discPitch),s[a+19]=e.acceleration.y;const r=e.velocity,o=e.acceleration,c=e.thrustWorld,l=Math.hypot(r.x,r.y,r.z);s[a+20]=e.thrust,s[a+21]=e.thrust/(i.mass*i.gravity),s[a+22]=l,s[a+23]=r.y,s[a+24]=l>=.2?(r.x*o.x+r.y*o.y+r.z*o.z)/l:NaN,s[a+25]=l>=.2?(r.x*c.x+r.y*c.y+r.z*c.z)/(l*i.mass):NaN,s[a+26]=e.inflow,s[a+27]=e.rotorSeparation,s[a+28]=t.targetRPM,s[a+29]=Number(e.grounded),this.cursor=(this.cursor+1)%Na,this.count=Math.min(Na,this.count+1)}snapshot(){const e=[];for(let i=0;i<this.count;i++){const a=(this.cursor-this.count+i+Na)%Na*to,s=this.data;s[a]<this.lastTime-5||e.push({time:s[a],stick:Array.from(s.subarray(a+1,a+5)),target:Array.from(s.subarray(a+5,a+9)),actual:Array.from(s.subarray(a+9,a+13)),saturated:Array.from(s.subarray(a+13,a+16)),rpm:s[a+16],discRoll:s[a+17],discPitch:s[a+18],accelerationY:s[a+19],thrust:s[a+20],thrustToWeight:s[a+21],speed:s[a+22],velocityY:s[a+23],alongAcceleration:Number.isFinite(s[a+24])?s[a+24]:null,rotorAlongAcceleration:Number.isFinite(s[a+25])?s[a+25]:null,inflow:s[a+26],separation:s[a+27],targetRPM:s[a+28],grounded:!!s[a+29]})}const t=Io.map((i,a)=>({axis:i,error:Vs(e.map(s=>Math.abs(s.target[a]-s.actual[a]))),saturationPercent:a<3&&e.length?e.reduce((s,r)=>s+r.saturated[a],0)/e.length*100:null}));return{samples:e,tracking:t,current:e.at(-1)??null}}}const Vd="heli-lab.performance.v1",qd={input:p("m0535"),physics:p("m0536"),render:p("m0537"),audio:p("m0538"),recording:p("m0539"),ui:p("m0540"),other:p("m0541")},Tt=n=>n==null||!Number.isFinite(n)?"—":n.toFixed(2),io=n=>(n/1048576).toFixed(1);class K1{constructor(e,t,i,a,s){f(this,"recorder",new W1);f(this,"controls",new j1);f(this,"root",document.createElement("aside"));f(this,"gpu");f(this,"storage");f(this,"button");f(this,"readContext");f(this,"monitorAudio");f(this,"nodes");f(this,"observer");f(this,"longTasks",[]);f(this,"longTaskTotal",0);f(this,"longTaskMax",0);f(this,"observerStatus",p("m0528"));f(this,"events",[]);f(this,"history",[]);f(this,"historyTime",-1/0);f(this,"heapStart");f(this,"heapPeak",0);f(this,"audioPrevious");f(this,"lastPaint",-1/0);f(this,"frozen",!1);f(this,"overhead",0);f(this,"axis","collective");f(this,"latest");this.button=e,this.storage=t,this.gpu=new $1(i),this.readContext=a,this.monitorAudio=s,this.root.className="performance-overlay",this.root.id="performance-overlay",this.root.hidden=!0,this.root.setAttribute("aria-label",p("m0188")),this.root.innerHTML=`<header><div><span class="perf-eyebrow">FLIGHT / DEBUG</span><h2>${p("m0188")} <small data-perf="state">${p("m0542")}</small></h2></div><button data-action="close" aria-label="${p("m0543")}">×</button></header>
      <nav class="perf-tabs" aria-label="${p("m0544")}"><button data-view-button="control" aria-pressed="true">${p("m0545")}</button><button data-view-button="cost" aria-pressed="false">${p("m0546")}</button></nav>
      <div class="perf-body"><div data-view="control">
        <div class="perf-control-heading"><label for="perf-axis">${p("m0547")}</label><select id="perf-axis">${["collective","roll","pitch","yaw"].map(o=>`<option value="${o}">${X1[o]}</option>`).join("")}</select><span data-perf="control-status">${p("m0548")}</span></div>
        <div class="perf-summary perf-control-summary"><div><span>${p("m0549")}</span><strong data-perf="stick">—</strong></div><div><span data-perf="target-label">${p("m0550")}</span><strong data-perf="target">—</strong></div><div><span data-perf="actual-label">${p("m0551")}</span><strong data-perf="actual">—</strong></div></div>
        <canvas class="perf-control-chart" width="600" height="160" aria-label="${p("m0552")}"></canvas>
        <p class="perf-caption"><span><b class="perf-blue">${p("m0553")}</b> · <b class="perf-amber">${p("m0554")}</b></span><span data-perf="control-scale"></span></p>
        <dl class="perf-details"><div><dt>${p("m0555")}</dt><dd data-perf="tracking">—</dd></div><div><dt>${p("m0556")}</dt><dd data-perf="saturation">—</dd></div></dl>
        <div class="perf-collective-readings">
          <canvas class="perf-braking-chart" width="600" height="110" aria-label="${p("m0557")}"></canvas>
          <p class="perf-caption"><span>${p("m0558")}</span><span data-perf="braking-scale"></span></p>
          <dl class="perf-details">
            <div><dt>${p("m0559")}</dt><dd data-perf="velocity">—</dd></div>
            <div><dt>${p("m0560")}</dt><dd data-perf="braking">—</dd></div>
            <div><dt>${p("m0561")}</dt><dd data-perf="rotor-braking">—</dd></div>
            <div><dt>${p("m0562")}</dt><dd data-perf="acceleration">—</dd></div>
            <div><dt>${p("m0563")}</dt><dd data-perf="thrust">—</dd></div>
            <div><dt>${p("m0564")}</dt><dd data-perf="rpm">—</dd></div>
            <div><dt>${p("m0565")}</dt><dd data-perf="flow">—</dd></div>
          </dl>
        </div>
        <p class="perf-hint">${p("m0566")}</p>
        <details><summary>${p("m0567")}</summary><p>${p("m0568")}</p><p>${p("m0569")}</p><p>${p("m0570")}</p></details>
      </div><div data-view="cost" hidden><div class="perf-summary"><div><span>${p("m0571")}</span><strong data-perf="fps">—</strong></div><div><span>${p("m0572")}</span><strong data-perf="interval">—</strong></div><div><span>${p("m0573")}</span><strong data-perf="total">—</strong></div></div>
      <canvas class="perf-frame-chart" width="600" height="90" aria-label="${p("m0574")}"></canvas>
      <p class="perf-caption">${p("m0575")}<span data-perf="frame-max"></span></p>
      <p class="perf-hint" data-perf="hint">${p("m0576")}</p>
      <table><caption>${p("m0577")}</caption><thead><tr><th>${p("m0578")}</th><th>${p("m0579")}</th><th>P95</th><th>${p("m0580")}</th></tr></thead><tbody>${Cs.map(o=>`<tr><th>${qd[o]}</th><td data-perf="${o}-mean">—</td><td data-perf="${o}-p95">—</td><td data-perf="${o}-max">—</td></tr>`).join("")}</tbody></table>
      <dl class="perf-details">
        <div><dt>${p("m0581")}</dt><dd data-perf="gpu">—</dd></div>
        <div><dt>${p("m0582")}</dt><dd data-perf="slow">—</dd></div>
        <div><dt>${p("m0583")}</dt><dd data-perf="long">—</dd></div>
        <div><dt>${p("m0584")}</dt><dd data-perf="input-lag">—</dd></div>
        <div><dt>${p("m0585")}</dt><dd data-perf="pad-age">—</dd></div>
        <div><dt>${p("m0586")}</dt><dd data-perf="event-lag">—</dd></div>
        <div><dt>${p("m0587")}</dt><dd data-perf="steps">—</dd></div>
        <div><dt>${p("m0588")}</dt><dd data-perf="dropped">—</dd></div>
        <div><dt>${p("m0589")}</dt><dd data-perf="heap">—</dd></div>
        <div><dt>${p("m0590")}</dt><dd data-perf="heap-delta">—</dd></div>
        <div><dt>${p("m0591")}</dt><dd data-perf="draw">—</dd></div>
        <div><dt>${p("m0592")}</dt><dd data-perf="resources">—</dd></div>
        <div><dt>${p("m0593")}</dt><dd data-perf="audio">—</dd></div>
        <div><dt>${p("m0594")}</dt><dd data-perf="automation">—</dd></div>
        <div><dt>${p("m0595")}</dt><dd data-perf="voices">—</dd></div>
        <div><dt>${p("m0596")}</dt><dd data-perf="recording">—</dd></div>
      </dl>
      <details><summary>${p("m0597")}</summary><p data-perf="environment"></p><p>${p("m0598")}</p><p>${p("m0599")}</p><p>${p("m0600")}</p><p data-perf="lifetime"></p><p data-perf="overhead"></p></details>
      </div></div><footer><button data-action="freeze">${p("m0601")}</button><button data-action="reset">${p("m0602")}</button><button data-action="export">${p("m0603")}</button></footer>`,this.nodes=Object.fromEntries(Array.from(this.root.querySelectorAll("[data-perf]")).map(o=>[o.dataset.perf,o])),document.querySelector(".flight-view").append(this.root),e.setAttribute("aria-controls",this.root.id),e.setAttribute("aria-pressed","false"),e.onclick=()=>this.setEnabled(!this.enabled),this.root.querySelector('[data-action="close"]').onclick=()=>this.setEnabled(!1),this.root.querySelector('[data-action="freeze"]').onclick=()=>{this.frozen||this.paint(performance.now()),this.frozen=!this.frozen,this.sync(),this.updateState()},this.root.querySelector('[data-action="reset"]').onclick=()=>{this.reset(),this.sync(),this.updateState(),this.paint(performance.now())},this.root.querySelector('[data-action="export"]').onclick=()=>this.download(),this.root.querySelector("#perf-axis").onchange=o=>{this.axis=o.target.value,this.latest&&this.paintControls(this.latest)},this.root.querySelectorAll("[data-view-button]").forEach(o=>o.onclick=()=>{this.root.querySelectorAll("[data-view]").forEach(c=>c.hidden=c.dataset.view!==o.dataset.viewButton),this.root.querySelectorAll("[data-view-button]").forEach(c=>c.setAttribute("aria-pressed",String(c===o))),this.root.querySelector(".perf-body").scrollTop=0}),document.addEventListener("visibilitychange",()=>{this.sync(),this.updateState()}),window.addEventListener("keydown",o=>{o.code==="F8"&&!o.repeat&&!o.ctrlKey&&!o.metaKey&&!o.altKey&&!(o.target instanceof HTMLInputElement)&&!(o.target instanceof HTMLTextAreaElement)&&(o.preventDefault(),this.setEnabled(!this.enabled))});const r=o=>{if(!this.sampling||document.querySelector("dialog[open]")||(o instanceof KeyboardEvent?!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","KeyA","KeyD","Space"].includes(o.code):!(o.target instanceof Element&&o.target.closest(".stick"))))return;const c=performance.now(),l=c-o.timeStamp;o.isTrusted&&l>=0&&l<6e4&&(this.events.push({time:c,delay:l}),this.events.length>128&&this.events.shift())};window.addEventListener("keydown",r,{capture:!0,passive:!0}),window.addEventListener("pointermove",r,{capture:!0,passive:!0});try{(t==null?void 0:t.getItem(Vd))==="1"&&this.setEnabled(!0)}catch{}}get enabled(){return!this.root.hidden}get sampling(){return this.enabled&&!this.frozen&&!document.hidden}setEnabled(e){var t;this.root.hidden=!e,this.button.setAttribute("aria-pressed",String(e)),e&&this.reset(),this.sync(),this.updateState();try{(t=this.storage)==null||t.setItem(Vd,e?"1":"0")}catch{}}reset(){this.recorder.reset(),this.controls.reset(),this.longTasks=[],this.longTaskTotal=this.longTaskMax=0,this.events=[],this.history=[],this.heapStart=void 0,this.heapPeak=0,this.latest=void 0,this.audioPrevious=void 0,this.lastPaint=this.historyTime=-1/0,this.frozen=!1}sync(){var t,i;const e=this.sampling;if(this.recorder.setActive(e),this.controls.setActive(e),this.gpu.setEnabled(e),this.monitorAudio(e),this.audioPrevious=void 0,(t=this.observer)==null||t.disconnect(),this.observer=void 0,this.observerStatus=p("m0530"),e&&typeof PerformanceObserver<"u"&&((i=PerformanceObserver.supportedEntryTypes)!=null&&i.includes("longtask")))try{const a=performance.now();this.observer=new PerformanceObserver(s=>{if(this.sampling)for(const r of s.getEntries())r.startTime<a||(this.longTasks.push({time:r.startTime,duration:r.duration}),this.longTasks.length>128&&this.longTasks.shift(),this.longTaskTotal++,this.longTaskMax=Math.max(this.longTaskMax,r.duration))}),this.observer.observe({type:"longtask"}),this.observerStatus=p("m0604")}catch{this.observerStatus=p("m0531")}}updateState(){this.nodes.state.textContent=this.frozen?p("m0605"):document.hidden?p("m0606"):p("m0542"),this.root.querySelector('[data-action="freeze"]').textContent=this.frozen?p("m0607"):p("m0601")}beginGpu(e){this.sampling&&this.gpu.begin(e)}endGpu(e){this.sampling&&this.gpu.end(e)}update(e){if(this.recorder.end(),!(!this.sampling||e-this.lastPaint<250))try{this.paint(e)}catch{this.setEnabled(!1)}}collect(e){const t=this.recorder.snapshot(e),i=this.readContext(),a=this.gpu.snapshot(e);i.liveControls||this.controls.reset();const s=performance.memory,r=s&&Number.isFinite(s.usedJSHeapSize)?s.usedJSHeapSize:null;r!==null&&(this.heapStart??(this.heapStart=r),this.heapPeak=Math.max(this.heapPeak,r));const o=this.audioPrevious,c=o&&e>o.time&&i.audio.automationUpdates>=o.count?(i.audio.automationUpdates-o.count)*1e3/(e-o.time):null;this.audioPrevious={count:i.audio.automationUpdates,time:e};const l=this.longTasks.filter(d=>e-d.time<=5e3);return{capturedAt:new Date().toISOString(),time:e,...t,context:i,control:this.controls.snapshot(),gpu:{status:a.status,...Vs(a.samples),pending:a.pending},longTasks:{status:this.observerStatus,recent:l,total:this.longTaskTotal,maxMs:this.longTaskMax},eventWait:Vs(this.events.filter(d=>e-d.time<=5e3).map(d=>d.delay)),heap:{usedBytes:r,peakBytes:this.heapPeak,deltaBytes:r===null?null:r-this.heapStart,limitBytes:(s==null?void 0:s.jsHeapSizeLimit)??null},automationRate:c,overlayUpdateMs:this.overhead}}paint(e){var o,c,l;const t=performance.now(),i=this.latest=this.collect(e),a=i.context,s=this.nodes;this.lastPaint=e,s.fps.textContent=((o=i.fps)==null?void 0:o.toFixed(1))??"—",s.interval.textContent=Tt(i.stats.renderInterval.p95),s.total.textContent=Tt(i.stats.total.p95),s["frame-max"].textContent=p("m0608",{v0:Tt(i.stats.renderInterval.max)});for(const d of Cs)for(const h of["mean","p95","max"])s[`${d}-${h}`].textContent=Tt(i.stats[d][h]);s.gpu.textContent=i.gpu.count?`${Tt(i.gpu.mean)} / ${Tt(i.gpu.p95)} ms`:i.gpu.status,s.slow.textContent=`${i.over33} / ${i.over50}`,s.long.textContent=i.longTasks.status===p("m0604")?p("m0609",{v0:i.longTasks.recent.length,v1:Tt(i.longTasks.recent.reduce((d,h)=>d+h.duration,0))}):i.longTasks.status,s["input-lag"].textContent=`${Tt(i.stats.pollToRender.p95)} ms`,s["pad-age"].textContent=a.controller===p("m0227")?p("m0610"):`${Tt((c=i.frames.at(-1))==null?void 0:c.padAge)} ms`,s["event-lag"].textContent=i.eventWait.count?`${Tt(i.eventWait.p95)} ms`:p("m0611"),s.steps.textContent=`${Tt(i.stats.steps.mean)} / ${i.stats.steps.max??"—"}`,s.dropped.textContent=`${Tt(i.frames.reduce((d,h)=>d+h.dropped,0))} / ${Tt(i.totals.droppedMs)} ms`,s.heap.textContent=i.heap.usedBytes===null?p("m0530"):`${io(i.heap.usedBytes)} / ${io(i.heap.peakBytes)} MB`,s["heap-delta"].textContent=i.heap.deltaBytes===null?"—":`${i.heap.deltaBytes>=0?"+":""}${io(i.heap.deltaBytes)} MB`,s.draw.textContent=`${a.render.calls} / ${a.render.triangles.toLocaleString("en-US")}`,s.resources.textContent=`${a.render.geometries} / ${a.render.textures}`,s.audio.textContent=`${a.audio.context} / ${((l=a.audio.contextTime)==null?void 0:l.toFixed(1))??"—"} s`,s.automation.textContent=i.automationRate===null?"—":Math.round(i.automationRate).toString(),s.voices.textContent=`${a.audio.continuousNodes} / ${a.audio.transientNodes}`,s.recording.textContent=`${(a.queuedBytes/1024).toFixed(1)} KB${a.recording?p("m0612"):""}`,s.environment.textContent=p("m0613",{v0:a.mode,v1:a.aircraft,v2:a.field,v3:a.controller,v4:a.physicsHz,v5:Math.round(a.integrationHz),v6:Tt(a.remainderMs),v7:a.render.width,v8:a.render.height,v9:a.render.pixelRatio,v10:Tt(a.audio.baseLatency===null?null:a.audio.baseLatency*1e3),v11:Tt(a.audio.outputLatency===null?null:a.audio.outputLatency*1e3)}),s.lifetime.textContent=p("m0614",{v0:i.totals.over50,v1:Tt(i.totals.worstInterval),v2:i.longTasks.total,v3:Tt(i.longTasks.maxMs)}),s.overhead.textContent=p("m0615",{v0:Tt(this.overhead)});const r=Cs.reduce((d,h)=>(i.stats[d].mean??0)>=(i.stats[h].mean??0)?d:h);if(s.hint.textContent=a.mode===p("m0228")?p("m0616"):a.audio.error?p("m0617",{v0:a.audio.error}):i.over50?p("m0618",{v0:qd[r]}):p("m0619"),this.root.dataset.warning=String(i.over50>0),this.paintControls(i),this.chart(i.frames.map(d=>({time:d.time,interval:d.renderInterval})),e),e-this.historyTime>=1e3){const{frames:d,worstFrames:h,control:u,...m}=i;this.history.push({...m,control:{current:u.current,tracking:u.tracking}}),this.history.length>180&&this.history.shift(),this.historyTime=e}this.overhead=performance.now()-t}paintControls(e){const t=this.nodes,i=Io.indexOf(this.axis),a=e.control.current,s=e.control.tracking[i],r=this.axis==="collective"?"°":"°/s";t["target-label"].textContent=this.axis==="collective"?p("m0550"):p("m0620"),t["actual-label"].textContent=this.axis==="collective"?p("m0551"):p("m0621"),t["control-status"].textContent=e.context.liveControls?a?e.context.mode===p("m0228")?p("m0623"):a.grounded?p("m0624"):p("m0625"):p("m0548"):p("m0622"),t.stick.textContent=a?(a.stick[i]*100).toFixed(0):"—",t.target.textContent=a?a.target[i].toFixed(1):"—",t.actual.textContent=a?a.actual[i].toFixed(1):"—",t.tracking.textContent=`${Tt(s.error.p95)} / ${Tt(s.error.max)} ${r}`,t.saturation.textContent=i===3?p("m0626"):`${Tt(s.saturationPercent)} %`,t.velocity.textContent=`${Tt(a==null?void 0:a.speed)} / ${Tt(a==null?void 0:a.velocityY)}`,t.braking.textContent=Tt(a==null?void 0:a.alongAcceleration),t["rotor-braking"].textContent=Tt(a==null?void 0:a.rotorAlongAcceleration),t.acceleration.textContent=Tt(a==null?void 0:a.accelerationY),t.thrust.textContent=`${Tt(a==null?void 0:a.thrustToWeight)} ×`,t.rpm.textContent=a?`${Math.round(a.rpm)} / ${Math.round(a.targetRPM)}`:"—",t.flow.textContent=a?`${(a.separation*100).toFixed(0)}% / ${a.inflow.toFixed(1)} m/s`:"—";const o=this.controlChart(".perf-control-chart",e.control.samples,[l=>l.target[i],l=>l.actual[i]],i===3?12:100);t["control-scale"].textContent=`±${Math.ceil(o)} ${r} · 5 s`;const c=this.controlChart(".perf-braking-chart",e.control.samples,[l=>l.alongAcceleration],10);t["braking-scale"].textContent=`±${Math.ceil(c)} m/s²`}controlChart(e,t,i,a){var u;let s=a;for(const m of t)for(const v of i)s=Math.max(s,Math.abs(v(m)??0));const r=this.root.querySelector(e),o=r.getContext("2d");if(!o)return s;const c=r.width,l=r.height,d=((u=t.at(-1))==null?void 0:u.time)??0,h=m=>l/2-m/s*(l/2-6);return o.clearRect(0,0,c,l),o.strokeStyle="#7894aa70",o.setLineDash([5,5]),o.beginPath(),o.moveTo(0,l/2),o.lineTo(c,l/2),o.stroke(),o.setLineDash([]),i.forEach((m,v)=>{o.strokeStyle=v?"#ffc283":"#7bbdff",o.lineWidth=2,o.beginPath();let _=null;for(const g of t){const b=m(g);if(b===null||!Number.isFinite(b)){_=null;continue}const E=Math.max(0,(g.time-d+5)/5*c);_===null||g.time-_>.012?o.moveTo(E,h(b)):o.lineTo(E,h(b)),_=g.time}o.stroke()}),s}chart(e,t){const i=this.root.querySelector(".perf-frame-chart"),a=i.getContext("2d");if(!a)return;const s=i.width,r=i.height,o=Math.max(34,...e.map(d=>Number.isFinite(d.interval)?d.interval:0)),c=d=>r-6-d/o*(r-12);a.clearRect(0,0,s,r),a.strokeStyle="#7894aa70",a.setLineDash([5,5]),a.beginPath(),a.moveTo(0,c(16.667)),a.lineTo(s,c(16.667)),a.stroke(),a.setLineDash([]),a.strokeStyle="#7bbdff",a.lineWidth=2,a.beginPath();let l=!0;for(const d of e){if(!Number.isFinite(d.interval))continue;const h=Math.max(0,(d.time-t+5e3)/5e3*s);l?(a.moveTo(h,c(d.interval)),l=!1):a.lineTo(h,c(d.interval))}a.stroke()}download(){this.latest||this.paint(performance.now());const e={schema:"roto-performance-v1",userAgent:navigator.userAgent,exportedAt:new Date().toISOString(),units:"Timing values are milliseconds, except audio contextTime/baseLatency/outputLatency (seconds).",controlUnits:{time:"simulation seconds",axes:Io,stick:"normalized -1..1",target:"roll/pitch/yaw deg/s; collective deg",actual:"same as target",discRoll:"deg",discPitch:"deg",rpm:"RPM",targetRPM:"RPM",thrust:"N",thrustToWeight:"signed ratio",speed:"m/s",velocityY:"m/s",accelerationY:"m/s² world vertical",alongAcceleration:"m/s² along velocity; negative is braking",rotorAlongAcceleration:"m/s² main rotor only along velocity",inflow:"m/s",separation:"0..1 model state"},notes:["CPU render submission is not GPU or display latency.","Gamepad timestamp age is not end-to-end latency; it may grow while idle.","Heap is an estimate, not total process memory.","Worst-frame CPU timings describe the callback after that frame gap; previous contains the preceding callback.","Last 5 seconds of frames and live physics control samples; up to 180 summaries; 8 worst frame gaps.","Control tracking error is not end-to-end latency. Along-velocity projections unavailable below 0.2 m/s; contact forces invalidate airborne braking comparisons."],snapshot:this.latest,history:this.history},t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),i=URL.createObjectURL(t),a=document.createElement("a");a.href=i,a.download=`roto-performance-${new Date().toISOString().replace(/[:.]/g,"-")}.json`,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}}class Y1{constructor(e,t=()=>!1,i){f(this,"root");f(this,"isLocked");f(this,"timer",0);f(this,"idle",!1);f(this,"stickDragging",!1);f(this,"lastX",-1);f(this,"lastY",-1);f(this,"idleDelayMs");f(this,"introDelayMs");f(this,"touchDelayMs");this.root=e,this.isLocked=t,this.idleDelayMs=(i==null?void 0:i.idleDelayMs)??2500,this.introDelayMs=(i==null?void 0:i.introDelayMs)??3e3,this.touchDelayMs=(i==null?void 0:i.touchDelayMs)??4e3,this.root.dataset.hudIdle="false",this.root.addEventListener("pointerdown",s=>{const r=s.target;if(r!=null&&r.closest(".sticks")){this.stickDragging=!0;return}if(s.pointerType==="touch"){r!=null&&r.closest(".hud-autohide, .rec-toolbar, .rec-drawer, .music-hud, .training-dock, button, input, select")?this.wake(this.touchDelayMs):this.idle?this.wake(this.touchDelayMs):this.setIdle(!0);return}r!=null&&r.closest(".hud-autohide, .rec-toolbar, .rec-drawer, .music-hud, .training-dock")&&this.wake(this.idleDelayMs)},!0);const a=()=>{this.stickDragging=!1};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),this.root.addEventListener("pointermove",s=>{var c;if(s.pointerType!=="mouse"||this.stickDragging)return;const r=this.lastX<0?99:Math.abs(s.clientX-this.lastX),o=this.lastY<0?99:Math.abs(s.clientY-this.lastY);this.lastX=s.clientX,this.lastY=s.clientY,!(r+o<2)&&((c=s.target)!=null&&c.closest(".sticks")||this.wake(this.idleDelayMs))}),this.root.addEventListener("pointerout",s=>{var c,l;if(s.pointerType!=="mouse"||this.idle)return;const r=(c=s.target)==null?void 0:c.closest(".hud-autohide, .rec-toolbar, .music-hud, .training-dock"),o=(l=s.relatedTarget)==null?void 0:l.closest(".hud-autohide, .rec-toolbar, .music-hud, .training-dock");r&&!o&&this.schedule(this.idleDelayMs)}),this.root.addEventListener("focusin",s=>{var r;(r=s.target)!=null&&r.closest(".hud-autohide, .rec-toolbar, .rec-drawer, .music-hud, .training-dock")&&this.wake(this.idleDelayMs)}),this.root.addEventListener("focusout",()=>{queueMicrotask(()=>this.check())}),document.addEventListener("close",s=>{s.target instanceof HTMLDialogElement&&queueMicrotask(()=>{document.querySelector("dialog[open]")||this.wake(this.introDelayMs)})},!0),this.wake(this.introDelayMs)}wake(e=this.idleDelayMs){this.setIdle(!1),this.schedule(e)}check(e=this.idleDelayMs){if(this.shouldStayAwake()){clearTimeout(this.timer),this.setIdle(!1);return}this.idle||this.schedule(e)}shouldStayAwake(){return document.querySelector("dialog[open]")||this.isLocked()?!0:!!this.root.querySelector(".hud-autohide:hover, .hud-autohide:has(:focus-visible), .rec-toolbar:hover, .rec-toolbar:has(:focus-visible), .music-hud:hover, .music-hud:has(:focus-visible), .training-dock:hover, .training-dock:has(:focus-visible)")}schedule(e){clearTimeout(this.timer),this.timer=window.setTimeout(()=>{this.shouldStayAwake()||this.setIdle(!0)},e)}setIdle(e){this.idle=e,this.root.dataset.hudIdle=String(e)}}const Wd="roto.flight-log.v1",ys=()=>({flightSeconds:0,invertedSeconds:0,crashes:0,sorties:0,bestCleanSeconds:0});function Ua(n=new Date){const e=n.getFullYear(),t=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${e}-${t}-${i}`}function J1(n){return n<=0?0:n<300?1:n<900?2:n<1800?3:4}function Yn(n){const e=Math.max(0,Math.floor(n)),t=Math.floor(e/3600),i=Math.floor(e%3600/60),a=e%60;return t>0?`${t}h ${String(i).padStart(2,"0")}m`:i>0?`${i}m ${String(a).padStart(2,"0")}s`:`${a}s`}function Z1(n){if(!n||typeof n!="object")return null;const e=n,t=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?i:0;return{flightSeconds:t(e.flightSeconds),invertedSeconds:t(e.invertedSeconds),crashes:Math.floor(t(e.crashes)),sorties:Math.floor(t(e.sorties)),bestCleanSeconds:t(e.bestCleanSeconds)}}class Q1{constructor(e,t=()=>new Date){f(this,"storage");f(this,"now");f(this,"data",{version:1,days:{},aircraftSeconds:{}});f(this,"dirtySeconds",0);f(this,"wasAirborne",!1);f(this,"groundTimer",2);f(this,"currentCleanSeconds",0);f(this,"suspended",!1);this.storage=e,this.now=t,this.load()}load(){var e;try{const t=JSON.parse(((e=this.storage)==null?void 0:e.getItem(Wd))??"null");if(!t||t.version!==1||typeof t!="object")return;const i={};if(t.days&&typeof t.days=="object")for(const[s,r]of Object.entries(t.days)){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))continue;const o=Z1(r);o&&(i[s]=o)}const a={};if(t.aircraftSeconds&&typeof t.aircraftSeconds=="object")for(const[s,r]of Object.entries(t.aircraftSeconds))typeof r=="number"&&Number.isFinite(r)&&r>0&&(a[s]=r);this.data={version:1,days:i,aircraftSeconds:a}}catch{}}day(e=Ua(this.now())){var t;return(t=this.data.days)[e]??(t[e]=ys())}observe(e,t){if(!Number.isFinite(e)||e<=0||e>1||(t.airborne?(!this.wasAirborne&&this.groundTimer>=1.5&&(this.day().sorties+=1,this.flush()),this.wasAirborne=!0,this.groundTimer=0):(this.wasAirborne=!1,this.groundTimer+=e),!(t.airborne||t.motorOn&&t.rpmFraction>=.45)))return;const a=this.day();a.flightSeconds+=e,t.airborne&&t.inverted&&(a.invertedSeconds+=e),this.currentCleanSeconds+=e,this.currentCleanSeconds>a.bestCleanSeconds&&(a.bestCleanSeconds=this.currentCleanSeconds),this.data.aircraftSeconds[t.aircraftId]=(this.data.aircraftSeconds[t.aircraftId]??0)+e,this.dirtySeconds+=e,this.dirtySeconds>=5&&this.flush()}recordCrash(){this.day().crashes+=1,this.currentCleanSeconds=0,this.wasAirborne=!1,this.groundTimer=2,this.flush()}resetSessionFlight(){this.currentCleanSeconds=0,this.wasAirborne=!1,this.groundTimer=2}flush(){var e;if(this.dirtySeconds=0,!this.suspended)try{(e=this.storage)==null||e.setItem(Wd,JSON.stringify(this.data))}catch{}}suspendWrites(){this.suspended=!0}todayStats(){return{...this.data.days[Ua(this.now())]??ys()}}totalStats(){const e=ys();for(const t of Object.values(this.data.days))e.flightSeconds+=t.flightSeconds,e.invertedSeconds+=t.invertedSeconds,e.crashes+=t.crashes,e.sorties+=t.sorties,t.bestCleanSeconds>e.bestCleanSeconds&&(e.bestCleanSeconds=t.bestCleanSeconds);return e}activeDaysCount(){return Object.values(this.data.days).filter(e=>e.flightSeconds>0||e.crashes>0||e.sorties>0).length}streakDays(){const e=new Date(this.now());e.setHours(12,0,0,0);const t=a=>{const s=this.data.days[Ua(a)];return!!(s&&(s.flightSeconds>0||s.sorties>0))};if(!t(e)&&(e.setDate(e.getDate()-1),!t(e)))return 0;let i=0;for(;t(e);)i++,e.setDate(e.getDate()-1);return i}aircraftBreakdown(){return Object.entries(this.data.aircraftSeconds).filter(([,e])=>e>0).map(([e,t])=>({id:e,seconds:t})).sort((e,t)=>t.seconds-e.seconds)}heatmap(e=20){const t=new Date(this.now());t.setHours(12,0,0,0);const i=Ua(t),a=(t.getDay()+6)%7,s=new Date(t);s.setDate(t.getDate()-a);const r=new Date(s);r.setDate(s.getDate()-(e-1)*7);const o=[];let c=-1;for(let l=0;l<e;l++){const d=[];for(let h=0;h<7;h++){const u=new Date(r);u.setDate(r.getDate()+l*7+h);const m=Ua(u),v=u.getTime()>t.getTime(),_=this.data.days[m]??ys(),g=u.getMonth();let b;h===0&&g!==c&&(b=p("m0171",{v0:g+1}),c=g),d.push({date:m,monthLabel:b,stats:_,level:v?0:J1(_.flightSeconds),isToday:m===i,isFuture:v})}o.push(d)}return{columns:o}}}const eM=["heli-lab.","rotorever.","roto."],Fo="roto-user-data",tM=8*1024*1024,Zu=n=>eM.some(e=>n.startsWith(e));function iM(n,e=new Date){const t={};for(let i=0;i<n.length;i++){const a=n.key(i);if(!a||!Zu(a))continue;const s=n.getItem(a);s!==null&&(t[a]=s)}return{kind:Fo,version:1,exportedAt:e.toISOString(),entries:t}}function nM(n){if(n.length>tM)throw new Error(p("m0703"));let e;try{e=JSON.parse(n)}catch{throw new Error(p("m0704"))}const t=e;if(!t||t.kind!==Fo)throw new Error(p("m0705"));if(t.version!==1)throw new Error(p("m0706"));if(!t.entries||typeof t.entries!="object"||Array.isArray(t.entries))throw new Error(p("m0707"));const i={};for(const[a,s]of Object.entries(t.entries)){if(!Zu(a)||typeof s!="string")throw new Error(p("m0708"));i[a]=s}return{kind:Fo,version:1,exportedAt:String(t.exportedAt??""),entries:i}}function aM(n,e){let t=0;for(const[i,a]of Object.entries(e.entries))try{n.setItem(i,a),t++}catch{throw new Error(p("m0709"))}return t}function sM(n=new Date){const e=t=>String(t).padStart(2,"0");return`roto-backup-${n.getFullYear()}${e(n.getMonth()+1)}${e(n.getDate())}-${e(n.getHours())}${e(n.getMinutes())}.json`}function rM(n,e=new Date){const t=iM(n,e),i=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),a=document.createElement("a");return a.href=i,a.download=sM(e),document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3),Object.keys(t.entries).length}class oM{constructor(e,t,i=null,a=qo("default")){f(this,"dialog",document.createElement("dialog"));f(this,"store");f(this,"onOpen");f(this,"body");f(this,"renderedWeeks",0);f(this,"storage");f(this,"visibleAircraft");f(this,"backupStatus");f(this,"persistStatus");this.store=e,this.onOpen=t,this.storage=i,this.visibleAircraft=a;const s=this.dialog;s.id="flight-log-dialog",s.setAttribute("aria-labelledby","flight-log-title"),s.innerHTML=`
      <header class="dialog-head">
        <div><small>${p("m0131")}</small><h2 id="flight-log-title">Flight log</h2></div>
        <button type="button" class="dialog-back" aria-label="${p("m0055")}">${p("m0056")}</button>
      </header>
      <div class="flight-log-body"></div>
      <section class="log-backup" aria-labelledby="log-backup-title">
        <div class="log-backup-text">
          <h3 id="log-backup-title">${p("m0132")}</h3>
          <p class="log-backup-persist"></p>
          <p class="log-backup-status" role="status"></p>
        </div>
        <div class="log-backup-actions">
          <button type="button" class="text-button" data-backup="export">${p("m0133")}</button>
          <button type="button" class="text-button" data-backup="import">${p("m0134")}</button>
          <input type="file" accept="application/json,.json" hidden>
        </div>
      </section>`,this.body=s.querySelector(".flight-log-body"),this.backupStatus=s.querySelector(".log-backup-status"),this.persistStatus=s.querySelector(".log-backup-persist");const r=s.querySelector('.log-backup input[type="file"]');s.querySelector('[data-backup="export"]').onclick=()=>this.exportBackup(),s.querySelector('[data-backup="import"]').onclick=()=>r.click(),r.onchange=()=>{var c;const o=(c=r.files)==null?void 0:c[0];r.value="",o&&this.importBackup(o)},s.querySelector(".dialog-back").onclick=()=>s.close(),document.body.append(s),window.addEventListener("resize",()=>{this.dialog.open&&this.weekCount()!==this.renderedWeeks&&this.render()})}weekCount(){const e=window.innerWidth;return e<=460?16:e<=620?24:36}open(){this.onOpen(),this.store.flush(),this.render(),this.backupStatus.textContent="",this.refreshPersistence(!1),this.dialog.open||this.dialog.showModal()}async refreshPersistence(e){const t=e?await es():await pm();this.persistStatus.textContent=mm(t),this.persistStatus.dataset.state=t}exportBackup(){if(!this.storage){this.backupStatus.textContent=p("m0135"),lt("error");return}try{this.store.flush();const e=rM(this.storage);this.backupStatus.textContent=p("m0136",{v0:e}),this.refreshPersistence(!0)}catch{this.backupStatus.textContent=p("m0137"),lt("error")}}async importBackup(e){if(!this.storage){this.backupStatus.textContent=p("m0138"),lt("error");return}try{const t=nM(await e.text()),i=t.exportedAt?new Date(t.exportedAt).toLocaleString($a()):p("m0139");if(!window.confirm(p("m0140",{v0:i})))return;aM(this.storage,t),this.store.suspendWrites(),this.backupStatus.textContent=p("m0141"),window.location.reload()}catch(t){this.backupStatus.textContent=t instanceof Error?t.message:p("m0142"),lt("error")}}formatCellDetail(e){const t=e.stats;if(t.flightSeconds<=0&&t.crashes===0&&t.sorties===0)return p("m0144",{v0:e.date,v1:e.isToday?p("m0143"):""});const i=[`${e.date}${e.isToday?p("m0143"):""}`,p("m0145",{v0:Yn(t.flightSeconds)})];return t.sorties>0&&i.push(p("m0146",{v0:t.sorties})),i.push(p("m0147",{v0:t.crashes})),t.invertedSeconds>=1&&i.push(p("m0148",{v0:Yn(t.invertedSeconds)})),i.join(" · ")}render(){const e=this.store.todayStats(),t=this.store.totalStats(),i=this.store.streakDays(),a=this.store.activeDaysCount(),s=new Set(this.visibleAircraft.map(y=>y.manifest.id)),r=this.store.aircraftBreakdown().filter(y=>s.has(y.id)),o=r.reduce((y,S)=>y+S.seconds,0),c=this.weekCount();this.renderedWeeks=c;const{columns:l}=this.store.heatmap(c),d=r[0],h=d&&Mo(this.visibleAircraft,d.id),u=d?`${h?zs(h):d.id} · ${Yn(d.seconds)}`:p("m0149"),m=(y,S,A)=>`
      <section class="log-card" aria-label="${y}">
        <div class="log-card-head"><h3>${y}</h3><span>${S}</span></div>
        <dl class="log-metrics">
          <div><dt>${p("m0150")}</dt><dd>${Yn(A.flightSeconds)}</dd></div>
          <div><dt>${p("m0151")}</dt><dd>${A.crashes}<small> ${p("m0152")}</small></dd></div>
          <div><dt>${p("m0153")}</dt><dd>${A.sorties}<small> ${p("m0152")}</small></dd></div>
          <div><dt>${p("m0154")}</dt><dd>${Yn(A.invertedSeconds)}</dd></div>
        </dl>
      </section>`,v=r.slice(0,4).map(y=>{const S=Mo(this.visibleAircraft,y.id),A=S?zs(S):y.id,w=o>0?Math.max(4,Math.round(y.seconds/o*100)):0;return`<span class="log-aircraft-chip"><strong>${A}</strong><small>${w}%</small></span>`}).join("");this.body.innerHTML=`
      <div class="log-cards">
        ${m(p("m0155"),"TODAY",e)}
        ${m(p("m0156"),p("m0157",{v0:a}),t)}
      </div>
      <div class="log-highlights">
        <div class="log-stat-pill"><span>${p("m0158")}</span><strong>${i}<small> ${p("m0159")}</small></strong></div>
        <div class="log-stat-pill"><span>${p("m0160")}</span><strong>${Yn(t.bestCleanSeconds)}</strong></div>
        <div class="log-stat-pill is-wide">
          <div class="log-pill-row"><span>${p("m0161")}</span><strong>${u}</strong></div>
          ${v?`<div class="log-aircraft-list">${v}</div>`:""}
        </div>
      </div>
      <section class="log-heatmap-section" aria-label="${p("m0162")}">
        <div class="log-heatmap-head">
          <div class="log-heatmap-title"><h3>${p("m0163")}</h3><span class="log-heatmap-detail" role="status"></span></div>
          <div class="log-heatmap-legend" aria-hidden="true"><span>${p("m0164")}</span><i data-level="0"></i><i data-level="1"></i><i data-level="2"></i><i data-level="3"></i><i data-level="4"></i><span>${p("m0165")}</span></div>
        </div>
        <div class="log-heatmap-wrap" style="--weeks: ${c}">
          <div class="log-heatmap-months" aria-hidden="true"><span class="log-month-spacer"></span></div>
          <div class="log-heatmap-body">
            <div class="log-weekdays" aria-hidden="true"><span>${p("m0166")}</span><span></span><span>${p("m0167")}</span><span></span><span>${p("m0168")}</span><span></span><span>${p("m0169")}</span></div>
            <div class="log-heatmap-cells"></div>
          </div>
        </div>
      </section>`;const _=this.body.querySelector(".log-heatmap-detail"),g=this.body.querySelector(".log-heatmap-months"),b=this.body.querySelector(".log-heatmap-cells");let E=null,T=-99;l.forEach((y,S)=>{const A=document.createElement("span");A.className="log-month";const w=y[0].monthLabel;w&&S-T>=2&&S<l.length-1&&(A.textContent=w,T=S),g.append(A);for(const R of y){R.isToday&&(E=R);const P=document.createElement("button");P.type="button",P.className="log-cell"+(R.isToday?" is-today":"")+(R.isFuture?" is-future":""),P.dataset.level=String(R.level),P.disabled=R.isFuture;const I=this.formatCellDetail(R);P.setAttribute("aria-label",I),P.title=I,R.isFuture||(P.onpointerenter=()=>{_.textContent=I},P.onfocus=()=>{_.textContent=I}),b.append(P)}});const x=()=>{_.textContent=E?this.formatCellDetail(E):p("m0170",{v0:c})};x(),b.onpointerleave=x}}const cM="roto-music-v1",No="roto.music.last-track.v1";function lM(){try{return localStorage.getItem(No)}catch{return null}}function $d(n){try{n?localStorage.setItem(No,n):localStorage.removeItem(No)}catch{}}const En="tracks";function no(n){if(!Number.isFinite(n)||n<0)return"00:00";const e=Math.floor(n);return`${Math.floor(e/60).toString().padStart(2,"0")}:${(e%60).toString().padStart(2,"0")}`}function dM(n){return n.replace(/\.[^.]+$/,"").trim()||n}function ac(){return new Promise((n,e)=>{if(typeof indexedDB>"u"){e(new Error("IndexedDB unavailable"));return}const t=indexedDB.open(cM,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(En)||t.result.createObjectStore(En,{keyPath:"id"})},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error??new Error("Unable to open music storage"))})}async function hM(){try{const n=await ac();return await new Promise((e,t)=>{const a=n.transaction(En,"readonly").objectStore(En).getAll();a.onsuccess=()=>e(a.result.sort((s,r)=>s.addedAt-r.addedAt)),a.onerror=()=>t(a.error)})}catch{return[]}}async function Xd(n){try{const e=await ac();await new Promise((t,i)=>{const a=e.transaction(En,"readwrite");a.objectStore(En).put(n),a.oncomplete=()=>t(),a.onerror=()=>i(a.error)})}catch{}}async function uM(n){try{const e=await ac();await new Promise((t,i)=>{const a=e.transaction(En,"readwrite");a.objectStore(En).delete(n),a.oncomplete=()=>t(),a.onerror=()=>i(a.error)})}catch{}}class fM{constructor(e,t,i){f(this,"element",document.createElement("section"));f(this,"audio",new Audio);f(this,"tracks",[]);f(this,"activeId",null);f(this,"activeUrl",null);f(this,"modeActive",!1);f(this,"scrubbing",!1);f(this,"filePicking",!1);f(this,"volume",.8);f(this,"notify");f(this,"onActivityChange");f(this,"titleEl");f(this,"timeEl");f(this,"miniTimeEl");f(this,"miniFillEl");f(this,"progressEl");f(this,"progressTrackEl");f(this,"playBtn");f(this,"restartBtn");f(this,"prevBtn");f(this,"nextBtn");f(this,"listEl");f(this,"fileInput");this.notify=t,this.onActivityChange=i,this.audio.preload="metadata",this.audio.volume=this.volume,this.element.className="music-hud",this.element.setAttribute("aria-label",p("m0369")),this.element.innerHTML=`
      <div class="music-compact" aria-hidden="true">
        <span class="music-note">♪</span>
        <span class="music-mini-time">00:00 / 00:00</span>
        <div class="music-mini-track"><div class="music-mini-fill"></div></div>
      </div>
      <div class="music-panel">
        <header class="music-head">
          <div class="music-title-wrap">
            <span class="music-note" aria-hidden="true">♪</span>
            <strong class="music-title">${p("m0370")}</strong>
          </div>
          <span class="music-time">00:00 / 00:00</span>
          <button type="button" class="music-load-btn" id="music-load" aria-label="${p("m0371")}">${p("m0372")}</button>
          <input type="file" accept="audio/*" multiple hidden id="music-file-input">
        </header>
        <div class="music-scrubber">
          <div class="music-scrubber-fill"></div>
          <input type="range" id="music-progress" min="0" max="100" step="0.05" value="0" aria-label="${p("m0373")}" disabled>
        </div>
        <div class="music-controls">
          <button type="button" id="music-restart" title="${p("m0374")}" aria-label="${p("m0374")}" disabled>${p("m0375")}</button>
          <div class="music-transport-group">
            <button type="button" id="music-prev" title="${p("m0376")}" aria-label="${p("m0376")}" disabled>⏮</button>
            <button type="button" id="music-play" class="is-primary" aria-label="${p("m0377")}" disabled>${p("m0378")}</button>
            <button type="button" id="music-next" title="${p("m0379")}" aria-label="${p("m0379")}" disabled>⏭</button>
          </div>
        </div>
        <div class="music-list" role="listbox" aria-label="${p("m0380")}"></div>
      </div>`,e.append(this.element),this.titleEl=this.element.querySelector(".music-title"),this.timeEl=this.element.querySelector(".music-time"),this.miniTimeEl=this.element.querySelector(".music-mini-time"),this.miniFillEl=this.element.querySelector(".music-mini-fill"),this.progressEl=this.element.querySelector("#music-progress"),this.progressTrackEl=this.element.querySelector(".music-scrubber-fill"),this.playBtn=this.element.querySelector("#music-play"),this.restartBtn=this.element.querySelector("#music-restart"),this.prevBtn=this.element.querySelector("#music-prev"),this.nextBtn=this.element.querySelector("#music-next"),this.listEl=this.element.querySelector(".music-list"),this.fileInput=this.element.querySelector("#music-file-input"),this.element.querySelector("#music-load").onclick=()=>{var s;this.filePicking=!0,(s=this.onActivityChange)==null||s.call(this),this.fileInput.click()},window.addEventListener("focus",()=>{this.filePicking&&window.setTimeout(()=>{var s;this.filePicking=!1,(s=this.onActivityChange)==null||s.call(this)},150)}),this.fileInput.onchange=()=>{var r;const s=Array.from(this.fileInput.files??[]);this.fileInput.value="",this.filePicking=!1,(r=this.onActivityChange)==null||r.call(this),s.length&&this.importFiles(s)},this.playBtn.onclick=()=>{this.togglePlay()},this.restartBtn.onclick=()=>{this.restart()},this.prevBtn.onclick=()=>{this.stepTrack(-1)},this.nextBtn.onclick=()=>{this.stepTrack(1)},this.progressEl.addEventListener("pointerdown",()=>{var s;this.scrubbing=!0,(s=this.onActivityChange)==null||s.call(this)});const a=()=>{var s;this.scrubbing&&(this.scrubbing=!1,this.progressEl.blur(),(s=this.onActivityChange)==null||s.call(this))};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a),this.progressEl.addEventListener("input",()=>{const s=this.progressEl.valueAsNumber;Number.isFinite(this.audio.duration)&&this.audio.duration>0&&(this.audio.currentTime=Math.min(this.audio.duration,Math.max(0,s))),this.paintProgress()}),this.audio.addEventListener("loadedmetadata",()=>{const s=this.currentTrack();s&&Number.isFinite(this.audio.duration)&&this.audio.duration>0&&s.duration!==this.audio.duration&&(s.duration=this.audio.duration,Xd(s),this.renderList()),this.paintProgress()}),this.audio.addEventListener("timeupdate",()=>{this.scrubbing||this.paintProgress()}),this.audio.addEventListener("play",()=>{this.syncPlayState()}),this.audio.addEventListener("pause",()=>{this.syncPlayState()}),this.audio.addEventListener("ended",()=>{this.tracks.length>1?this.stepTrack(1,!0):this.syncPlayState()}),this.renderList(),this.syncPlayState(),this.restoreLibrary()}get isInteracting(){return this.scrubbing||this.filePicking}get isPlaying(){return!this.audio.paused&&!this.audio.ended}setModeActive(e){this.modeActive=e,!e&&!this.audio.paused&&this.audio.pause()}setVolume(e){this.volume=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.8,this.audio.volume=this.volume}currentTrack(){return this.tracks.find(e=>e.id===this.activeId)}async restoreLibrary(){const e=await hM();if(!e.length)return;this.tracks=e;const t=lM();this.loadTrack(e.find(i=>i.id===t)??e[0],!1),this.renderList()}async importFiles(e){es();let t=0,i=null;for(const a of e){if(a.type&&!a.type.startsWith("audio/"))continue;const s={id:crypto.randomUUID(),name:dM(a.name),blob:a,duration:0,addedAt:Date.now()+t};this.tracks.push(s),await Xd(s),i??(i=s),t++}if(!t){this.notify(p("m0381")),lt("error");return}!this.activeId&&i&&this.loadTrack(i,!1),this.renderList(),this.syncPlayState(),lt("confirm"),this.notify(p("m0382",{v0:t}))}loadTrack(e,t){if(this.activeUrl&&(URL.revokeObjectURL(this.activeUrl),this.activeUrl=null),!e){this.activeId=null,$d(null),this.audio.pause(),this.audio.removeAttribute("src"),this.audio.load(),this.titleEl.textContent=p("m0370"),this.paintProgress(),this.syncPlayState();return}this.activeId=e.id,$d(e.id),this.activeUrl=URL.createObjectURL(e.blob),this.audio.src=this.activeUrl,this.audio.currentTime=0,this.titleEl.textContent=e.name,this.titleEl.title=e.name,this.paintProgress(),t&&this.playSafe(),this.syncPlayState(),this.renderList()}async playSafe(){try{await this.audio.play()}catch{this.notify(p("m0383"))}}async togglePlay(){if(this.modeActive){if(!this.tracks.length){this.notify(p("m0384")),lt("error");return}this.activeId||this.loadTrack(this.tracks[0],!1),this.audio.paused?(await this.playSafe(),lt("on")):(this.audio.pause(),lt("off"))}}async restart(){var e;if(this.modeActive){if(!this.tracks.length){this.notify(p("m0384")),lt("error");return}this.activeId||this.loadTrack(this.tracks[0],!1),this.audio.currentTime=0,this.paintProgress(),await this.playSafe(),lt("select"),this.notify(p("m0385",{v0:((e=this.currentTrack())==null?void 0:e.name)??""}))}}async stepTrack(e,t=!1){if(!this.tracks.length)return;const i=Math.max(0,this.tracks.findIndex(r=>r.id===this.activeId)),a=this.tracks[(i+e+this.tracks.length)%this.tracks.length],s=t||!this.audio.paused;this.loadTrack(a,s),lt("select")}async removeTrack(e){const t=this.tracks.findIndex(s=>s.id===e);if(t<0)return;const i=this.activeId===e,a=!this.audio.paused;if(this.tracks.splice(t,1),await uM(e),i){const s=this.tracks[Math.min(t,this.tracks.length-1)]??null;this.loadTrack(s,!!(s&&a))}this.renderList(),this.syncPlayState(),lt("back")}paintProgress(){var r;const e=Number.isFinite(this.audio.duration)&&this.audio.duration>0?this.audio.duration:((r=this.currentTrack())==null?void 0:r.duration)??0,t=Number.isFinite(this.audio.currentTime)?this.audio.currentTime:0,i=e>0?Math.min(1,Math.max(0,t/e)):0;this.progressEl.max=String(e>0?e:100),this.scrubbing||(this.progressEl.value=String(e>0?t:0));const a=`${(i*100).toFixed(2)}%`;this.progressTrackEl.style.width=a,this.miniFillEl.style.width=a;const s=`${no(t)} / ${no(e)}`;this.timeEl.textContent=s,this.miniTimeEl.textContent=s}syncPlayState(){const e=this.tracks.length>0,t=this.isPlaying;this.element.classList.toggle("is-playing",t),this.element.classList.toggle("is-empty",!e),this.playBtn.disabled=!e,this.restartBtn.disabled=!e,this.prevBtn.disabled=this.tracks.length<2,this.nextBtn.disabled=this.tracks.length<2,this.progressEl.disabled=!e,this.playBtn.textContent=t?p("m0386"):p("m0378"),this.playBtn.setAttribute("aria-label",t?p("m0387"):p("m0377"))}renderList(){if(this.listEl.replaceChildren(),!this.tracks.length){const e=document.createElement("p");e.className="music-empty",e.textContent=p("m0388"),this.listEl.append(e);return}for(const e of this.tracks){const t=document.createElement("div");t.className="music-track"+(e.id===this.activeId?" is-active":""),t.setAttribute("role","option"),t.setAttribute("aria-selected",String(e.id===this.activeId));const i=document.createElement("button");i.type="button",i.className="music-track-select";const a=e.duration>0?no(e.duration):"";i.innerHTML=`<span></span><small>${a}</small>`,i.querySelector("span").textContent=e.name,i.onclick=()=>{e.id===this.activeId?this.togglePlay():this.loadTrack(e,!0)};const s=document.createElement("button");s.type="button",s.className="music-track-del",s.textContent="×",s.setAttribute("aria-label",p("m0389",{v0:e.name})),s.onclick=()=>{this.removeTrack(e.id)},t.append(i,s),this.listEl.append(t)}}}const sa=10,qs=100,Ws=30,ma=90,pM=[0,90,180,270],jd=2.6,mM=12,gM=.836,ao=[.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7],sc=()=>({version:1,enabled:!1,intensity:Ws,randomGust:!1,randomDirection:!1,directionDeg:ma});function Qu(n,e=Ws){return typeof n!="number"||!Number.isFinite(n)?e:Math.round(z(n,sa,qs))}function $s(n,e=ma){if(typeof n!="number"||!Number.isFinite(n))return e;const t=(Math.round(n)%360+360)%360;return t===360?0:t}function Xs(n){const e=sc();if(!n||typeof n!="object"||Array.isArray(n))return e;const t=n;return typeof t.enabled=="boolean"&&(e.enabled=t.enabled),e.intensity=Qu(t.intensity,e.intensity),typeof t.randomGust=="boolean"&&(e.randomGust=t.randomGust),typeof t.randomDirection=="boolean"&&(e.randomDirection=t.randomDirection),e.directionDeg=$s(t.directionDeg,e.directionDeg),e}function ef(n){if(!Number.isFinite(n)||n<=0)return 0;const e=z((n-sa)/(qs-sa),0,1),t=jd+e*(mM-jd);return gM*t**1.5}function js(n){if(!Number.isFinite(n)||n<ao[0])return 0;for(let e=1;e<ao.length;e++)if(n<ao[e])return e;return 12}function tf(n,e={x:0,z:0}){const t=e.x-n.x,i=e.z-n.z,a=Math.hypot(t,i);if(!(a>1e-6))return{forwardX:1,forwardZ:0,rightX:0,rightZ:1};const s=t/a,r=i/a;return{forwardX:s,forwardZ:r,rightX:-r,rightZ:s}}function bM(n,e,t={x:0,z:0}){const i=tf(e,t),a=n*Math.PI/180,s=Math.cos(a),r=Math.sin(a);return{x:-s*i.forwardX+r*i.rightX,z:-s*i.forwardZ+r*i.rightZ}}function vM(n,e,t={x:0,z:0}){if(!(Math.hypot(n.x,n.z)>1e-4))return null;const a=tf(e,t),s=n.x*a.forwardX+n.z*a.forwardZ,r=n.x*a.rightX+n.z*a.rightZ,c=(Math.atan2(r,-s)*180/Math.PI%360+360)%360;return c>=359.999?0:c}function xM(n,e){let t=((e-n)%360+540)%360-180;return t<=-180&&(t+=360),t}function Kd(n){const e=(n%360+360)%360;return e>=360?0:e}class yM{constructor(e={},t=Math.random){f(this,"config");f(this,"rng");f(this,"gustCurrent",1);f(this,"gustMacroTarget",.72);f(this,"gustMacroTimer",0);f(this,"gustMicro",0);f(this,"verticalTurbulence",0);f(this,"activeDirectionDeg");f(this,"targetDirectionDeg");f(this,"directionHoldTimer",0);f(this,"lastSample",{windWorld:ge(),speed:0,maxSpeed:0,directionDeg:ma,beaufort:0});this.config=Xs(e),this.rng=t,this.activeDirectionDeg=this.config.directionDeg,this.targetDirectionDeg=this.config.directionDeg,this.scheduleNextGust(!0),this.scheduleNextDirection(!0)}get configuration(){return this.config}get sample(){return this.lastSample}setConfig(e){const t=this.config;this.config=Xs({...t,...e}),this.config.randomDirection&&!t.randomDirection?(this.activeDirectionDeg=t.enabled?this.activeDirectionDeg:this.config.directionDeg,this.targetDirectionDeg=this.activeDirectionDeg,this.scheduleNextDirection(!0)):this.config.randomDirection||(this.activeDirectionDeg=this.config.directionDeg,this.targetDirectionDeg=this.config.directionDeg),this.config.randomGust&&!t.randomGust?(this.gustCurrent=.75,this.gustMicro=0,this.verticalTurbulence=0,this.scheduleNextGust(!0)):this.config.randomGust||(this.gustCurrent=1,this.gustMicro=0,this.verticalTurbulence=0)}step(e,t,i=!0){const a=Number.isFinite(e)&&e>0?Math.min(e,.25):0,s=i&&this.config.enabled,r=ef(this.config.intensity);if(!s){const u=this.config.randomDirection?this.activeDirectionDeg:this.config.directionDeg;return this.lastSample={windWorld:ge(),speed:0,maxSpeed:r,directionDeg:u,beaufort:0},this.lastSample}if(this.config.randomDirection){if(a>0){this.directionHoldTimer-=a,this.directionHoldTimer<=0&&(this.pickNewRandomDirection(),this.scheduleNextDirection(!1));const u=xM(this.activeDirectionDeg,this.targetDirectionDeg),v=32*a,_=Math.abs(u)<=v?u:Math.sign(u)*v;this.activeDirectionDeg=Kd(this.activeDirectionDeg+_)}}else this.activeDirectionDeg=this.config.directionDeg,this.targetDirectionDeg=this.config.directionDeg;let o=r,c=0;if(this.config.randomGust){if(a>0){this.gustMacroTimer-=a,this.gustMacroTimer<=0&&(this.pickNewGustTarget(),this.scheduleNextGust(!1));const _=this.gustMacroTarget>this.gustCurrent?.85:1.45,g=1-Math.exp(-a/_);this.gustCurrent+=(this.gustMacroTarget-this.gustCurrent)*g;const E=Math.exp(-a/.28),T=(this.rng()*2-1)*.14*Math.sqrt(Math.max(0,1-E*E));this.gustMicro=z(this.gustMicro*E+T,-.14,.14);const y=Math.exp(-a/.55),S=(this.rng()*2-1)*.12*Math.sqrt(Math.max(0,1-y*y));this.verticalTurbulence=z(this.verticalTurbulence*y+S,-.1,.1)}const m=z(this.gustCurrent+this.gustMicro,.2,1)*r;c=this.verticalTurbulence*r;const v=m*.18;c=z(c,-v,v),o=Math.sqrt(Math.max(0,m*m-c*c))}const l=bM(this.activeDirectionDeg,t),d=ge(l.x*o,c,l.z*o),h=Math.min(r,Math.hypot(d.x,d.y,d.z));return this.lastSample={windWorld:d,speed:h,maxSpeed:r,directionDeg:this.activeDirectionDeg,beaufort:js(h)},this.lastSample}scheduleNextGust(e){this.gustMacroTimer=e?1.2+this.rng()*1.5:1.8+this.rng()*3}pickNewGustTarget(){const e=this.gustMacroTarget<.65?this.rng()<.72:this.rng()<.32;this.gustMacroTarget=e?.72+this.rng()*.28:.24+this.rng()*.42}scheduleNextDirection(e){this.directionHoldTimer=e?6+this.rng()*5:10+this.rng()*10}pickNewRandomDirection(){const e=35+this.rng()*290;this.targetDirectionDeg=Kd(this.targetDirectionDeg+e)}}const nf="roto.hud-layout.v1",en=["rpm","alt","spd","pitch","dist","vs","gload","load","timer","profile","wind"],Ps={rpm:{name:p("m0338"),tag:"RPM",defaultEnabled:!0,defaultX:.015,defaultY:.99,sample:"2150"},alt:{name:p("m0339"),tag:"ALT-M",defaultEnabled:!0,defaultX:.14,defaultY:.99,sample:"0.0"},spd:{name:p("m0340"),tag:"SPD-KPH",defaultEnabled:!0,defaultX:.855,defaultY:.99,sample:"0"},pitch:{name:p("m0341"),tag:"PIT-DEG",defaultEnabled:!0,defaultX:.985,defaultY:.99,sample:"+0.0"},dist:{name:p("m0342"),tag:"DIST-M",defaultEnabled:!1,defaultX:.015,defaultY:.855,sample:"0.0"},vs:{name:p("m0343"),tag:"VS-MPS",defaultEnabled:!1,defaultX:.14,defaultY:.855,sample:"+0.0"},gload:{name:p("m0344"),tag:"G-LOAD",defaultEnabled:!1,defaultX:.855,defaultY:.855,sample:"1.0"},load:{name:p("m0345"),tag:"LOAD-%",defaultEnabled:!1,defaultX:.985,defaultY:.855,sample:"0"},timer:{name:p("m0346"),tag:"TIME",defaultEnabled:!1,defaultX:.015,defaultY:.72,sample:"00:00"},profile:{name:p("m0347"),tag:"PROFILE",defaultEnabled:!1,defaultX:.985,defaultY:.72,sample:"P1"},wind:{name:p("hud.wind"),tag:"WIND-MPS",defaultEnabled:!1,defaultX:.855,defaultY:.72,sample:"0.0"}},SM=.55,wM=2.2,ta=16,_M=7,MM=80;function ia(n,e){return typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(1,n)):e}function Ks(n,e=1){return typeof n=="number"&&Number.isFinite(n)?Math.max(SM,Math.min(wM,n)):e}function af(){const n={};for(const e of en){const t=Ps[e];n[e]={enabled:t.defaultEnabled,x:t.defaultX,y:t.defaultY,scale:1}}return{version:1,stickMode:"mode2",sticks:{x:.5,y:.99,scale:1},telemetry:n}}function EM(n){const e=af();try{const t=JSON.parse((n==null?void 0:n.getItem(nf))??"null");if(!t||typeof t!="object"||t.version!==1)return e;const i=t.stickMode==="mode1"?"mode1":"mode2",a=t.sticks&&typeof t.sticks=="object"?t.sticks:{},s={x:ia(a.x,e.sticks.x),y:ia(a.y,e.sticks.y),scale:Ks(a.scale,e.sticks.scale)},r={},o=t.telemetry&&typeof t.telemetry=="object"?t.telemetry:{};for(const c of en){const l=e.telemetry[c],d=o[c]&&typeof o[c]=="object"?o[c]:{};r[c]={enabled:typeof d.enabled=="boolean"?d.enabled:l.enabled,x:ia(d.x,l.x),y:ia(d.y,l.y),scale:Ks(d.scale,l.scale)}}return{version:1,stickMode:i,sticks:s,telemetry:r}}catch{return e}}function so(n,e){try{return n==null||n.setItem(nf,JSON.stringify(e)),!!n}catch{return!1}}function Yd(n,e=1){const t=Number(n.toFixed(e)),i=Object.is(t,-0)?0:t;return(i>=0?"+":"")+i.toFixed(e)}function TM(n){const e=Math.max(0,Math.floor(Number.isFinite(n)?n:0)),t=Math.floor(e/60),i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function AM(n){const{state:e,params:t,pilot:i,windWorld:a,profileIndex:s}=n,r=Math.max(0,Math.round(e.rotorSpeed*30/Math.PI)),o=(n.groundY??ai.groundY)+t.geometry.skidHeight+t.centerOfMass.y,c=Math.max(0,e.position.y-o),l=(a==null?void 0:a.x)??0,d=(a==null?void 0:a.y)??0,h=(a==null?void 0:a.z)??0,u=Math.hypot(e.velocity.x-l,e.velocity.y-d,e.velocity.z-h)*3.6,m=di(e.collective),v=Math.hypot(e.position.x-i.x,e.position.y-i.y,e.position.z-i.z),_=e.velocity.y,g=Math.max(.1,t.mass*t.gravity),b=Math.hypot(e.thrustWorld.x,e.thrustWorld.y,e.thrustWorld.z),E=e.grounded?1:b/g,T=Math.max(.1,t.motor.maxTorque),x=Math.min(199,Math.max(0,Math.round(Math.max(0,e.motorTorque)/T*100))),y=Math.hypot(l,d,h);return{rpm:String(r),alt:c<100?c.toFixed(1):String(Math.round(c)),spd:String(Math.round(u)),pitch:Yd(m,1),dist:v<100?v.toFixed(1):String(Math.round(v)),vs:Yd(_,1),gload:E.toFixed(1),load:String(x),timer:TM(e.time),profile:`P${Math.max(1,Math.min(3,s+1))}`,wind:y.toFixed(1)}}function ro(n,e,t,i,a,s=ta){const r=Math.max(0,i-2*s-e),o=Math.max(0,a-2*s-t);return{left:s+ia(n.x,.5)*r,top:s+ia(n.y,.5)*o}}function Jd(n,e,t,i,a,s,r,o=ta){const c=Math.max(0,a-2*o-t),l=Math.max(0,s-2*o-i),d=Math.max(o,Math.min(o+c,n)),h=Math.max(o,Math.min(o+l,e));return{x:c>0?(d-o)/c:.5,y:l>0?(h-o)/l:.5,scale:Ks(r)}}function RM(n,e,t,i,a,s,r,o=_M){const c=[ta,s/2,s-ta],l=[ta,r/2,r-ta];for(const E of a)c.push(E.left,E.left+E.width/2,E.left+E.width),l.push(E.top,E.top+E.height/2,E.top+E.height);let d=o+1,h=n,u=null;const m=[{pos:n,offset:0},{pos:n+t/2,offset:t/2},{pos:n+t,offset:t}];for(const E of c)for(const T of m){const x=Math.abs(T.pos-E);x<d&&(d=x,h=E-T.offset,u=E)}let v=o+1,_=e,g=null;const b=[{pos:e,offset:0},{pos:e+i/2,offset:i/2},{pos:e+i,offset:i}];for(const E of l)for(const T of b){const x=Math.abs(T.pos-E);x<v&&(v=x,_=E-T.offset,g=E)}return{left:h,top:_,guideX:u,guideY:g}}class CM{constructor(e,t,i,a,s){f(this,"root");f(this,"sticksEl");f(this,"storage");f(this,"callbacks");f(this,"config");f(this,"draft",null);f(this,"editingState",!1);f(this,"lastTelemetryTime",-1/0);f(this,"lastText",new Map);f(this,"widgets",new Map);f(this,"valueEls",new Map);f(this,"windVaneEl",null);f(this,"windLabelEl",null);f(this,"lastWindLabel","");f(this,"lastWindRot","");f(this,"editBar");f(this,"editHint");f(this,"guideXEl");f(this,"guideYEl");f(this,"activeResizeObserver",null);var o;this.root=e,this.sticksEl=t,this.storage=a,this.callbacks=s,this.config=EM(a),this.sticksEl.classList.add("hud-widget"),this.sticksEl.dataset.hudKey="sticks",this.attachHandles(this.sticksEl,"sticks"),this.widgets.set("sticks",this.sticksEl),this.bindWidgetPointer(this.sticksEl,"sticks");for(const c of en){const l=Ps[c],d=document.createElement("div");d.className=c==="wind"?"hud-widget hud-metric hud-metric-wind":"hud-widget hud-metric",d.dataset.hudKey=c,d.setAttribute("aria-label",l.name),c==="wind"?(d.innerHTML=`<span class="hud-wind-row"><span class="hud-wind-vane is-calm" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 2.5L15.4 16.5L10 13.1L4.6 16.5L10 2.5Z" fill="currentColor"/></svg></span><span class="hud-metric-value">${l.sample}</span></span><span class="hud-metric-label">${l.tag}</span>`,this.windVaneEl=d.querySelector(".hud-wind-vane"),this.windLabelEl=d.querySelector(".hud-metric-label"),this.lastWindLabel=l.tag):d.innerHTML=`<span class="hud-metric-value">${l.sample}</span><span class="hud-metric-label">${l.tag}</span>`,this.attachHandles(d,c),this.root.append(d),this.widgets.set(c,d),this.valueEls.set(c,d.querySelector(".hud-metric-value")),this.lastText.set(c,l.sample),this.bindWidgetPointer(d,c)}this.editBar=document.createElement("div"),this.editBar.className="hud-edit-bar",this.editBar.hidden=!0,this.editBar.innerHTML=`
      <button type="button" id="hud-edit-reset" class="hud-edit-btn">${p("m0348")}</button>
      <button type="button" id="hud-edit-save" class="hud-edit-btn is-primary">${p("m0349")}</button>`,this.root.append(this.editBar),this.editHint=document.createElement("div"),this.editHint.className="hud-edit-hint",this.editHint.hidden=!0,this.editHint.textContent=p("m0350"),this.root.append(this.editHint),this.guideXEl=document.createElement("div"),this.guideXEl.className="hud-snap-line is-v",this.guideXEl.hidden=!0,this.guideYEl=document.createElement("div"),this.guideYEl.className="hud-snap-line is-h",this.guideYEl.hidden=!0,this.root.append(this.guideXEl,this.guideYEl),this.editBar.querySelector("#hud-edit-reset").onclick=()=>this.resetDraftPositions(),this.editBar.querySelector("#hud-edit-save").onclick=()=>this.commitEdit(),document.addEventListener("keydown",c=>{!this.editingState||c.key!=="Escape"||c.isComposing||c.repeat||(c.preventDefault(),c.stopPropagation(),this.cancelEdit())},!0);const r=()=>this.applyAllLayouts();window.addEventListener("resize",r),this.activeResizeObserver=()=>window.removeEventListener("resize",r),this.buildSettingsUI(i),this.callbacks.onStickModeChange(this.config.stickMode),this.applyVisibility(),this.applyAllLayouts(),requestAnimationFrame(()=>this.applyAllLayouts()),(o=document.fonts)!=null&&o.ready&&document.fonts.ready.then(()=>this.applyAllLayouts())}get editing(){return this.editingState}get stickMode(){return this.config.stickMode}activeConfig(){return this.draft??this.config}placementOf(e,t){return t==="sticks"?e.sticks:e.telemetry[t]}attachHandles(e,t){const i=document.createElement("span");i.className="hud-handle is-tl",i.dataset.corner="tl",i.setAttribute("aria-hidden","true");const a=document.createElement("span");a.className="hud-handle is-br",a.dataset.corner="br",a.setAttribute("aria-hidden","true"),e.append(i,a),i.addEventListener("pointerdown",s=>this.startResize(s,t,"tl")),a.addEventListener("pointerdown",s=>this.startResize(s,t,"br"))}buildSettingsUI(e){const t=en.map(a=>{const s=Ps[a],r=this.config.telemetry[a].enabled?"checked":"";return`<label class="hud-setting-check" for="hud-toggle-${a}">
        <span class="hud-setting-name"><strong>${s.name}</strong><small>${s.tag}</small></span>
        <input type="checkbox" id="hud-toggle-${a}" data-hud-toggle="${a}" ${r}>
      </label>`}).join("");e.innerHTML=`
      <div class="hud-settings-top">
        <label class="hud-stick-field" for="hud-stick-mode">
          <span class="hud-setting-name"><strong>${p("m0351")}</strong><small>STICKS</small></span>
          <select id="hud-stick-mode" aria-label="${p("m0352")}">
            <option value="mode2"${this.config.stickMode==="mode2"?" selected":""}>${p("m0353")}</option>
            <option value="mode1"${this.config.stickMode==="mode1"?" selected":""}>${p("m0354")}</option>
          </select>
        </label>
        <button type="button" id="hud-adjust-layout" class="hud-layout-trigger">${p("m0355")}<span>↗</span></button>
      </div>
      <div class="hud-settings-caption"><span>${p("m0356")}</span><small>${p("m0357")}</small></div>
      <div class="hud-settings-grid">${t}</div>`;const i=e.querySelector("#hud-stick-mode");i.onchange=()=>{const a=i.value==="mode1"?"mode1":"mode2";this.config.stickMode=a,so(this.storage,this.config),this.callbacks.onStickModeChange(a),lt("select")},e.querySelectorAll("[data-hud-toggle]").forEach(a=>{a.onchange=()=>{const s=a.dataset.hudToggle;this.config.telemetry[s].enabled=a.checked,so(this.storage,this.config),this.applyVisibility(),this.applyWidgetLayout(s),lt(a.checked?"on":"off")}}),e.querySelector("#hud-adjust-layout").onclick=()=>{this.enterEditMode()}}enterEditMode(){this.editingState||(this.draft=structuredClone(this.config),this.editingState=!0,this.root.dataset.hudEditing="true",this.editBar.hidden=!1,this.editHint.hidden=!1,this.callbacks.onEnterEdit(),this.applyVisibility(),this.applyAllLayouts(),lt("select"))}resetDraftPositions(){if(!this.editingState||!this.draft)return;const e=af();this.draft.sticks={...e.sticks};for(const t of en)this.draft.telemetry[t].x=e.telemetry[t].x,this.draft.telemetry[t].y=e.telemetry[t].y,this.draft.telemetry[t].scale=e.telemetry[t].scale;this.clearGuides(),this.applyAllLayouts(),lt("select")}commitEdit(){!this.editingState||!this.draft||(this.config=structuredClone(this.draft),this.draft=null,so(this.storage,this.config),this.finishEdit(),lt("confirm"))}cancelEdit(){this.editingState&&(this.draft=null,this.finishEdit(),lt("back"))}finishEdit(){this.editingState=!1,delete this.root.dataset.hudEditing,this.editBar.hidden=!0,this.editHint.hidden=!0,this.clearGuides(),this.applyVisibility(),this.applyAllLayouts(),this.callbacks.onExitEdit()}applyVisibility(){const e=this.activeConfig();for(const t of en){const i=this.widgets.get(t);i.hidden=!e.telemetry[t].enabled}}applyWidgetLayout(e){const t=this.widgets.get(e);if(!t||t.hidden)return;const i=this.placementOf(this.activeConfig(),e);t.style.setProperty("--item-scale",i.scale.toFixed(4));const a=this.root.clientWidth||window.innerWidth,s=this.root.clientHeight||window.innerHeight,r=t.offsetWidth,o=t.offsetHeight,{left:c,top:l}=ro(i,r,o,a,s);t.style.left=`${Math.round(c)}px`,t.style.top=`${Math.round(l)}px`}applyAllLayouts(){this.applyWidgetLayout("sticks");for(const e of en)this.applyWidgetLayout(e)}otherVisibleBoxes(e){const t=[];for(const[i,a]of this.widgets)i===e||a.hidden||t.push({left:a.offsetLeft,top:a.offsetTop,width:a.offsetWidth,height:a.offsetHeight});return t}showGuides(e,t){e!==null?(this.guideXEl.hidden=!1,this.guideXEl.style.left=`${Math.round(e)}px`):this.guideXEl.hidden=!0,t!==null?(this.guideYEl.hidden=!1,this.guideYEl.style.top=`${Math.round(t)}px`):this.guideYEl.hidden=!0}clearGuides(){this.guideXEl.hidden=!0,this.guideYEl.hidden=!0}bindWidgetPointer(e,t){e.addEventListener("pointerdown",i=>{if(!this.editingState||i.button!==0||i.target.closest(".hud-handle"))return;i.preventDefault(),i.stopPropagation();const a=this.activeConfig(),s=this.placementOf(a,t),r=i.pointerId,o=i.clientX,c=i.clientY,l=e.offsetLeft,d=e.offsetTop,h=e.offsetWidth,u=e.offsetHeight,m=this.otherVisibleBoxes(t);e.classList.add("is-active"),e.setPointerCapture(r);const v=g=>{if(g.pointerId!==r)return;const b=this.root.clientWidth||window.innerWidth,E=this.root.clientHeight||window.innerHeight,T=l+(g.clientX-o),x=d+(g.clientY-c),y=RM(T,x,h,u,m,b,E),S=Jd(y.left,y.top,h,u,b,E,s.scale);s.x=S.x,s.y=S.y;const A=ro(s,h,u,b,E);e.style.left=`${Math.round(A.left)}px`,e.style.top=`${Math.round(A.top)}px`,this.showGuides(y.guideX,y.guideY)},_=g=>{g.pointerId===r&&(e.classList.remove("is-active"),this.clearGuides(),e.removeEventListener("pointermove",v),e.removeEventListener("pointerup",_),e.removeEventListener("pointercancel",_))};e.addEventListener("pointermove",v),e.addEventListener("pointerup",_),e.addEventListener("pointercancel",_)},!0)}startResize(e,t,i){if(!this.editingState||e.button!==0)return;e.preventDefault(),e.stopPropagation();const a=this.widgets.get(t),s=this.activeConfig(),r=this.placementOf(s,t),o=e.pointerId,c=r.scale,l=a.offsetLeft,d=a.offsetTop,h=Math.max(24,a.offsetWidth),u=Math.max(24,a.offsetHeight),m=i==="br"?l:l+h,v=i==="br"?d:d+u,_=h*h+u*u;a.classList.add("is-active"),e.currentTarget.setPointerCapture(o);const g=e.currentTarget,b=T=>{if(T.pointerId!==o)return;const x=this.root.clientWidth||window.innerWidth,y=this.root.clientHeight||window.innerHeight,S=this.root.getBoundingClientRect(),A=T.clientX-S.left,w=T.clientY-S.top,R=i==="br"?A-m:m-A,P=i==="br"?w-v:v-w,I=(R*h+P*u)/_,N=Ks(c*Math.max(.25,I));a.style.setProperty("--item-scale",N.toFixed(4));const O=a.offsetWidth,L=a.offsetHeight,B=i==="br"?m:m-O,q=i==="br"?v:v-L,$=Jd(B,q,O,L,x,y,N);r.x=$.x,r.y=$.y,r.scale=$.scale;const ne=ro(r,O,L,x,y);a.style.left=`${Math.round(ne.left)}px`,a.style.top=`${Math.round(ne.top)}px`},E=T=>{T.pointerId===o&&(a.classList.remove("is-active"),g.removeEventListener("pointermove",b),g.removeEventListener("pointerup",E),g.removeEventListener("pointercancel",E))};g.addEventListener("pointermove",b),g.addEventListener("pointerup",E),g.addEventListener("pointercancel",E)}observe(e,t,i=!1){var o,c,l;if(!i&&e-this.lastTelemetryTime<MM)return;this.lastTelemetryTime=e;const a=this.activeConfig(),s=AM(t);let r=!1;for(const d of en){if(!a.telemetry[d].enabled)continue;const h=s[d];if(this.lastText.get(d)===h)continue;this.lastText.set(d,h);const u=this.widgets.get(d),m=u.offsetWidth;this.valueEls.get(d).textContent=h,u.offsetWidth!==m&&(r=!0)}if(a.telemetry.wind.enabled&&this.windVaneEl&&this.windLabelEl){const d=((o=t.windWorld)==null?void 0:o.x)??0,h=((c=t.windWorld)==null?void 0:c.y)??0,u=((l=t.windWorld)==null?void 0:l.z)??0,m=Math.hypot(d,h,u),v=vM({x:d,z:u},t.pilot),_=v===null||m<.05;this.windVaneEl.classList.toggle("is-calm",_);const g=_?"":`rotate(${((180-v+360)%360).toFixed(1)}deg)`;g!==this.lastWindRot&&(this.lastWindRot=g,this.windVaneEl.style.transform=g);const b=_?Ps.wind.tag:p("hud.windTag",{v0:js(m),v1:Math.round(v)%360});if(b!==this.lastWindLabel){const E=this.widgets.get("wind"),T=E.offsetWidth;this.lastWindLabel=b,this.windLabelEl.textContent=b,E.offsetWidth!==T&&(r=!0)}}if(r&&!this.editingState)for(const d of en)this.applyWidgetLayout(d)}dispose(){var e;(e=this.activeResizeObserver)==null||e.call(this)}}const sf="roto.audio-mixer.v1",PM="rotorever.display.master-audio",LM=["master","model","ui","music","environment"],Ys=()=>({version:1,master:100,model:80,ui:80,music:80,environment:80});function Gn(n,e){return typeof n!="number"||!Number.isFinite(n)?e:Math.round(Math.max(0,Math.min(100,n)))}function rf(n){const e=Ys();if(!n||typeof n!="object"||Array.isArray(n))return e;const t=n;for(const i of LM)e[i]=Gn(t[i],e[i]);return e}function DM(n){try{const e=n==null?void 0:n.getItem(sf);if(e)return rf(JSON.parse(e));if((n==null?void 0:n.getItem(PM))==="0")return{...Ys(),master:0}}catch{}return Ys()}function Zd(n,e){try{if(!n)return!1;const t=rf(e);return n.setItem(sf,JSON.stringify(t)),!0}catch{return!1}}function kM(n,e=40,t=45){const i=Gn(n.master,100)/100,a=Gn(n.model,80),s=Gn(n.ui,80),r=Gn(n.music,80)/100,o=Gn(n.environment,80)/100,c=Math.max(0,Math.min(100,e*i*(a/80))),l=Math.max(0,Math.min(100,t*i*(s/80)));return{modelEnabled:i>0&&a>0,modelProfileVolume:c,uiEnabled:i>0&&s>0,uiVolume:Math.round(l*100)/100,musicGain:Math.max(0,Math.min(1,i*r)),environmentGain:Math.max(0,Math.min(1,i*o))}}const Ss=[{key:"master",title:p("m0446"),tag:"MASTER",desc:p("m0447")},{key:"model",title:p("m0448"),tag:"MODEL",desc:p("m0449")},{key:"ui",title:p("m0450"),tag:"INTERFACE",desc:p("m0451")},{key:"music",title:p("m0452"),tag:"MUSIC",desc:p("m0453")},{key:"environment",title:p("m0454"),tag:p("m0455"),desc:p("m0456")}];function IM(n,e,t,i){n.innerHTML=`
    <div class="sim-settings-caption">
      <span>${p("m0457")} <small>${p("m0458")}</small></span>
      <button type="button" class="text-button sim-reset-btn" data-action="reset-audio">${p("m0026")}</button>
    </div>
    <div class="sim-settings-list is-compact">
      ${Ss.map(c=>`
        <div class="sim-setting-card is-slider is-compact" data-mixer-row="${c.key}">
          <label class="sim-setting-info" for="audio-vol-${c.key}">
            <span class="sim-setting-title"><strong>${c.title}</strong><small>${c.tag}</small></span>
            <span class="sim-setting-desc">${c.desc}</span>
          </label>
          <div class="sim-slider-wrap">
            <div class="sim-range-box">
              <input type="range" id="audio-vol-${c.key}" data-mixer-input="${c.key}" min="0" max="100" step="1" value="${e[c.key]}" aria-label="${c.title}">
            </div>
            <output for="audio-vol-${c.key}" data-mixer-output="${c.key}">${e[c.key]}%</output>
          </div>
        </div>`).join("")}
    </div>`;const a=new Map,s=new Map;for(const c of Ss)a.set(c.key,n.querySelector(`[data-mixer-input="${c.key}"]`)),s.set(c.key,n.querySelector(`[data-mixer-output="${c.key}"]`));const r=n.querySelector('[data-action="reset-audio"]'),o=()=>{const c=e.master===0;for(const l of Ss){const d=a.get(l.key),h=s.get(l.key),u=n.querySelector(`[data-mixer-row="${l.key}"]`),m=e[l.key];d.value=String(m),h.textContent=`${m}%`,h.classList.toggle("is-muted",m===0||l.key!=="master"&&c),u.classList.toggle("is-dimmed",l.key!=="master"&&c),ua(d)}};o();for(const c of Ss){const l=a.get(c.key);l.oninput=()=>{e[c.key]=Gn(l.valueAsNumber,e[c.key]),o(),Zd(t,e),i(e)}}r.onclick=()=>{Object.assign(e,Ys()),o(),Zd(t,e),i(e)}}const of="roto.training.v1";function Uo(n){const e=n&&typeof n=="object"?n:{};return{version:1,groundGuideEnabled:e.groundGuideEnabled!==!1,rotorGuideEnabled:e.rotorGuideEnabled===!0}}function FM(n){try{return Uo(JSON.parse((n==null?void 0:n.getItem(of))??"null"))}catch{return Uo(null)}}function NM(n,e){try{n==null||n.setItem(of,JSON.stringify(Uo(e)))}catch{}}const cf="roto.training-wind.v1";function UM(n){try{const e=n==null?void 0:n.getItem(cf);if(e)return Xs(JSON.parse(e))}catch{}return sc()}function OM(n,e){try{return n?(n.setItem(cf,JSON.stringify(Xs(e))),!0):!1}catch{return!1}}function ws(n){const e=$s(n,ma);return e===0?p("wind.dir.head"):e===90?p("wind.dir.left"):e===180?p("wind.dir.tail"):e===270?p("wind.dir.right"):e<45||e>=315?p("wind.dir.head"):e<135?p("wind.dir.left"):e<225?p("wind.dir.tail"):p("wind.dir.right")}function BM(n){return n===0?p("wind.preset.head"):n===90?p("wind.preset.left"):n===180?p("wind.preset.tail"):p("wind.preset.right")}class GM{constructor(e,t,i,a,s,r){f(this,"dock",document.createElement("section"));f(this,"toolbar",document.createElement("div"));f(this,"precision");f(this,"wind");f(this,"groundToggle");f(this,"rotorToggle");f(this,"spotToggle");f(this,"spotSubpanel");f(this,"radiusBadge");f(this,"radiusPresets");f(this,"radiusRangeBox");f(this,"radiusRange");f(this,"radiusOutput");f(this,"windToggle");f(this,"windSubpanel");f(this,"windBadge");f(this,"windLiveArrow");f(this,"windLiveText");f(this,"windResetBtn");f(this,"windIntensityMeta");f(this,"windIntensityBox");f(this,"windIntensityRange");f(this,"windIntensityOutput");f(this,"windGustToggle");f(this,"windRandomDirToggle");f(this,"windDirField");f(this,"windDirMeta");f(this,"windDirPresets");f(this,"windDirBox");f(this,"windDirRange");f(this,"windDirOutput");f(this,"settings");f(this,"precisionConfig");f(this,"windConfig");f(this,"modeActive",!1);f(this,"suppressed",!1);f(this,"scrubbing",!1);f(this,"lastWindUiMs",-1/0);f(this,"guide");f(this,"groundGuide");f(this,"rotorGuide");f(this,"storage");f(this,"onActivity");f(this,"onEndScrub");this.guide=a,this.groundGuide=s,this.rotorGuide=r,this.storage=t,this.onActivity=i,this.settings=FM(t),this.precisionConfig=Kw(t),this.windConfig=UM(t),this.precision=new Jw(this.precisionConfig),this.wind=new yM(this.windConfig),this.dock.className="training-dock hud-autohide",this.dock.setAttribute("aria-label",p("m0717")),this.toolbar.className="training-panel-card training-tools-card",this.toolbar.setAttribute("role","region"),this.toolbar.setAttribute("aria-label",p("m0718")),this.toolbar.innerHTML=`
      <div class="training-group">
        <div class="training-group-title">${p("training.group.visual")}</div>
        <button type="button" class="training-check-row" data-action="ground" aria-pressed="false">
          <span class="training-checkbox" aria-hidden="true"></span>
          <span class="training-row-label">${p("training.groundGuide")}</span>
        </button>
        <button type="button" class="training-check-row" data-action="rotor" aria-pressed="false">
          <span class="training-checkbox" aria-hidden="true"></span>
          <span class="training-row-label">${p("training.rotorGuide")}</span>
        </button>
        <div class="training-accordion-item">
          <button type="button" class="training-check-row" data-action="spot" aria-pressed="false">
            <span class="training-checkbox" aria-hidden="true"></span>
            <span class="training-row-label">${p("m0721")}</span>
            <span class="training-row-meta" data-spot-badge hidden>1.5m</span>
          </button>
          <div class="training-accordion-body" data-subpanel="spot" hidden>
            <div class="training-presets" role="group" aria-label="${p("m0732")}">
              ${jw.map(c=>`<button type="button" class="training-preset" data-radius="${c}" data-ui-sound="select" aria-pressed="false">${c.toFixed(1)}m</button>`).join("")}
            </div>
            <div class="training-slider-row">
              <div class="training-range-box" data-spot-range-box>
                <input type="range" class="training-range-input" data-input="radius" min="${Rs}" max="${Po}" step="0.1" aria-label="${p("m0733")}">
              </div>
              <output class="training-slider-output" data-spot-output>1.5m</output>
            </div>
          </div>
        </div>
      </div>

      <div class="training-group">
        <div class="training-group-title">${p("training.group.environment")}</div>
        <div class="training-accordion-item">
          <button type="button" class="training-check-row" data-action="wind" aria-pressed="false">
            <span class="training-checkbox" aria-hidden="true"></span>
            <span class="training-row-label">${p("wind.title")}</span>
            <span class="training-row-meta" data-wind-badge hidden>${Ws}% · ${ma}°</span>
          </button>
          <div class="training-accordion-body" data-subpanel="wind" hidden>
            <div class="training-wind-head">
              <span class="training-wind-live">
                <span class="training-wind-arrow" data-wind-arrow aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 2L12.2 12.8L8 10.2L3.8 12.8L8 2Z" fill="currentColor"/>
                  </svg>
                </span>
                <span class="training-wind-live-text" data-wind-live>0.0 m/s</span>
              </span>
              <button type="button" class="training-wind-reset" data-action="wind-reset">${p("m0026")}</button>
            </div>
            <div class="training-wind-field">
              <div class="training-wind-label">
                <span>${p("wind.intensity")}</span>
                <span class="training-wind-meta" data-wind-intensity-meta></span>
              </div>
              <div class="training-slider-row">
                <div class="training-range-box" data-wind-intensity-box>
                  <input type="range" class="training-range-input" data-input="wind-intensity" min="${sa}" max="${qs}" step="1" aria-label="${p("wind.intensity")}">
                </div>
                <output class="training-slider-output" data-wind-intensity-output>${Ws}%</output>
              </div>
            </div>
            <div class="training-wind-toggles">
              <button type="button" class="training-wind-chip" data-action="wind-gust" aria-pressed="false" title="${p("wind.randomGustDesc")}">
                <span class="training-indicator" aria-hidden="true"></span><span>${p("wind.randomGust")}</span>
              </button>
              <button type="button" class="training-wind-chip" data-action="wind-random-dir" aria-pressed="false" title="${p("wind.randomDirDesc")}">
                <span class="training-indicator" aria-hidden="true"></span><span>${p("wind.randomDir")}</span>
              </button>
            </div>
            <div class="training-wind-field" data-wind-dir-field>
              <div class="training-wind-label">
                <span>${p("wind.direction")}</span>
                <span class="training-wind-meta" data-wind-dir-meta></span>
              </div>
              <div class="training-wind-presets" role="group" aria-label="${p("wind.directionPresets")}">
                ${pM.map(c=>`<button type="button" class="training-preset" data-wind-dir="${c}" data-ui-sound="select" aria-pressed="false">${BM(c)}</button>`).join("")}
              </div>
              <div class="training-slider-row">
                <div class="training-range-box" data-wind-dir-box>
                  <input type="range" class="training-range-input" data-input="wind-dir" min="0" max="359" step="1" aria-label="${p("wind.direction")}">
                </div>
                <output class="training-slider-output" data-wind-dir-output>${ma}°</output>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.groundToggle=this.toolbar.querySelector('[data-action="ground"]'),this.rotorToggle=this.toolbar.querySelector('[data-action="rotor"]'),this.spotToggle=this.toolbar.querySelector('[data-action="spot"]'),this.spotSubpanel=this.toolbar.querySelector('[data-subpanel="spot"]'),this.radiusBadge=this.toolbar.querySelector("[data-spot-badge]"),this.radiusPresets=[...this.spotSubpanel.querySelectorAll("[data-radius]")],this.radiusRangeBox=this.spotSubpanel.querySelector("[data-spot-range-box]"),this.radiusRange=this.spotSubpanel.querySelector('[data-input="radius"]'),this.radiusOutput=this.spotSubpanel.querySelector("[data-spot-output]"),this.windToggle=this.toolbar.querySelector('[data-action="wind"]'),this.windSubpanel=this.toolbar.querySelector('[data-subpanel="wind"]'),this.windBadge=this.toolbar.querySelector("[data-wind-badge]"),this.windLiveArrow=this.windSubpanel.querySelector("[data-wind-arrow]"),this.windLiveText=this.windSubpanel.querySelector("[data-wind-live]"),this.windResetBtn=this.windSubpanel.querySelector('[data-action="wind-reset"]'),this.windIntensityMeta=this.windSubpanel.querySelector("[data-wind-intensity-meta]"),this.windIntensityBox=this.windSubpanel.querySelector("[data-wind-intensity-box]"),this.windIntensityRange=this.windSubpanel.querySelector('[data-input="wind-intensity"]'),this.windIntensityOutput=this.windSubpanel.querySelector("[data-wind-intensity-output]"),this.windGustToggle=this.windSubpanel.querySelector('[data-action="wind-gust"]'),this.windRandomDirToggle=this.windSubpanel.querySelector('[data-action="wind-random-dir"]'),this.windDirField=this.windSubpanel.querySelector("[data-wind-dir-field]"),this.windDirMeta=this.windSubpanel.querySelector("[data-wind-dir-meta]"),this.windDirPresets=[...this.windSubpanel.querySelectorAll("[data-wind-dir]")],this.windDirBox=this.windSubpanel.querySelector("[data-wind-dir-box]"),this.windDirRange=this.windSubpanel.querySelector('[data-input="wind-dir"]'),this.windDirOutput=this.windSubpanel.querySelector("[data-wind-dir-output]");const o=document.createElement("div");o.className="training-dock-stack",o.append(this.toolbar),this.dock.append(o),e.append(this.dock),this.onEndScrub=()=>{this.scrubbing&&(this.scrubbing=!1,this.radiusRange.blur(),this.windIntensityRange.blur(),this.windDirRange.blur(),this.onActivity())},this.bindEvents(),this.sync()}get precisionConfiguration(){return this.precision.configuration}get windConfiguration(){return this.wind.configuration}get windActive(){return this.modeActive?this.windConfig.enabled:!1}get spotPenalty(){return this.modeActive&&!this.suppressed&&this.precision.configuration.spotEnabled?this.precision.frame.spotPenalty:0}get drawerOpen(){return!1}get isInteracting(){return this.scrubbing}bindEvents(){this.groundToggle.onclick=()=>{this.settings.groundGuideEnabled=!this.settings.groundGuideEnabled,this.commitSettings()},this.rotorToggle.onclick=()=>{this.settings.rotorGuideEnabled=!this.settings.rotorGuideEnabled,this.commitSettings()},this.spotToggle.onclick=()=>{this.precisionConfig.spotEnabled=!this.precisionConfig.spotEnabled,this.commitPrecision(!0)};for(const e of this.radiusPresets)e.onclick=()=>{this.precisionConfig.spotRadius=Number(e.dataset.radius),this.commitPrecision(!0)};this.radiusRange.addEventListener("pointerdown",()=>{this.scrubbing=!0,this.onActivity()}),this.radiusRange.oninput=()=>{this.precisionConfig.spotRadius=Number(this.radiusRange.value),this.commitPrecision(!0)},this.windToggle.onclick=()=>{this.windConfig.enabled=!this.windConfig.enabled,this.commitWind()},this.windResetBtn.onclick=()=>{const e=this.windConfig.enabled;this.windConfig={...sc(),enabled:e},this.commitWind()},this.windIntensityRange.addEventListener("pointerdown",()=>{this.scrubbing=!0,this.onActivity()}),this.windIntensityRange.oninput=()=>{this.windConfig.intensity=Qu(this.windIntensityRange.valueAsNumber,this.windConfig.intensity),this.commitWind()},this.windGustToggle.onclick=()=>{this.windConfig.randomGust=!this.windConfig.randomGust,this.commitWind()},this.windRandomDirToggle.onclick=()=>{this.windConfig.randomDirection=!this.windConfig.randomDirection,this.commitWind()};for(const e of this.windDirPresets)e.onclick=()=>{this.windConfig.randomDirection||(this.windConfig.directionDeg=$s(Number(e.dataset.windDir),this.windConfig.directionDeg),this.commitWind())};this.windDirRange.addEventListener("pointerdown",()=>{this.windConfig.randomDirection||(this.scrubbing=!0,this.onActivity())}),this.windDirRange.oninput=()=>{this.windConfig.randomDirection||(this.windConfig.directionDeg=$s(this.windDirRange.valueAsNumber,this.windConfig.directionDeg),this.commitWind())},window.addEventListener("pointerup",this.onEndScrub),window.addEventListener("pointercancel",this.onEndScrub),this.dock.addEventListener("keydown",e=>{["Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.stopPropagation()}),this.dock.addEventListener("pointerdown",()=>this.onActivity())}closeDrawer(){}setModeActive(e){e!==this.modeActive&&(this.modeActive=e,e&&this.precision.resetStats(),this.sync(),this.onActivity())}setContext(e){this.suppressed!==e&&(this.suppressed=e,this.sync())}resetRun(){this.precision.resetStats()}stepWind(e,t){return this.wind.step(e,t,this.modeActive)}syncLiveWind(e,t=!1){if(!this.modeActive||!this.windConfig.enabled||!t&&e-this.lastWindUiMs<100)return;this.lastWindUiMs=e;const i=this.wind.sample,a=Math.round(i.directionDeg)%360,s=i.beaufort,r=(180-i.directionDeg+360)%360;this.windLiveArrow.style.transform=`rotate(${r.toFixed(1)}deg)`,this.windLiveText.textContent=p("wind.liveReadout",{v0:s,v1:i.speed.toFixed(1),v2:a}),this.windBadge.textContent=this.windConfig.randomDirection?`${this.windConfig.intensity}% · ${p("wind.randomShort")} ${a}°`:`${this.windConfig.intensity}% · ${a}°`,this.windConfig.randomDirection&&(this.windDirMeta.textContent=`${p("wind.randomShort")} · ${ws(a)} ${a}°`)}observe(e,t,i,a,s){var l;if(!(this.modeActive&&!this.suppressed))return;const o=this.precision.configuration;if(!o.spotEnabled)return;const c=s?(l=this.guide)==null?void 0:l.boundaryDistance(e,s,o.anchorX,o.anchorZ):void 0;this.precision.evaluate(e,t,i,a,c)}renderGuide(e){var s,r;const t=this.modeActive&&!this.suppressed,i=this.precision.configuration,a=t&&i.spotEnabled;(s=this.guide)==null||s.setVisible(a),a&&((r=this.guide)==null||r.update(i,this.precision.frame,e))}commitSettings(){NM(this.storage,this.settings),this.sync(),this.onActivity()}commitPrecision(e){this.precision.setConfig(this.precisionConfig,e),this.precisionConfig={...this.precision.configuration},Yw(this.storage,this.precisionConfig),this.sync(),this.onActivity()}commitWind(){this.wind.setConfig(this.windConfig),this.windConfig={...this.wind.configuration},OM(this.storage,this.windConfig),this.sync(),this.onActivity()}sync(){var T,x,y;const e=this.modeActive&&!this.suppressed,t=this.precision.configuration,i=this.windConfig;this.dock.hidden=!e,this.groundToggle.setAttribute("aria-pressed",String(this.settings.groundGuideEnabled)),this.rotorToggle.setAttribute("aria-pressed",String(this.settings.rotorGuideEnabled)),this.spotToggle.setAttribute("aria-pressed",String(t.spotEnabled)),this.spotSubpanel.hidden=!t.spotEnabled,this.radiusBadge.hidden=!t.spotEnabled;const a=`${t.spotRadius.toFixed(1)}m`;this.radiusBadge.textContent=a,this.radiusRange.value=String(t.spotRadius),this.radiusRange.setAttribute("aria-valuetext",a),this.radiusOutput.textContent=a;const s=(t.spotRadius-Rs)/Math.max(1e-6,Po-Rs);this.radiusRangeBox.style.setProperty("--range-fill",`${(Math.max(0,Math.min(1,s))*100).toFixed(2)}%`);for(const S of this.radiusPresets)S.setAttribute("aria-pressed",String(Math.abs(Number(S.dataset.radius)-t.spotRadius)<.05));this.windToggle.setAttribute("aria-pressed",String(i.enabled)),this.windSubpanel.hidden=!i.enabled,this.windBadge.hidden=!i.enabled;const r=ef(i.intensity),o=js(r),c=`${i.intensity}%`,l=p("wind.levelSpeed",{v0:o,v1:r.toFixed(1)});this.windIntensityMeta.textContent=l,this.windIntensityRange.value=String(i.intensity),this.windIntensityRange.setAttribute("aria-valuetext",`${c} · ${l}`),this.windIntensityOutput.textContent=c;const d=(i.intensity-sa)/Math.max(1e-6,qs-sa);this.windIntensityBox.style.setProperty("--range-fill",`${(Math.max(0,Math.min(1,d))*100).toFixed(2)}%`),this.windGustToggle.setAttribute("aria-pressed",String(i.randomGust)),this.windRandomDirToggle.setAttribute("aria-pressed",String(i.randomDirection));const h=i.randomDirection;this.windDirField.classList.toggle("is-disabled",h),this.windDirRange.disabled=h,this.windDirRange.value=String(i.directionDeg);const u=`${i.directionDeg}°`;this.windDirRange.setAttribute("aria-valuetext",`${ws(i.directionDeg)} ${u}`),this.windDirOutput.textContent=u;const m=i.directionDeg/359;this.windDirBox.style.setProperty("--range-fill",`${(Math.max(0,Math.min(1,m))*100).toFixed(2)}%`);for(const S of this.windDirPresets)S.disabled=h,S.setAttribute("aria-pressed",String(!h&&Number(S.dataset.windDir)===i.directionDeg));if(!h)this.windDirMeta.textContent=`${ws(i.directionDeg)} ${u}`,this.windBadge.textContent=`${i.intensity}% · ${u}`;else{const S=Math.round(this.wind.sample.directionDeg)%360;this.windDirMeta.textContent=`${p("wind.randomShort")} · ${ws(S)} ${S}°`,this.windBadge.textContent=`${i.intensity}% · ${p("wind.randomShort")} ${S}°`}const v=h?this.wind.sample.directionDeg:i.directionDeg,_=i.enabled&&this.wind.sample.speed>0?this.wind.sample.speed:r,g=js(_),b=(180-v+360)%360;this.windLiveArrow.style.transform=`rotate(${b.toFixed(1)}deg)`,this.windLiveText.textContent=p("wind.liveReadout",{v0:g,v1:_.toFixed(1),v2:Math.round(v)%360});const E=e&&t.spotEnabled;(T=this.guide)==null||T.setVisible(E),(x=this.groundGuide)==null||x.setVisible(e&&this.settings.groundGuideEnabled),(y=this.rotorGuide)==null||y.setVisible(e&&this.settings.rotorGuideEnabled)}dispose(){var e,t,i;window.removeEventListener("pointerup",this.onEndScrub),window.removeEventListener("pointercancel",this.onEndScrub),(e=this.guide)==null||e.setVisible(!1),(t=this.groundGuide)==null||t.setVisible(!1),(i=this.rotorGuide)==null||i.setVisible(!1),this.dock.remove()}}async function HM(n,e){var un;const t=await $_(navigator);document.querySelector("#app").innerHTML=`
    <main class="flight-view" aria-label="${p("m0191")}">
      <div id="viewport"></div>
      <nav id="flight-menu" class="flight-menu hud-top-bar" aria-label="${p("m0192")}">
        <button type="button" id="vr-toggle" class="menu-toggle hud-autohide" hidden>
          <svg aria-hidden="true" width="20" height="18" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
            <path d="M5.5 3.5h13c2 0 3.1 1.2 3.4 3.1l.8 7.1a2.6 2.6 0 0 1-2.6 2.9h-4.3l-2.6-3.1a1.6 1.6 0 0 0-2.4 0l-2.6 3.1H3.9a2.6 2.6 0 0 1-2.6-2.9l.8-7.1c.3-1.9 1.4-3.1 3.4-3.1Z"/>
            <circle cx="7" cy="9.6" r="1.5"/><circle cx="17" cy="9.6" r="1.5"/>
          </svg>
          <span>${p("vr.enter")}</span>
        </button>
        <button id="aircraft-settings" class="menu-toggle hud-autohide" aria-label="${p("m0193")}" aria-haspopup="dialog" aria-expanded="false" aria-controls="aircraft-dialog"><kbd>Esc</kbd><span>${p("m0194")}</span></button>
      </nav>
      <div id="notice" class="notice" role="status" hidden></div>
      <div id="pilot-strike-overlay" class="pilot-strike-overlay" role="alert" aria-live="assertive" hidden>
        <div class="pilot-strike-band">
          <div class="pilot-strike-kanji" aria-hidden="true">
            <svg viewBox="0 0 39 39" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.7598 1.91992C18.6798 2.15989 18.5336 2.33376 18.3203 2.44043C18.107 2.5471 17.7068 2.58721 17.1201 2.56055C16.5735 3.34482 15.9719 4.11679 15.3193 4.87988H21.04L24 1.95996L29.04 6.28027C28.8801 6.46687 28.6803 6.60067 28.4404 6.68066C28.2005 6.73398 27.8669 6.78653 27.4404 6.83984C26.6404 7.39984 25.7464 7.98725 24.7598 8.60059C23.7732 9.21383 22.7596 9.80043 21.7197 10.3604C21.0648 10.713 20.4139 11.0311 19.7695 11.3203H29.1201L32.1201 7.24023C32.1201 7.24023 32.3064 7.38737 32.6797 7.68066C33.053 7.97396 33.5202 8.35993 34.0801 8.83984C34.6667 9.29315 35.2666 9.78701 35.8799 10.3203C36.4932 10.8536 37.0539 11.3465 37.5605 11.7998C37.4539 12.2264 37.0669 12.4404 36.4004 12.4404H10.7598V19.04C10.7598 20.5599 10.6537 22.1867 10.4404 23.9199C10.2538 25.6265 9.81342 27.3468 9.12012 29.0801C8.45346 30.8134 7.41331 32.4667 6 34.04C4.58669 35.6133 2.68021 37.0002 0.280273 38.2002L0 37.8799C1.5466 36.0399 2.66704 34.0666 3.36035 31.96C4.08027 29.8268 4.54643 27.6536 4.75977 25.4404C4.9731 23.2271 5.08008 21.0934 5.08008 19.04V13.1904C3.54167 14.0315 1.95591 14.743 0.320312 15.3203L0.0800781 15C1.57338 13.9067 3.01375 12.5466 4.40039 10.9199C5.81356 9.26674 7.0803 7.49371 8.2002 5.60059C9.3202 3.70725 10.1865 1.84 10.7998 0L18.7598 1.91992ZM32.7998 17.8398C32.6665 17.9998 32.4802 18.1469 32.2402 18.2803C32.0003 18.3869 31.6802 18.4672 31.2803 18.5205C31.2269 20.5737 31.1333 22.2406 31 23.5205C30.8667 24.8004 30.6403 25.8006 30.3203 26.5205C30.0003 27.2404 29.5466 27.8002 28.96 28.2002C28.4 28.5735 27.7466 28.8668 27 29.0801C26.2534 29.2667 25.3201 29.3603 24.2002 29.3604C24.2002 28.6137 24.1601 27.947 24.0801 27.3604C24.0267 26.747 23.8539 26.2666 23.5605 25.9199C23.2939 25.5733 22.9337 25.28 22.4805 25.04C22.0538 24.7734 21.5065 24.547 20.8398 24.3604V23.9199C21.1865 23.9466 21.5867 23.9733 22.04 24C22.4934 24.0267 22.9203 24.0534 23.3203 24.0801H24.2803C24.7335 24.0801 25.0536 23.9998 25.2402 23.8398C25.4801 23.6262 25.6531 22.9461 25.7598 21.7998C25.8485 20.8236 25.9169 19.4505 25.9688 17.6807H18.6797V31.2402C18.6797 31.5067 18.7333 31.7199 18.8398 31.8799C18.9732 32.0399 19.2005 32.1602 19.5205 32.2402C19.8671 32.2935 20.3336 32.3203 20.9199 32.3203H29.4404C30.2669 32.2936 30.8937 32.2669 31.3203 32.2402C31.7202 32.2136 32.0537 32.1601 32.3203 32.0801C32.5868 32.0001 32.8134 31.8671 33 31.6807C33.2933 31.3607 33.6267 30.8535 34 30.1602C34.4 29.4669 34.8403 28.5737 35.3203 27.4805H35.7197L35.8799 31.7207C36.7599 32.014 37.3597 32.334 37.6797 32.6807C37.9996 33.0273 38.1601 33.4534 38.1602 33.96C38.1602 34.5733 37.9863 35.0938 37.6396 35.5205C37.2929 35.947 36.6795 36.294 35.7998 36.5605C34.9465 36.8538 33.7466 37.0535 32.2002 37.1602C30.6802 37.2935 28.7202 37.3603 26.3203 37.3604H20.4004C18.5871 37.3604 17.1467 37.24 16.0801 37C15.0402 36.76 14.2932 36.2938 13.8398 35.6006C13.4132 34.9073 13.2002 33.8804 13.2002 32.5205V14.3203L19.2402 16.5605H25.6006L28.2402 14.1201L32.7998 17.8398ZM14.3164 6C13.7869 6.5655 13.2289 7.12712 12.6396 7.68066C11.5656 8.68962 10.4259 9.63756 9.22266 10.5273L11.6006 11.3203H18.5186C18.8391 10.8147 19.16 10.2416 19.4805 9.60059C19.9071 8.72059 20.293 7.85333 20.6396 7C20.7968 6.64084 20.9386 6.30719 21.0674 6H14.3164Z" fill="currentColor"/>
            </svg>
          </div>
          <div class="pilot-strike-sub">${p("m0195")}</div>
        </div>
      </div>
      <div class="sticks" aria-label="${p("m0196")}">
        <div id="left-stick" class="stick" aria-label="${p("m0197")}"><span class="stick-dot" aria-hidden="true"></span></div>
        <div id="right-stick" class="stick" aria-label="${p("m0198")}"><span class="stick-dot" aria-hidden="true"></span></div>
      </div>
    </main>`;const i=ie=>document.getElementById(ie),a=document.querySelector(".flight-view");let s=null;try{s=window.localStorage}catch{}const r=s;es();const o=cy(window.location.search),c=qo(o),l=c[0]??dn;let d=null;try{d=(r==null?void 0:r.getItem(Ol))??null}catch{}let h=ly(c,d,n==null?void 0:n.aircraftId),u=Gs(r,h.manifest.id);const m=cS(r),v=Ey(r),_=FS(r),g=S_(r),b=Py(r),E=DM(r),T=new Q1(r),x=new LS(Os(h,m)),y=y1(),S=y.volume,A=gm(),w=(window.__FTR_LOCAL_AUDIO=new D1(y,"/ftr-ipad-9x4k2/FlighTR/audio/",A.session)),R=new k1(A.session),P=PS();let I=Do(r,h);ko(x,P,I),P.motor=!0;const N=new kS,O=OS();let L,B=Ft;const q=d1(r),$={position:{...x.state.position},attitude:{...x.state.attitude}};function ne(){Object.assign($.position,x.state.position),Object.assign($.attitude,x.state.attitude)}let k;try{k=new b_(i("viewport"),h,_)}catch(ie){throw e==null||e.fail(p("m0199")),i("viewport").innerHTML=`<div class="webgl-error">${p("m0199")}</div>`,ie}k.groundCamera.configure(b),k.onDebrisImpact=ie=>w.playDebrisImpact(ie.material,ie.intensity),w.heightAt=(ie,Oe)=>k.field.heightAt(ie,Oe);let re=0,ae=0,me="";const le=()=>{e==null||e.setProgress(.22+re*.38+ae*.4)},ze=k.loadModel(h,(n==null?void 0:n.aircraftId)===h.manifest.id?n.scene:void 0,ie=>{re=ie,le()}).then(async ie=>{if(!ie&&h!==l&&await k.loadModel(l)&&(h=l,u=Gs(r,h.manifest.id),I=Do(r,h),Ld(x,P,h,I,m),ve.setAircraft(h,I,u),X.setAircraft(h,u),Qe(!1),me=p("m0200"),ie=!0),ie&&u){try{await k.setLivery(u)}catch{}k.activeLiveryId!==u&&(u=k.activeLiveryId,ve.setLivery(u),X.setAircraft(h,u))}re=1,le(),ie||(me=p("m0201"))});let Xe=0;const Re=1.8,Q=2.4;let Y=!1,we=Re,Ie=0,be=0,Ve=-1;const tt=[p("m0202"),p("m0203"),p("m0204"),p("m0205"),p("m0206"),p("m0207"),p("m0208"),p("m0209")],qe=i("pilot-strike-overlay"),Ke=qe.querySelector(".pilot-strike-sub");function nt(){be=0,qe.hidden=!0,qe.classList.remove("is-active")}function $e(ie){if(!(be>0)){if(x.state.crashed=!0,k.__ftrCrashed=!0,T.recordCrash(),ee.clear(),be=ie+6e3,Ke){let Oe=Math.floor(Math.random()*tt.length);Oe===Ve&&(Oe=(Oe+1)%tt.length),Ve=Oe,Ke.textContent=tt[Oe]}qe.hidden=!1,qe.classList.remove("is-active"),qe.offsetWidth,qe.classList.add("is-active"),w.setPaused(!0),w.playPilotStrike()}}function Je(ie){i("notice").textContent=ie,i("notice").hidden=!1,clearTimeout(Xe),Xe=window.setTimeout(()=>{i("notice").hidden=!0},5e3)}function Qe(ie,Oe=!1){var ft;x.setTerrain(Ao(B)),Y=!1,Ie=0,k.clearCrash(),nt(),Oe?(x.resetAfterCrash(ie&&v.quickReset),ee.update(0)):(ee.resetForFlight(),x.reset()),P.motor=ie;const ut=U?U.stepWind(0,B.field.pilot):null;ut&&ut.speed>0?(P.windWorld=ut.windWorld,P.wind=ut.speed,x.state.windWorld={...ut.windWorld}):(P.windWorld=void 0,P.wind=0,x.state.windWorld={x:0,y:0,z:0}),ne(),N.reset(),k.resetTrail(),T.resetSessionFlight(),U==null||U.resetRun(),k.groundCamera.snap(x.state.position),w.reset(),w.observeFlight(x.state,x.params,0),(ft=L==null?void 0:L.recorder)==null||ft.reset(x.state,P,x.params)}const fe=new Z_(r,t),ce=new Q_(()=>{if(!navigator.getGamepads)throw new Error("Gamepad API unavailable");return navigator.getGamepads()},ie=>{!(L!=null&&L.player)&&!(L!=null&&L.busy)&&Qe(!1),Je(ie)},fe),ee=new v_(P,()=>{},ie=>{ie==="Space"&&ce.output.motor===void 0&&(P.motor=!P.motor),ie==="KeyC"&&k.resetCamera(),ie==="KeyR"&&Y&&Ie<we-.25&&be===0&&Qe(te.dialog.open?!1:ce.output.motor??!0,!0)},()=>Mt.active&&!ce.active?Mt.touch.sticks:ce.output);function F(){ee.clear(),L==null||L.closeDrawer(),U==null||U.closeDrawer()}const Ae=()=>{w.unlock(),R.unlock()};(un=navigator.userActivation)!=null&&un.hasBeenActive&&Ae(),document.addEventListener("pointerdown",Ae,{capture:!0}),document.addEventListener("keydown",ie=>{!ie.repeat&&!ie.metaKey&&!ie.ctrlKey&&Ae()},{capture:!0});const ve=new l1(I,r,ie=>{I=structuredClone(ie),ko(x,P,ie),L==null||L.configuration(x.params)},F,h,()=>x.params,!0);ve.setLivery(u);let D=i1(r);const M=new r1(ve,dy,D);hy(M.settings.querySelector("#settings-other"),s),bm(M.settings.querySelector("#settings-other")),Ty(M.settings.querySelector("#settings-general"),v,r,ie=>{!ie.crashDamage&&Y&&(Ie=0)}),Ly(M.settings.querySelector("#settings-camera"),b,r,(ie,Oe)=>{k.groundCamera.configure(ie),Oe&&!k.cameraLocked&&k.resetCamera()});const H=async()=>{T.flush(),await(L==null?void 0:L.stop()),window.location.reload()},V=BS(M.settings.querySelector("#settings-graphics"),_,r,{initialAntialias:k.initialAntialias,readBufferSize:()=>k.drawingBufferSize(),isProceduralField:()=>k.field.procedural,onChange:ie=>{k.setGraphics(ie).catch(()=>Je(p("m0211"))),O.reset()},onReloadForAntialias:()=>{H()}}),J=M.settings.querySelector("#settings-vr-tab");J.hidden=!0;const se=T_(M.settings.querySelector("#settings-vr"),g,r);k.onResize=()=>V.refreshResolutionBadge();const he=document.getElementById("return-home");he&&(he.onclick=H);const X=new W_(ve,h,u,r,async(ie,Oe)=>{if(ie.manifest.id===h.manifest.id){if(!await k.setLivery(Oe))throw new Error(p("aircraft.liveryFailed"));return u=k.activeLiveryId,gd(r,ie.manifest.id,u),ve.setLivery(u),u}const ut=ve.savedTune(ie);if(Os(ie,m),await(L==null?void 0:L.stop()),!await k.loadModel(ie))throw new Error(p("m0212"));if(Oe)try{await k.setLivery(Oe)}catch{Je(p("aircraft.liveryFailed"))}h=ie,u=k.activeLiveryId,I=ut,Ld(x,P,ie,ut,m),ve.setAircraft(ie,ut,u),Qe(!1);try{r==null||r.setItem(Ol,ie.manifest.id)}catch{}return gd(r,ie.manifest.id,u),u},F,c),te=new e1(ce,fe,()=>{F(),P.motor=!1,P.collective=0},()=>{ee.clear()});M.bind(i("controller-settings"),te.dialog,()=>te.open());const ue=new Ny("/ftr-ipad-9x4k2/FlighTR/");k.__ftrFieldStore=ue;ue.prune(an);const De=new g1(ue,async ie=>{await(L==null?void 0:L.stop());const Oe=await k.loadField(ie,ue.source(ie));if(Oe==="unavailable"||Oe==="superseded")throw new Error(p("m0213"));B=ie,Qe(ce.output.motor??!0),h1(r,ie),Oe==="preview"&&Je(p("m0214"))},F,q);M.bind(i("field-settings"),De.dialog,()=>De.open());const _e=new vm(r),xe=new b1(_e,F,()=>te.open(),r);M.bind(i("welcome-help"),xe.dialog,()=>xe.open()),M.bind(xe.dialog.querySelector(".welcome-controller"),te.dialog,()=>te.open()),M.bind(i("simulator-settings"),M.settings,()=>M.settings.showModal());const He=u1(q,async ie=>{const Oe=await k.loadField(ie,ue.source(ie,(ut,ft)=>{ae=ft>0?ut/ft:1,le()}));return Oe!=="unavailable"&&Oe!=="superseded"}).then(async ie=>{B=ie.map,ie.ok&&Qe(ce.output.motor??!0),ae=1,le(),await De.loadedInitial(ie.map,ie.ok),ie.ok?ie.fallback&&(me=p("field.restoreFallback")):me=p("m0215")});let Ce,je,U;const ye=new fM(a,Je,()=>Ce==null?void 0:Ce.check());U=new GM(a,r,()=>Ce==null?void 0:Ce.check(),k.trainingPrecision,k.trainingGround,k.trainingRotor);const oe=()=>{const ie=y.soundEnabled,Oe=kM(E,S);y.soundEnabled=Oe.modelEnabled,y.volume=Oe.modelProfileVolume,w.setProfile(y),A.setSettings({enabled:Oe.uiEnabled,volume:Oe.uiVolume}),ye.setVolume(Oe.musicGain),R.setEnvironmentGain(Oe.environmentGain),Oe.modelEnabled&&!ie&&w.unlock()};oe(),IM(M.settings.querySelector("#settings-audio"),E,r,oe),Ce=new Y1(a,()=>!!(L!=null&&L.drawerOpen||L!=null&&L.busy||e!=null&&e.active||ye.isInteracting||U!=null&&U.isInteracting||je!=null&&je.editing));const Se=(ie,Oe)=>{if(D=ie,Oe&&n1(r,ie),U==null||U.setModeActive(ie==="training"),ie!=="training")P.windWorld=void 0,P.wind=0,x.state.windWorld={x:0,y:0,z:0},R.update(0,0);else if(U){const ut=U.stepWind(0,B.field.pilot);P.windWorld=ut.speed>0?ut.windWorld:void 0,P.wind=ut.speed,x.state.windWorld={...ut.windWorld},U.syncLiveWind(performance.now(),!0)}ye.setModeActive(ie==="music"&&!(L!=null&&L.player)),(ie==="music"||ie==="training")&&Ce.wake(3500)};M.onModeChange=ie=>Se(ie,!0),D!=="free"&&Se(D,!1);let Me=!1;Promise.allSettled([ze,He]).then(async()=>{e&&(await e.finish(),Qe(ce.output.motor??!0),Ce.wake(3e3)),Me=!0,_e.showOnLaunch&&M.openStandalone(xe.dialog,()=>xe.open()),me&&Je(me)}),L=new V1({snapshot:()=>({state:x.state,input:P,params:x.params}),metadata:()=>({appVersion:Nn.version,fieldId:B.field.id,model:k.modelId,aircraft:{id:h.manifest.id,revision:h.manifest.revision},pilot:B.field.pilot,params:x.params}),aircraftLabel:()=>zs(h),open:()=>{ee.clear()},notify:Je,onActivityChange:()=>Ce.check(),enter:async ie=>{var hi;await Promise.all([He,ze]);const Oe=Mo(c,((hi=ie.aircraft)==null?void 0:hi.id)??ie.model);if(ie.aircraft&&(!Oe||Oe.manifest.revision!==ie.aircraft.revision))throw new Error(p("m0216"));const ut=an.find(yi=>yi.field.id===ie.fieldId);if(!ut)throw new Error(p("m0217"));const ft=await k.loadField(ut,ue.source(ut));if(ft==="unavailable"||ft==="superseded")throw new Error(p("m0218"));if(Oe&&!await k.loadModel({...Oe,performance:{...Oe.performance,geometry:ie.params.geometry,centerOfMass:ie.params.centerOfMass}}))throw new Error(p("m0219"));ee.clear(),ee.enabled=!1,k.cameraLocked=!0,Y=!1,Ie=0,k.clearCrash(),k.clearScars(),k.camera.position.set(ie.pilot.x,ie.pilot.y,ie.pilot.z),ye.setModeActive(!1),M.setReplay(!0)},exit:async()=>{const ie=await k.loadField(B,ue.source(B));if(ie==="unavailable"||ie==="superseded")throw new Error(p("m0220"));if(!await k.loadModel(h))throw new Error(p("m0221"));u&&await k.setLivery(u).catch(()=>{}),k.cameraLocked=!1,ee.enabled=!0,M.setReplay(!1),ye.setModeActive(D==="music"),Qe(ce.output.motor??!0)},resetPlayback:()=>{w.reset(),k.resetTrail(),N.reset()}},i("flight-menu")),w.onFlightEvent=ie=>L==null?void 0:L.sound(ie);const de=new oM(T,F,s,c);M.bind(i("recording-settings"),de.dialog,()=>de.open());function Fe(ie=x.state,Oe=P){ee.mode==="mode2"?(i("left-stick").setAttribute("aria-label",p("m0222",{v0:Math.round(Oe.yaw*100),v1:di(ie.collective).toFixed(1)})),i("right-stick").setAttribute("aria-label",p("m0223",{v0:Math.round(Oe.roll*100),v1:Math.round(Oe.pitch*100)}))):(i("left-stick").setAttribute("aria-label",p("m0224",{v0:Math.round(Oe.yaw*100),v1:Math.round(Oe.pitch*100)})),i("right-stick").setAttribute("aria-label",p("m0225",{v0:Math.round(Oe.roll*100),v1:di(ie.collective).toFixed(1)})))}je=new CM(a,a.querySelector(".sticks"),M.settings.querySelector("#settings-hud"),r,{onStickModeChange:ie=>{ee.setStickMode(ie),Fe()},onEnterEdit:()=>{ee.clear(),L==null||L.closeDrawer(),U==null||U.closeDrawer(),M.suspendForHudEdit(),Ce.check()},onExitEdit:()=>{M.resumeFromHudEdit(),Ce.check()}});let Ue=p("m0226");const ht=new K1(i("performance-toggle"),r,k.renderer.getContext(),()=>{const ie=k.renderer,Oe=w.diagnostics;return{version:Nn.version,mode:Ue,aircraft:k.modelId,field:B.field.id,controller:ce.active?p("m0173"):p("m0227"),physicsHz:1/N.dt,integrationHz:500,remainderMs:N.accumulator*1e3,recording:!!(L!=null&&L.recorder),queuedBytes:(L==null?void 0:L.queuedBytes)??0,liveControls:!(L!=null&&L.player),controlSetup:L!=null&&L.player?null:{parameters:structuredClone(x.params),rates:{...P.rates},fbl:structuredClone(P.fbl),targetRPM:P.targetRPM,assist:P.assist,wind:P.wind},render:{calls:ie.info.render.calls,triangles:ie.info.render.triangles,geometries:ie.info.memory.geometries,textures:ie.info.memory.textures,width:ie.domElement.width,height:ie.domElement.height,pixelRatio:ie.getPixelRatio()},audio:{context:Oe.context,contextTime:Oe.contextTime,baseLatency:Oe.baseLatency,outputLatency:Oe.outputLatency,automationUpdates:Oe.automationUpdates,continuousNodes:Oe.continuousNodes,transientNodes:Oe.transientNodes,error:Oe.error}}},ie=>w.setMonitoring(ie)),We=ht.recorder;i("performance-toggle").addEventListener("click",()=>M.settings.close("flight"));let Ht=performance.now(),xt=0,An=Ht,xi=null;function hn(ie){Ht=performance.now(),N.reset(),O.reset(),ie&&!ce.active?ee.resetForFlight():ee.clear(),w.setBackground(Mt.background),R.setBackground(Mt.background),A.setHidden(Mt.background),Mt.background&&T.flush()}const Mt=new E_(k,i("vr-toggle"),{settings:g,onViewport:se,onSupport(ie){!ie&&J.getAttribute("aria-selected")==="true"&&M.settings.querySelector("#settings-general-tab").click(),J.hidden=!ie},beforeEnter(){return!Me||L!=null&&L.busy||X.busy?(Je(p("vr.wait")),!1):je.editing||document.querySelector("dialog[open]")?!1:(L==null||L.closeDrawer(),U==null||U.closeDrawer(),!0)},resetTiming:hn,notify:Je,wake:()=>Ce.wake(4e3)});document.addEventListener("visibilitychange",()=>hn(Mt.active)),window.addEventListener("pagehide",()=>T.flush());function Rn(ie,Oe){var C;if(!Mt.prepare(Oe,ie,ee.mode))return;const ut=L,ft=ut.player,hi=Mt.active;We.begin(ie),ce.poll(),We.mark("input");const yi=hi&&!ft&&!ce.active&&!Mt.touch.ready;hi&&!Mt.background&&!Mt.transitioning&&(ft?Mt.touch.primary&&i("replay-toggle").click():yi||(Mt.touch.primary&&ce.output.motor===void 0&&(P.motor=!P.motor),Mt.touch.reset&&Qe(ce.output.motor??P.motor)),Mt.showGuide(ee.mode,ce.active,!!ft,P.motor,yi,ce.output.motor!==void 0)),be>0&&(ft?nt():ie>=be&&Qe(te.dialog.open?!1:ce.output.motor??!0,!0));const Pt=be>0||!!(e!=null&&e.active)||je.editing||ve.dialog.open||M.settings.open||de.dialog.open||te.dialog.open||X.isOpen||X.busy||De.dialog.open||xe.dialog.open||ut.drawerOpen||ut.busy||Mt.background||yi||Mt.transitioning;U==null||U.setContext(Pt);const Ut=hi||Pt||O.shouldRender(ie,_.fpsLimit);Pt&&O.reset();const Fi=Math.max(0,(ie-Ht)/1e3);Ht=ie,ht.sampling&&We.inputPolled(ce.active?(C=ce.devices.find(G=>G.index===ce.activeIndex))==null?void 0:C.timestamp:void 0),te.update(ie),ve.updateInput(ce.active?ce.output:null),We.mark("ui"),ee.enabled=!ft&&!Pt;const fn=ce.output.profileIndex;if(!ft&&(ee.enabled||ve.dialog.open)&&fn!==void 0&&ve.selectRadioProfile(fn)&&ee.enabled&&Je(`Profile ${fn+1}`),!ce.active)xi=null;else if(!ft){const G=ce.output.functions??{};xi===null?xi={...G}:(ee.enabled&&(G.recordToggle&&!xi.recordToggle&&(L==null||L.toggle()),G.musicToggle&&!xi.musicToggle&&D==="music"&&ye.togglePlay(),G.musicRestart&&!xi.musicRestart&&D==="music"&&ye.restart()),xi={...G})}const Cn=!X.isOpen&&!X.busy,ji=k.setAircraftVisible(Cn),ui=hi||ji||!X.isOpen&&(!Pt&&Ut||Pt&&ie-An>=125),Ni=Fi;if(ui&&(An=ie),Ue=Pt?p("m0228"):ft?p("m0229"):p("m0226"),We.mark("other"),w.setPaused(Pt||!!(ft&&!ft.playing)),R.setPaused(Pt||!!ft),We.mark("audio"),ft){N.reset();const G=[];Pt||ft.advance(Fi,W=>{W.type==="sound"?G.push(W.sound):W.type==="reset"&&(w.reset(),k.resetTrail())});const K=ft.frame;!Pt&&ft.playing&&k.field.procedural&&K.state.rotorSpeed>20&&k.observeGrassCut(K.state),We.mark("recording");const j=!Pt&&ft.playing?Ni*ft.speed:0;if(U){const W=U.precisionConfiguration,Te=k.field.heightAt(W.anchorX,W.anchorZ),Le=k.field.heightAt(K.state.position.x,K.state.position.z),Ee=ft.params.geometry.skidHeight-ft.params.centerOfMass.y+.08,Ne=!K.state.grounded&&K.state.position.y-Le>Ee;U.observe(K.state.position,Te,Ne,j,K.state.attitude),U.renderGuide(k.field)}ee.paint(K.input),We.mark("ui"),ui&&ht.beginGpu(ie),k.render(K.state,K.state,1,j,ft.hasCamera?ft.camera:void 0,ui),ui&&(ht.endGpu(ie),We.rendered()),We.mark("render"),w.setTrainingPenalty((U==null?void 0:U.spotPenalty)??0),w.render(K.state,ft.params,{position:k.helicopter.position,attitude:k.helicopter.quaternion},{position:k.listener.position,attitude:k.listener.quaternion});for(const W of G)w.playEvent(W);We.mark("audio"),ie-xt>100&&(Fe(K.state,K.input),ut.update(),xt=ie),je.observe(ie,{state:K.state,groundY:k.field.heightAt(K.state.position.x,K.state.position.z),input:K.input,params:ft.params,pilot:k.field.pilot,profileIndex:ve.activeProfileIndex}),We.mark("ui")}else{Pt&&N.reset();const G=v.simulationSpeed/100;!Pt&&Y&&be===0&&(Ie-=Fi*Math.max(.6,G),Ie<=0&&Qe(te.dialog.open?!1:ce.output.motor??!0,!0));const K=N.droppedTime;We.mark("other");let j=0,W=Pt?1:N.advance(Fi*G,at=>{var Ei;if(x.state.crashed)return;j++,ee.update(at),We.mark("input");const bt=U?U.stepWind(at,B.field.pilot):null;bt&&bt.speed>0?(P.windWorld=bt.windWorld,P.wind=bt.speed):(P.windWorld=void 0,P.wind=0);const Rt=x.state.grounded;if(ne(),x.step(at,P),k.field.procedural&&x.state.rotorSpeed>20&&k.observeGrassCut(x.state),(x.state.bladeScrape>0||x.state.tailScrape>0||x.state.skidImpact>0||x.state.grounded||Rt||x.state.crashed)&&k.observeGroundScars(x.state,at,x.state.crashed),TS(x.state,x.params,B.field.pilot,B.field.groundY)){$e(ie);return}We.mark("physics"),We.physicsStep();const ke=x.params.geometry.skidHeight-x.params.centerOfMass.y+.08,Ot=k.field.heightAt(x.state.position.x,x.state.position.z),rt=x.state.position.y-Ot>ke,ei=x.state.rotorSpeed*30/Math.PI/Math.max(1,P.targetRPM),Kt=x.state.attitude,fi=1-2*(Kt.x*Kt.x+Kt.z*Kt.z)<-.15;if(T.observe(at,{airborne:rt,motorOn:P.motor,rpmFraction:ei,inverted:fi,aircraftId:h.manifest.id}),U){const mt=U.precisionConfiguration,Lt=k.field.heightAt(mt.anchorX,mt.anchorZ);U.observe(x.state.position,Lt,!x.state.grounded&&rt,at,x.state.attitude)}ht.controls.record(x.state,P,x.params),We.mark("other"),(Ei=ut.recorder)==null||Ei.step(at,x.state,P,x.params),We.mark("recording"),w.observeFlight(x.state,x.params,at),We.mark("audio")});!Pt&&j===0&&(ee.update(0),We.mark("input")),We.dropped(N.droppedTime-K);let Te=!1;x.state.crashed&&!Y&&be===0&&(w.playGroundCrash(Math.max(.35,Math.min(1.15,x.state.rotorSpeed/180)),x.state.bladeScrapeSteepness),T.recordCrash(),v.crashDamage?(k.triggerCrash(x.state),we=P.motor&&!k.crashDebris.powerCut?Q:Re,Ie=we):(we=0,Ie=0),Y=!0,Te=!0,W=1);const Le=Pt||x.state.crashed?void 0:N.accumulator;if(We.mark("other"),U){const at=U.precisionConfiguration,bt=k.field.heightAt(at.anchorX,at.anchorZ);if(j===0){const Rt=U.stepWind(0,B.field.pilot);P.windWorld=Rt.speed>0?Rt.windWorld:void 0,P.wind=Rt.speed,x.state.windWorld={...Rt.windWorld};const ke=k.field.heightAt(x.state.position.x,x.state.position.z),Ot=x.params.geometry.skidHeight-x.params.centerOfMass.y+.08,rt=!x.state.grounded&&x.state.position.y-ke>Ot;U.observe(x.state.position,bt,rt,0,x.state.attitude)}U.syncLiveWind(ie),U.renderGuide(k.field)}ee.paint(P),We.mark("ui");const Ee=ui||Te,Ne=Pt&&Y?0:Ni*G;Ee&&ht.beginGpu(ie),k.render(x.state,$,W,Ne,void 0,Ee,!0,Le,P.motor),Ee&&(ht.endGpu(ie),We.rendered(),An=ie),We.mark("render");const Be=ut.recorder;if(Be&&!Pt){const at=!x.state.grounded&&!x.state.crashed&&Le!==void 0?Be.time+Le:Math.max(0,Be.time-(1-W)*N.dt);Be.camera(at,k.camera.quaternion,k.camera.fov)}We.mark("recording"),w.setTrainingPenalty((U==null?void 0:U.spotPenalty)??0);const it=k.crashDebris.rotorSpeed,st=P.motor&&!k.crashDebris.powerCut&&it>5?x.params.motor.maxTorque*.42:0,Ge=Y?{...x.state,rotorSpeed:it,collective:0,cyclicPitch:0,discRoll:0,discPitch:0,motorTorque:st,mainRotorTorque:st,bladeScrape:k.crashDebris.bladeScrape,bladeScrapeSteepness:.7,tailScrape:0}:x.state,yt=k.crashDebris.active?{position:k.crashDebris.focusPosition,attitude:k.helicopter.quaternion}:{position:k.helicopter.position,attitude:k.helicopter.quaternion};w.render(Ge,x.params,yt,{position:k.listener.position,attitude:k.listener.quaternion});const Nt=Math.hypot(x.state.windWorld.x,x.state.windWorld.y,x.state.windWorld.z);R.update(Nt,Ni),We.mark("audio"),ie-xt>100&&(Fe(),ut.update(),xt=ie),je.observe(ie,{state:x.state,groundY:k.field.heightAt(x.state.position.x,x.state.position.z),input:P,params:x.params,pilot:B.field.pilot,windWorld:x.state.windWorld,profileIndex:ve.activeProfileIndex}),We.mark("ui")}ht.update(ie)}Fe(),je.observe(performance.now(),{state:x.state,groundY:k.field.heightAt(x.state.position.x,x.state.position.z),input:P,params:x.params,pilot:B.field.pilot,windWorld:x.state.windWorld,profileIndex:ve.activeProfileIndex},!0),k.renderer.setAnimationLoop(Rn)}const jM=Object.freeze(Object.defineProperty({__proto__:null,startFlight:HM},Symbol.toStringTag,{value:"Module"}));export{Ns as P,jM as a,Zy as f,XM as g,yn as l,mx as m,$M as r,Wl as s,lu as t};
