// The solid scenes share a shader. Each visible surface has its own depth buffer.
const courseDepth = (() => {
  const vertexSource=`#version 300 es
    in vec3 position;
    in vec3 normal;
    in vec4 material;
    in vec2 surfaceUV;
    uniform vec2 cameraSize;
    out vec3 vNormal;
    out vec4 vMaterial;
    out vec2 vPatch;
    out float screenX;
    void main() {
      vec2 onscreen=(position.xy-vec2(250.0,100.0))*vec2(2.0,-2.0)/cameraSize;
      gl_Position=vec4(onscreen,-position.z/256.0,1.0);
      vNormal=normal;
      vMaterial=material;
      vPatch=surfaceUV;
      screenX=position.x;
    }
  `;
  const fragmentSource=`#version 300 es
    precision highp float;
    in vec3 vNormal;
    in vec4 vMaterial;
    in vec2 vPatch;
    in float screenX;
    uniform bool mesh;
    out vec4 pixel;
    void main() {
      vec3 n=normalize(vNormal);
      vec3 key=normalize(vec3(-0.57,0.73,0.63));
      vec3 fill=normalize(vec3(0.65,-0.36,0.46));
      vec3 rim=normalize(vec3(0.76,0.54,-0.30));
      float diffuse=max(dot(n,key),0.0);
      float bounce=max(dot(n,fill),0.0);
      float edge=max(dot(n,rim),0.0);
      float broad=pow(max(dot(n,normalize(key+vec3(0.0,0.0,1.0))),0.0),9.0);
      float narrow=pow(max(dot(n,normalize(rim+vec3(0.0,0.0,1.0))),0.0),42.0);
      vec3 color=vMaterial.rgb*(0.39+0.58*diffuse+0.18*bounce+0.25*edge);
      color+=vMaterial.a*(broad*vec3(0.42,0.31,0.23)+narrow*vec3(0.57,0.51,0.46));
      if (mesh) {
        vec2 edgeDistance=min(vPatch,1.0-vPatch);
        vec2 coverage=1.0-smoothstep(vec2(0.0),fwidth(vPatch)*1.3,edgeDistance);
        float wire=max(coverage.x,coverage.y)*smoothstep(230.0,297.0,screenX);
        color=mix(color,vec3(0.88,0.73,1.0),wire*0.9);
      }
      pixel=vec4(color,1.0);
    }
  `;

  const uv=[[0,0],[1,0],[1,1],[0,1]];
  return function createRenderer(canvas) {
    const gl=canvas.getContext("webgl2",{alpha:true,antialias:true});
    if(!gl) return null;
    const program=gl.createProgram();
    for(const [type,source] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source);
      gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return null;
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const buffer=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    for(const [name,count,offset] of [["position",3,0],["normal",3,3],["material",4,6],["surfaceUV",2,10]]){
      const index=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index,count,gl.FLOAT,false,48,offset*4);
    }
    const meshLocation=gl.getUniformLocation(program,"mesh");
    const cameraSize=gl.getUniformLocation(program,"cameraSize");
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0,0,0,0);
    return {
      resize(width,height,scale) {
        gl.viewport(0,0,canvas.width,canvas.height);
        gl.uniform2f(cameraSize,width/scale,height/scale);
      },
      render(faces,project,view,mesh=false) {
        if(gl.isContextLost()) return false;
        const vertices=[];
        for(const {points,normals,color,gloss} of faces){
          const projected=points.map(project), lighting=normals.map(view);
          const material=[color[0]/255,color[1]/255,color[2]/255,gloss];
          for(let i=1;i<points.length-1;i++){
            for(const j of [0,i,i+1]) vertices.push(...projected[j],...lighting[j],...material,...(mesh?uv[j]:uv[0]));
          }
        }
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform1i(meshLocation,mesh?1:0);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.DYNAMIC_DRAW);
        gl.drawArrays(gl.TRIANGLES,0,vertices.length/12);
        return true;
      },
      destroy() {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
    };
  };
})();
