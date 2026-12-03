#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;

// Tunable shader parameters
uniform vec3 u_bgColor;
uniform vec3 u_lineColor;
uniform float u_scale;
uniform float u_levels;
uniform float u_lineWidth;

// --- 3D Classic Perlin Noise (Ken Perlin / Stefan Gustavson) ---
vec3 mod289(vec3 x) {
	return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
	return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
	return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
	return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
	return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float perlinNoise(vec3 P) {
	vec3 Pi0 = floor(P); // Integer part for indexing
	vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
	Pi0 = mod289(Pi0);
	Pi1 = mod289(Pi1);
	vec3 Pf0 = fract(P); // Fractional part for interpolation
	vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
	vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
	vec4 iy = vec4(Pi0.yy, Pi1.yy);
	vec4 iz0 = Pi0.zzzz;
	vec4 iz1 = Pi1.zzzz;

	vec4 ixy = permute(permute(ix) + iy);
	vec4 ixy0 = permute(ixy + iz0);
	vec4 ixy1 = permute(ixy + iz1);

	vec4 gx0 = ixy0 * (1.0 / 7.0);
	vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
	gx0 = fract(gx0);
	vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
	vec4 sz0 = step(gz0, vec4(0.0));
	gx0 -= sz0 * (step(0.0, gx0) - 0.5);
	gy0 -= sz0 * (step(0.0, gy0) - 0.5);

	vec4 gx1 = ixy1 * (1.0 / 7.0);
	vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
	gx1 = fract(gx1);
	vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
	vec4 sz1 = step(gz1, vec4(0.0));
	gx1 -= sz1 * (step(0.0, gx1) - 0.5);
	gy1 -= sz1 * (step(0.0, gy1) - 0.5);

	vec3 g000 = vec3(gx0.x, gy0.x, gz0.x);
	vec3 g100 = vec3(gx0.y, gy0.y, gz0.y);
	vec3 g010 = vec3(gx0.z, gy0.z, gz0.z);
	vec3 g110 = vec3(gx0.w, gy0.w, gz0.w);
	vec3 g001 = vec3(gx1.x, gy1.x, gz1.x);
	vec3 g101 = vec3(gx1.y, gy1.y, gz1.y);
	vec3 g011 = vec3(gx1.z, gy1.z, gz1.z);
	vec3 g111 = vec3(gx1.w, gy1.w, gz1.w);

	vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
	g000 *= norm0.x;
	g010 *= norm0.y;
	g100 *= norm0.z;
	g110 *= norm0.w;
	vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
	g001 *= norm1.x;
	g011 *= norm1.y;
	g101 *= norm1.z;
	g111 *= norm1.w;

	float n000 = dot(g000, Pf0);
	float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
	float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
	float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
	float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
	float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
	float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
	float n111 = dot(g111, Pf1);

	vec3 fade_xyz = fade(Pf0);
	vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
	vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
	float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
	return 2.2 * n_xyz;
}

// 1. Fractal Brownian Motion (fBm) with 4 octaves
float fbm(vec3 p) {
	float value = 0.0;
	float amplitude = 0.5;
	float frequency = 1.0;
	for (int i = 0; i < 4; i++) {
		value += amplitude * perlinNoise(p * frequency);
		frequency *= 2.02;
		amplitude *= 0.5;
	}
	return value;
}

// 3. Ridged multifractal noise for sharper mountain spines and valleys
float ridgedFbm(vec3 p) {
	float value = 0.0;
	float amplitude = 0.5;
	float frequency = 1.0;
	for (int i = 0; i < 3; i++) {
		float n = 1.0 - abs(perlinNoise(p * frequency));
		value += amplitude * (n * n);
		frequency *= 2.05;
		amplitude *= 0.5;
	}
	return value;
}

void main() {
	// Top-left anchored, display-size independent coordinates (in CSS pixels normalized to a fixed 2000px reference)
	vec2 pixelCoord = vec2(v_uv.x, 1.0 - v_uv.y) * u_resolution;
	vec2 pos = pixelCoord / 2000.0;

	// Apply scroll offset vertically
	vec2 scrolledPos = pos + vec2(0.0, -u_scroll * 0.0004);
	vec3 baseCoord = vec3(scrolledPos * u_scale, 0.0);

	// 2. Domain warping for organic, non-repetitive ridges and valleys
	vec2 warp = vec2(
		perlinNoise(baseCoord * 0.6 + vec3(5.2, 1.3, 0.0)),
		perlinNoise(baseCoord * 0.6 + vec3(1.7, 9.2, 0.0))
	);
	vec3 warpedCoord = baseCoord + vec3(warp * 0.45, 0.0);

	// Blend fBm and ridged noise for realistic terrain contrast
	float elevation = mix(fbm(warpedCoord), ridgedFbm(warpedCoord), 0.35);

	// 4. Subtle cartographic hillshading from screen-space elevation gradient
	vec2 grad = vec2(dFdx(elevation), dFdy(elevation));
	vec3 normal = normalize(vec3(-grad * 80.0, 1.0));
	vec3 lightDir = normalize(vec3(-0.6, 0.6, 1.0));
	float shade = clamp(dot(normal, lightDir), 0.0, 1.0);
	vec3 shadedBg = mix(u_bgColor * 0.975, u_bgColor, shade);

	// Minor contour lines using screen-space derivatives (fwidth) for uniform pixel width
	float scaledMinor = elevation * u_levels;
	float fwMinor = max(fwidth(scaledMinor), 0.0001);
	float distMinor = abs(fract(scaledMinor - 0.5) - 0.5) / fwMinor;
	float minorLine = 1.0 - smoothstep(u_lineWidth - 0.5, u_lineWidth + 0.5, distMinor);

	// Major (index) contour lines every 5th interval, slightly thicker & stronger
	float scaledMajor = elevation * (u_levels / 5.0);
	float fwMajor = max(fwidth(scaledMajor), 0.0001);
	float distMajor = abs(fract(scaledMajor - 0.5) - 0.5) / fwMajor;
	float majorLine = 1.0 - smoothstep((u_lineWidth * 1.5) - 0.5, (u_lineWidth * 1.5) + 0.5, distMajor);

	// Combine minor and major contour intensities
	float contourAlpha = clamp(minorLine * 0.45 + majorLine * 0.55, 0.0, 1.0);

	vec3 finalColor = mix(shadedBg, u_lineColor, contourAlpha);
	outColor = vec4(finalColor, 1.0);
}
