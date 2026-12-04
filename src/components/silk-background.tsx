"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec4 u_scene;
uniform vec4 u_shape;
uniform vec4 u_surface;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.0;
    amp *= 0.5;
  }
  return value;
}

vec3 silkPalette(float t) {
  vec3 c0 = vec3(0.043, 0.063, 0.149);
  vec3 c1 = vec3(0.239, 0.275, 0.910);
  vec3 c2 = vec3(0.694, 0.549, 1.000);
  vec3 c3 = vec3(1.000, 0.839, 0.906);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.4, t));
  col = mix(col, c2, smoothstep(0.35, 0.75, t));
  col = mix(col, c3, smoothstep(0.72, 1.0, t));
  return col;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_scene.xy;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_scene.x / u_scene.y;

  float time = u_scene.z;
  float speed = u_shape.x;
  float warpAmt = u_shape.y;
  float bandFreq = u_shape.z;
  float slope = u_shape.w;
  float contrast = u_surface.x;
  float glow = u_surface.y;
  float intensity = u_surface.w;

  float ang = 0.6 + 0.25 * sin(time * 0.05);
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 sp = rot * p;
  sp *= speed;
  sp.x += time * 0.15;
  sp.y += slope * sp.x;

  float w1 = fbm(sp * 0.9 + vec2(time * 0.10, -time * 0.07));
  float w2 = fbm(sp * 0.9 + vec2(4.7 - time * 0.09, 1.3 + time * 0.06));
  vec2 warped = sp + warpAmt * (vec2(w1, w2) * 2.0 - 1.0);

  float flow = fbm(warped * contrast);
  float band = 0.5 + 0.5 * sin(flow * bandFreq * 6.2831853 + p.x * 1.2 + time * 0.25);
  float filament = pow(abs(sin(flow * 8.0 + time * 0.4)), 6.0);
  float density = smoothstep(0.18, 0.92, flow + band * 0.35);
  float colorT = clamp(0.10 + flow * 0.8 + band * 0.22 + p.y * 0.15, 0.0, 1.0);

  vec3 silk = silkPalette(colorT);
  vec3 deep = vec3(0.043, 0.063, 0.149);
  vec3 col = mix(deep, silk, (0.18 + density * 0.92) * intensity);
  col += vec3(1.0, 0.93, 0.98) * filament * glow * 0.28;

  float r = length(p * vec2(0.9, 1.0));
  col *= mix(0.5, 1.0, smoothstep(1.55, 0.15, r));

  col += (hash(gl_FragCoord.xy + fract(time)) - 0.5) / 220.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

const MAX_PIXELS = 2400000;

export function SilkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return;

    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let uScene: WebGLUniformLocation | null = null;
    let uShape: WebGLUniformLocation | null = null;
    let uSurface: WebGLUniformLocation | null = null;

    let rafId = 0;
    let running = false;
    let startedAt = performance.now();
    let offset = 0;
    let contextLost = false;
    let resizeObserver: ResizeObserver | null = null;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = media.matches;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const setup = () => {
      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vs || !fs) {
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
        return;
      }

      const prog = gl.createProgram();
      if (!prog) {
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        return;
      }

      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return;
      }

      program = prog;
      gl.useProgram(program);

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );

      const aPosition = gl.getAttribLocation(program, "a_position");
      if (aPosition >= 0) {
        gl.enableVertexAttribArray(aPosition);
        gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);
      }

      uScene = gl.getUniformLocation(program, "u_scene");
      uShape = gl.getUniformLocation(program, "u_shape");
      uSurface = gl.getUniformLocation(program, "u_surface");
    };

    const draw = (elapsed: number) => {
      if (contextLost || !program) return;
      const width = canvas.width;
      const height = canvas.height;
      if (!width || !height) return;

      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      if (uScene) gl.uniform4f(uScene, width, height, elapsed * -0.56, 4.0);
      if (uShape) gl.uniform4f(uShape, 1.14, 0.3, 0.74, 0.05);
      if (uSurface) gl.uniform4f(uSurface, 3.1, 1.17, 0.0, 1.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const cssWidth = Math.max(1, rect.width || window.innerWidth);
      const cssHeight = Math.max(1, rect.height || window.innerHeight);
      const device = window.devicePixelRatio || 1;
      const dprCap = window.innerWidth < 768 ? 1.5 : 2;
      const budgetScale = Math.sqrt(MAX_PIXELS / (cssWidth * cssHeight));
      const scale = Math.min(dprCap, device, budgetScale);
      const width = Math.max(1, Math.round(cssWidth * scale));
      const height = Math.max(1, Math.round(cssHeight * scale));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      if (reduced) draw(6.0);
    };

    const frame = () => {
      if (!running) return;
      const elapsed = offset + (performance.now() - startedAt) / 1000;
      draw(elapsed);
      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (running) {
          offset += (performance.now() - startedAt) / 1000;
          stop();
        }
      } else if (!reduced) {
        startedAt = performance.now();
        start();
      }
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      if (reduced) {
        stop();
        draw(6.0);
      } else {
        startedAt = performance.now();
        offset = 0;
        start();
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stop();
    };

    const onContextRestored = () => {
      contextLost = false;
      program = null;
      buffer = null;
      uScene = null;
      uShape = null;
      uSurface = null;
      setup();
      resize();
      if (reduced) {
        draw(6.0);
      } else {
        startedAt = performance.now();
        offset = 0;
        start();
      }
    };

    const onWindowResize = () => resize();

    setup();
    if (!program) {
      const lose = gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
      return;
    }

    resize();

    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", onMotionChange);
    window.addEventListener("resize", onWindowResize);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => resize());
      resizeObserver.observe(canvas);
    }

    if (reduced) {
      draw(6.0);
    } else {
      start();
    }

    return () => {
      stop();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onWindowResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (program) gl.deleteProgram(program);
      if (buffer) gl.deleteBuffer(buffer);
      const lose = gl.getExtension("WEBGL_lose_context");
      if (lose && !canvas.isConnected) lose.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 block h-full w-full"
    />
  );
}

export default SilkBackground;
