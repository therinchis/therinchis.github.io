import { useEffect, useRef } from 'react';
import './AmbientShader.css';

export default function AmbientShader({ isPaused = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' }) ||
               canvas.getContext('experimental-webgl');
    if (!gl) return;

    let animationFrameId;
    let isRunning = !isPaused && !document.hidden;
    let viewportW = window.innerWidth || 1280;
    let viewportH = window.innerHeight || 720;

    function syncSize() {
      viewportW = window.innerWidth || 1280;
      viewportH = window.innerHeight || 720;
      // Render ambient wash at 0.5x scale (capped at 960px wide) — 9x fewer shaded pixels with identical soft paper look
      const scale = Math.min(0.5, 960 / viewportW);
      const targetW = Math.max(320, Math.floor(viewportW * scale));
      const targetH = Math.max(200, Math.floor(viewportH * scale));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    }

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncSize, 150);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    syncSize();

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

// Simplex noise implementation for smooth organic flow
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187,
                        0.366025403784439,
                        -0.577350269189626,
                        0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
        + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
}

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    st.x *= u_resolution.x / u_resolution.y;

    vec2 mouseNorm = u_mouse / u_resolution;
    mouseNorm.x *= u_resolution.x / u_resolution.y;
    float distMouse = length(st - mouseNorm);
    float mouseReact = smoothstep(0.4, 0.0, distMouse);

    float t = u_time * 0.12;
    
    // Warped flow fields resembling tactile ink or silk paper in motion
    float q = snoise(st * 1.4 + vec2(t * 0.45, -t * 0.25));
    float r = snoise(st * 2.0 + vec2(q * 0.55, t * 0.35) + (mouseNorm - 0.5) * mouseReact * 0.4);
    float n = snoise(st * 2.8 + vec2(r * 0.75, -q * 0.35));

    // Warm atelier color palette: warm ivory paper (#f9f9f8) to soft pearl warmth (#edece8) and subtle ink mist
    vec3 paperBase = vec3(0.976, 0.976, 0.972);      // #f9f9f8
    vec3 paperWarm = vec3(0.938, 0.935, 0.928);      // #efece6
    vec3 washAccent = vec3(0.895, 0.890, 0.880);     // #e4e3e0

    float mixFactor = smoothstep(-0.6, 0.8, n + r * 0.5);
    vec3 col = mix(paperBase, paperWarm, mixFactor);
    
    // Delicate ink wash highlights
    float wash = smoothstep(0.45, 0.9, n + mouseReact * 0.25);
    col = mix(col, washAccent, wash * 0.35);

    // Subtle film grain
    float grain = fract(sin(dot(gl_FragCoord.xy + fract(u_time * 0.05), vec2(12.9898, 78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.012;

    gl_FragColor = vec4(col, 1.0);
}`;

    function createShader(type, src) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = createShader(gl.VERTEX_SHADER, vs);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fs);
    if (!vertexShader || !fragmentShader) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vertexShader);
    gl.attachShader(prog, fragmentShader);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    let targetMouse = { x: canvas.width / 2, y: canvas.height / 2 };

    const handleMouseMove = (event) => {
      // Avoid getBoundingClientRect() layout reads since canvas is fixed to viewport
      if (viewportW && viewportH) {
        const nx = event.clientX / viewportW;
        const ny = 1.0 - event.clientY / viewportH;
        targetMouse.x = nx * canvas.width;
        targetMouse.y = ny * canvas.height;
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let startTime = performance.now();
    let lastFrameTime = 0;
    const FRAME_INTERVAL = 1000 / 24; // 24fps is silky smooth for ultra-slow ambient paper wash

    function render(currentTime) {
      if (!isRunning) return;

      if (currentTime - lastFrameTime >= FRAME_INTERVAL || lastFrameTime === 0) {
        lastFrameTime = currentTime;

        // Soft mouse interpolation
        mouse.x += (targetMouse.x - mouse.x) * 0.08;
        mouse.y += (targetMouse.y - mouse.y) * 0.08;

        gl.viewport(0, 0, canvas.width, canvas.height);
        const elapsed = prefersReducedMotion ? 10.0 : (currentTime - startTime) * 0.001;

        if (uTime) gl.uniform1f(uTime, elapsed);
        if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
        if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      if (!prefersReducedMotion && isRunning) {
        animationFrameId = requestAnimationFrame(render);
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else if (!isPaused && !prefersReducedMotion) {
        isRunning = true;
        lastFrameTime = 0;
        animationFrameId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    render(performance.now());

    return () => {
      isRunning = false;
      clearTimeout(resizeTimer);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (buf) gl.deleteBuffer(buf);
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      if (prog) gl.deleteProgram(prog);
    };
  }, [isPaused]);

  return (
    <div className="atelier-ambient-shader" aria-hidden="true">
      <canvas ref={canvasRef} className="atelier-ambient-canvas" />
    </div>
  );
}
