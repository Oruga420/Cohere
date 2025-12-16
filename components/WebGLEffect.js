"use client";

import { useEffect, useRef } from "react";

const vertexShaderSource = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;

// Soft blobs / waves
float wave(vec2 uv, vec2 center, float speed, float amplitude, float frequency) {
  float d = distance(uv, center);
  return sin(d * frequency - u_time * speed) * amplitude;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  uv -= 0.5;
  uv.x *= u_resolution.x / u_resolution.y;

  float layer1 = wave(uv, vec2(-0.2, 0.1), 0.7, 0.25, 6.0);
  float layer2 = wave(uv, vec2(0.3, 0.3), 1.0, 0.20, 7.5);
  float layer3 = wave(uv, vec2(0.1, -0.25), 0.5, 0.28, 5.5);

  float mix1 = smoothstep(0.0, 1.0, layer1 + 0.5);
  float mix2 = smoothstep(0.0, 1.0, layer2 + 0.5);
  float mix3 = smoothstep(0.0, 1.0, layer3 + 0.5);

  vec3 colorA = vec3(0.09, 0.36, 0.82);  // dark blue
  vec3 colorB = vec3(0.63, 0.79, 1.0);   // light blue
  vec3 colorC = vec3(0.82, 0.89, 1.0);   // soft white-blue

  vec3 base = mix(colorA, colorB, mix1);
  base = mix(base, colorC, mix2);
  base += mix3 * 0.1;

  gl_FragColor = vec4(base, 0.9);
}
`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("WebGL shader error:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vertexShader, fragmentShader) {
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("WebGL link error:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export default function WebGLEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) return;

    let animationFrame;
    let start = performance.now();

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      const dpr = Math.min(window.devicePixelRatio || 1.5, 2);
      canvas.width = clientWidth * dpr;
      canvas.height = clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const setup = () => {
      const vs = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
      const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
      if (!vs || !fs) return null;
      const program = createProgram(gl, vs, fs);
      if (!program) return null;

      const positionBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([
          -1, -1, //
          1, -1, //
          -1, 1, //
          -1, 1, //
          1, -1, //
          1, 1,
        ]),
        gl.STATIC_DRAW
      );

      const positionLocation = gl.getAttribLocation(program, "position");
      const timeLocation = gl.getUniformLocation(program, "u_time");
      const resLocation = gl.getUniformLocation(program, "u_resolution");

      return { program, positionBuffer, positionLocation, timeLocation, resLocation };
    };

    const resources = setup();
    if (!resources) return;

    const { program, positionBuffer, positionLocation, timeLocation, resLocation } = resources;

    const render = () => {
      const now = performance.now();
      const elapsed = (now - start) / 1000;
      resize();

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);

      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(timeLocation, elapsed);
      gl.uniform2f(resLocation, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrame);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} className="webgl-canvas" />;
}
