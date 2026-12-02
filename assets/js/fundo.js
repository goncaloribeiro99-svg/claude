/* =========================================================================
   fundo.js: camada de fundo em WebGL com sólidos angulares.

   A geometria vem do logótipo da Mozantech, que é feito de triângulos. Cada
   sólido é um octaedro traçado por marcha de raio no fragment shader, com a
   cor dada pelo gradiente da marca (#E44124 a #713387) mapeado na normal em
   espaço do objeto, por isso o gradiente roda com a forma.

   Os sólidos aproximam-se da câmara ao longo do scroll e, a cada mudança de
   secção, levam um impulso que lhes muda a trajetória e acelera a rotação.
   ========================================================================= */
window.Fundo = (function(){
  "use strict";

  var N = 3;                       // bolas em cena
  var cv, gl, prog, u = {}, bolas = [], raf = 0;
  var scrollAnt = 0, empurro = 0, activo = false, RM = false;
  var qual = 0.9, amostras = 0, somaDt = 0, nivel = 0;   // auto-regulação
  var G_ESCURO = { g1:[0.89,0.25,0.14], g2:[0.78,0.20,0.24], g3:[0.64,0.16,0.41], g4:[0.44,0.20,0.53] };
  var G_CLARO  = { g1:[0.78,0.21,0.11], g2:[0.68,0.17,0.21], g3:[0.56,0.14,0.36], g4:[0.38,0.17,0.46] };
  var tema = { g:G_ESCURO, opac:0.55 };

  var VS = [
    "attribute vec2 p;",
    "void main(){ gl_Position = vec4(p, 0.0, 1.0); }"
  ].join("\n");

  var FS = [
    "precision highp float;",
    "uniform vec2  uRes;",
    "uniform vec3  uPos[3];",
    "uniform float uRad[3];",
    "uniform float uFade[3];",
    "uniform mat3  uRot0; uniform mat3 uRot1; uniform mat3 uRot2;",
    "uniform vec3  uG1; uniform vec3 uG2; uniform vec3 uG3; uniform vec3 uG4;",
    "uniform float uOpac;",

    /* octaedro: a forma angular mais simples que lê como cristal */
    "float sdOcta(vec3 p, float s){ p=abs(p); return (p.x+p.y+p.z-s)*0.5773502692; }",

    "vec3 gradiente(float k){",
    "  k=clamp(k,0.0,1.0);",
    "  if(k<0.3333) return mix(uG1,uG2,k/0.3333);",
    "  if(k<0.6666) return mix(uG2,uG3,(k-0.3333)/0.3333);",
    "  return mix(uG3,uG4,(k-0.6666)/0.3334);",
    "}",

    "void main(){",
    "  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;",
    "  vec3 rd=normalize(vec3(uv*0.414,-1.0));",
    "  vec4 acum=vec4(0.0);",

    "  for(int i=0;i<3;i++){",
    "    vec3 C=uPos[i]; float R=uRad[i]; float fade=uFade[i];",
    "    if(fade<=0.002) continue;",
    /* esfera envolvente: descarta a maioria dos pixeis antes de marchar */
    "    float b=dot(rd,C); float c=dot(C,C)-R*R*1.9;",
    "    float disc=b*b-c;",
    "    if(disc<0.0) continue;",

    "    mat3 Rm = i==0 ? uRot0 : (i==1 ? uRot1 : uRot2);",
    "    float t=max(0.0,b-sqrt(disc)); bool bateu=false;",
    "    for(int k=0;k<48;k++){",
    "      vec3 pos=rd*t;",
    "      float d=sdOcta(Rm*(pos-C), R);",
    "      if(d<0.0015*t){ bateu=true; break; }",
    "      t+=d;",
    "      if(t>b+sqrt(disc)) break;",
    "    }",
    "    if(!bateu) continue;",

    "    vec3 pos=rd*t;",
    "    vec2 e=vec2(0.0012,0.0);",
    "    vec3 po=Rm*(pos-C);",
    "    vec3 n=normalize(vec3(",
    "      sdOcta(po+e.xyy,R)-sdOcta(po-e.xyy,R),",
    "      sdOcta(po+e.yxy,R)-sdOcta(po-e.yxy,R),",
    "      sdOcta(po+e.yyx,R)-sdOcta(po-e.yyx,R)));",
    "    vec3 nm=normalize(n*Rm);",

    /* o gradiente vive em espaço do objeto, por isso roda com o sólido */
    "    vec3 col=gradiente(n.y*0.5+0.5);",

    "    vec3 V=-rd;",
    "    vec3 L1=normalize(vec3(-0.45,0.70,0.55));",
    "    vec3 L2=normalize(vec3(0.75,-0.15,0.35));",
    "    float dif=max(dot(nm,L1),0.0);",
    "    float fil=max(dot(nm,L2),0.0);",
    "    float esp=pow(max(dot(nm,normalize(L1+V)),0.0),34.0);",
    "    float rim=pow(1.0-max(dot(nm,V),0.0),2.6);",
    "    vec3 lit=col*(0.42+0.70*dif+0.22*fil)+vec3(1.0)*esp*0.55+col*rim*0.70;",

    "    float a=fade;",
    "    acum.rgb=mix(acum.rgb,lit,a*(1.0-acum.a));",
    "    acum.a=acum.a+a*(1.0-acum.a);",
    "  }",
    "  gl_FragColor=vec4(acum.rgb, acum.a*uOpac);",
    "}"
  ].join("\n");

  function compilar(tipo, src){
    var s = gl.createShader(tipo);
    gl.shaderSource(s, src); gl.compileShader(s);
    if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  function novaBola(z){
    var sinal = Math.random() < 0.5 ? -1 : 1;
    return {
      x: sinal*(1.25 + Math.random()*2.6),
      y: (Math.random()*2-1)*2.3,
      z: z,
      vx: sinal*(0.05 + Math.random()*0.13),
      vy: (Math.random()*2-1)*0.07,
      vz: 0.42 + Math.random()*0.34,
      r:  0.30 + Math.random()*0.16,
      /* eixo e velocidade de rotação */
      ax: normaliza([Math.random()*2-1, Math.random()*2-1, Math.random()*2-1]),
      ang: Math.random()*6.28,
      vang: 0.5 + Math.random()*0.8
    };
  }
  function normaliza(v){
    var m = Math.hypot(v[0],v[1],v[2]) || 1;
    return [v[0]/m, v[1]/m, v[2]/m];
  }
  /* matriz de rotação em torno de um eixo, transposta (mundo -> objeto) */
  function matriz(ax, a){
    var c=Math.cos(a), s=Math.sin(a), t=1-c, x=ax[0], y=ax[1], z=ax[2];
    return new Float32Array([
      t*x*x+c,   t*x*y+s*z, t*x*z-s*y,
      t*x*y-s*z, t*y*y+c,   t*y*z+s*x,
      t*x*z+s*y, t*y*z-s*x, t*z*z+c
    ]);
  }

  function medir(){
    if(!cv) return;
    var dpr = Math.min(1.5, window.devicePixelRatio||1) * qual;
    cv.width  = Math.max(1, Math.round(innerWidth*dpr));
    cv.height = Math.max(1, Math.round(innerHeight*dpr));
    cv.style.width = innerWidth+"px"; cv.style.height = innerHeight+"px";
    gl.viewport(0,0,cv.width,cv.height);
  }

  function lerTema(){
    var cs = getComputedStyle(document.documentElement);
    var escuro = (cs.getPropertyValue("--ground").trim().toLowerCase().indexOf("#0b") === 0);
    tema.g = escuro ? G_ESCURO : G_CLARO;
    tema.opac = escuro ? 0.55 : 0.42;
  }

  function passo(dt){
    for(var i=0;i<N;i++){
      var b = bolas[i];
      var av = 1 + empurro*2.2;
      b.z += b.vz*dt*av;
      b.x += b.vx*dt*av;
      b.y += b.vy*dt*av;
      b.ang += b.vang*dt*(1 + empurro*3.0);
      if(b.z > -1.1){                       // passou pela câmara: volta ao fundo
        var novo = novaBola(-22 - Math.random()*6);
        for(var k in novo) b[k] = novo[k];
      }
    }
    empurro *= Math.pow(0.12, dt);          // o impulso esvai-se
  }

  function desenhar(){
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform2f(u.uRes, cv.width, cv.height);
    gl.uniform3fv(u.uG1, tema.g.g1); gl.uniform3fv(u.uG2, tema.g.g2);
    gl.uniform3fv(u.uG3, tema.g.g3); gl.uniform3fv(u.uG4, tema.g.g4);
    gl.uniform1f(u.uOpac, tema.opac);
    for(var i=0;i<N;i++){
      var b = bolas[i];
      gl.uniform3f(u.pos[i], b.x, b.y, b.z);
      gl.uniform1f(u.rad[i], b.r);
      /* Aparece ao longe e dissolve-se à medida que se aproxima, como um
         primeiro plano fora de foco. Também evita que uma bola grande
         tape o texto. */
      var fade = Math.min(1, Math.max(0, (-b.z-1.2)/5.5)) * Math.min(1, Math.max(0, (26+b.z)/6));
      gl.uniform1f(u.fade[i], fade);
      gl.uniformMatrix3fv(u.rot[i], false, matriz(b.ax, b.ang));
    }
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  /* Se a máquina não aguentar o shader, baixa a resolução; se mesmo assim
     não aguentar, desliga a camada. Mais vale não ter bolas do que ter uma
     página aos solavancos. */
  function regular(dt){
    amostras++; somaDt += dt;
    if(amostras < 90) return;
    var medio = somaDt/amostras;
    amostras = 0; somaDt = 0;
    if(medio <= 0.040 || nivel > 1) return;
    nivel++;
    if(nivel === 1){ qual = 0.55; medir(); }
    else { activo = false; cancelAnimationFrame(raf); cv.style.display = "none"; }
  }

  var tAnt = 0;
  function laco(t){
    if(!activo) return;
    var dt = Math.min(0.05, (t - tAnt)/1000 || 0.016); tAnt = t;
    regular(dt);
    if(!activo) return;
    passo(dt); desenhar();
    raf = requestAnimationFrame(laco);
  }

  return {
    init: function(){
      RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cv = document.getElementById("bolas");
      if(!cv) return false;
      try {
        gl = cv.getContext("webgl", { alpha:true, premultipliedAlpha:false, antialias:false })
          || cv.getContext("experimental-webgl", { alpha:true, premultipliedAlpha:false });
      } catch(e){ gl = null; }
      if(!gl){ cv.style.display = "none"; return false; }

      try {
        prog = gl.createProgram();
        gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VS));
        gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      } catch(e){ cv.style.display = "none"; return false; }

      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      u.uRes=gl.getUniformLocation(prog,"uRes");
      u.uG1=gl.getUniformLocation(prog,"uG1"); u.uG2=gl.getUniformLocation(prog,"uG2");
      u.uG3=gl.getUniformLocation(prog,"uG3"); u.uG4=gl.getUniformLocation(prog,"uG4");
      u.uOpac=gl.getUniformLocation(prog,"uOpac");
      u.pos=[]; u.rad=[]; u.fade=[]; u.rot=[];
      for(var i=0;i<N;i++){
        u.pos.push(gl.getUniformLocation(prog,"uPos["+i+"]"));
        u.rad.push(gl.getUniformLocation(prog,"uRad["+i+"]"));
        u.fade.push(gl.getUniformLocation(prog,"uFade["+i+"]"));
        u.rot.push(gl.getUniformLocation(prog,"uRot"+i));
      }

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      bolas = [];
      for(var j=0;j<N;j++) bolas.push(novaBola(-4 - j*7 - Math.random()*3));

      lerTema(); medir();
      addEventListener("resize", function(){ medir(); if(RM) desenhar(); });
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function(){
        setTimeout(function(){ lerTema(); if(RM) desenhar(); }, 60);
      });
      document.addEventListener("visibilitychange", function(){
        if(document.hidden){ activo=false; cancelAnimationFrame(raf); }
        else if(!RM){ activo=true; tAnt=performance.now(); raf=requestAnimationFrame(laco); }
      });

      if(RM){ desenhar(); return true; }      // um fotograma parado, sem laço
      activo = true; tAnt = performance.now();
      raf = requestAnimationFrame(laco);
      return true;
    },

    /* impulso na mudança de secção: muda a trajetória e acelera a rotação */
    kick: function(){
      if(RM || !activo) return;
      empurro = 1;
      for(var i=0;i<N;i++){
        var b = bolas[i];
        var fora = b.x >= 0 ? 1 : -1;
        b.vx += fora*Math.random()*0.42 + (Math.random()*2-1)*0.18;
        b.vy += (Math.random()*2-1)*0.46;
        b.vx = Math.max(-0.9, Math.min(0.9, b.vx));
        b.vy = Math.max(-0.6, Math.min(0.6, b.vy));
        b.vang = 0.6 + Math.random()*1.9;
        b.ax = normaliza([Math.random()*2-1, Math.random()*2-1, Math.random()*2-1]);
      }
    },

    /* o scroll empurra as bolas em direção ao utilizador */
    scroll: function(y){
      var d = Math.abs(y - scrollAnt); scrollAnt = y;
      empurro = Math.min(1.4, empurro + Math.min(0.35, d/900));
    }
  };
})();
