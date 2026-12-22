// Floor 03. The floor scrolls beneath the tracking rig. Positions in the fragment
// shader are in the same space as the tires, so the two wipes meet the brushes.
export function raceFloor({ T, scene, light }) {
  const offset = { value: 0 },
    trail = { value: new T.Vector3() };
  const material = new T.ShaderMaterial({
    uniforms: { offset, trail, haze: light.haze, mist: light.mist },
    vertexShader: `
    varying vec3 pos;
    void main() {
      pos = (modelMatrix * vec4(position,1.)).xyz;
      gl_Position=projectionMatrix * viewMatrix * vec4(pos,1.);
    }`,
    fragmentShader: `
    varying vec3 pos;
    uniform vec3 haze, trail;
    uniform float offset, mist;
    float hash(vec2 p) {
      vec3 p3=fract(vec3(p.xyx)*.1031);
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float fuzz(vec2 p) {
      vec2 i=floor(p),u=fract(p);
      u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
    }
    float wrap(float x,float w){return abs(mod(x+w*.5,w)-w*.5);}
    void main(){
      vec2 p=pos.xz;
      p.y-=offset;
      float dist=length(pos-cameraPosition);
      float grain=fuzz(p*18.);
      float n=.57*fuzz(p*1.1)+.27*fuzz(p*3.1)+.16*grain;
      float seam=min(wrap(p.x,1.5),wrap(p.y,2.4));
      float grout=smoothstep(.011,.045,seam);
      float lane=wrap(p.x,6.);
      float margin=3.-lane;
      float shine=pow(max(0.,cos(p.y*.7854)),6.);
      float r=abs(abs(pos.x-trail.x)-1.83);
      float edge=pos.z-trail.y;
      float clear=(1.-smoothstep(.76,.878,r+.10*(n-.5)))*
                  (1.-smoothstep(.0,.11,edge))*trail.z;
      float fleck=step(.867,grain)*smoothstep(.21,.6,n);
      vec3 dusty=mix(vec3(.24,.125,.186),vec3(.817,.598,.37),n)+vec3(.17,.14,.08)*fleck;
      dusty*=.856+.144*grout;
      vec3 tile=vec3(.022,.169,.252)+.16*n+vec3(.02,.208,.25)*shine;
      tile*=.55+.45*grout;
      tile+=vec3(.03,.31,.36)*pow(smoothstep(.51,.84,r),3.);
      tile+=.04*cos(59.*r+5.*n);
      vec3 base=mix(dusty,tile,clear);
      if(margin<.31) {
        base=vec3(.048,.059,.142);
        if(margin>.214)base=vec3(.99,.625,.228);
        if(margin<.057)base=mix(vec3(.18,.167,.29),vec3(.51,.93,.97),step(.73,fract(p.y*.34)));
      }
      if(abs(p.x)>9.31)base=vec3(.038,.07,.155);
      base+=.14*shine*vec3(.88,.52,.64);
      base+=.057*(1.-smoothstep(0.,.74,margin));
      base+=.025*(hash(floor(p*160.))-.5);
      gl_FragColor=vec4(mix(base,haze,1.-exp(-dist*dist*mist*mist)),1.);
    }`,
  });
  const floor = new T.Mesh(new T.PlaneGeometry(33, 190), material);
  floor.rotation.x = -Math.PI * 0.5;
  scene.add(floor);
  return (z, x, front, a) => {
    offset.value = z;
    trail.value.set(x, front, a);
  };
}
