// Five shared meshes, deformed in the vertex shader. The target weights
// always add to one, including when a new selection interrupts a morph.
window.mountSculpture=function(T,canvas,initial,motion){
  const gl=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-3.4,3.4,3.4,-3.4,.1,40);
  camera.position.set(0,5.8,11);
  camera.lookAt(0,0,0);
  const rig=new T.Group();
  scene.add(rig);
  const tau=Math.PI*2;
  const vec=(...p)=>new T.Vector3(...p);
  const add=(obj,parent=rig)=>{parent.add(obj);return obj};
  const group=()=>add(new T.Group());
  const weight=vec(+(initial===0),+(initial===1),+(initial===2));
  const flare={value:0};
  const material=(color,metal=.48)=>new T.MeshStandardMaterial({color,metalness:metal,roughness:.23,emissive:color,emissiveIntensity:.13});
  const mesh=(geo,mat,parent)=>add(new T.Mesh(geo,mat),parent);
  const tube=(pts,width,mat,parent)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),48,width,8,false),mat,parent);
  function line(pts,color,parent,opacity=.8){
    return add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color,transparent:true,opacity})),parent)
  }
  function hoop(r,t,mat,parent){
    const ring=mesh(new T.TorusGeometry(r,t,10,128),mat,parent);
    ring.rotation.x=Math.PI/2;return ring
  }
  const ball=(r,mat,parent)=>mesh(new T.SphereGeometry(r,24,14),mat,parent);
  const light=(...args)=>{const [x,y,z,c,v]=args;add(new T.DirectionalLight(c,v),scene).position.set(x,y,z)};
  add(new T.HemisphereLight(0xf2ffff,0x739abe,1.8),scene);
  light(-4,6,4,0xe2fcff,2.6);light(5,3,-4,0xffe1a9,3.4);light(0,2,4,0xc2edff,.85);
  const gold=material(0xfabd5e,.59),ivory=material(0xffe7b1,.32),chrome=material(0xbad6ef,.66);
  const mint=material(0x55ffb3,.35);
  const shapes=group(),basic=group(),pro=group(),premium=group();
  const heights=[1.15,1.92,1.57,2.85,3.52];
  const revenue=[0,0,0,0,0];
  window.cafeRows.forEach(({product,revenue:value})=>revenue[product]+=value);
  const total=revenue.reduce((sum,value)=>sum+value,0);
  const portions=revenue.map(value=>value/total);
  let theta=-Math.PI;
  const geometry=new T.BoxGeometry(1,1,1,42,32,2);
  for(let i=0;i<5;i++){
    const len=portions[i]*tau;
    const uniforms={weights:{value:weight},order:{value:i-2},barHeight:{value:heights[i]},
      middle:{value:theta+len/2},span:{value:len-.048},flare};
    theta+=len;
    const mat=new T.ShaderMaterial({
      uniforms,side:T.DoubleSide,
      vertexShader:`
        uniform vec3 weights;
        uniform float order,barHeight,middle,span,flare;
        varying vec3 pt,local,spherical;
        varying vec2 face;
        mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
        void main(){
          vec3 p=position; local=p;face=uv;
          // Rotate local axes separately so an outer block never flattens
          // while its tangent turns through more than a right angle.
          float bend=1.-weights.x;
          float a=span*p.x;
          vec3 axis=vec3(.89*order,0.,0.);
          axis.xz=turn(-.38)*axis.xz;
          vec3 stem=vec3(.59*p.x,(p.y+.5)*barHeight-1.27,.74*p.z);
          vec3 arc=vec3(sin(a),0.,cos(a))*(1.47+.99*p.z);
          arc.y=(p.y+.5)*(.64+span*.4)-.58;
          arc.z-=1.47;
          vec3 sector=vec3(sin(middle),0.,cos(middle))*1.47;
          if(order==0.)sector+=vec3(sin(middle),.62,cos(middle))*.33;
          vec3 curved=mix(stem,arc,bend);
          curved.xz=turn(-mix(.38,middle,bend))*curved.xz;
          curved+=mix(axis,sector,bend);
          curved.yz=turn(.38*bend)*curved.yz;
          float b=order*1.256637+p.x*1.222;
          float lat=p.y*3.025;
          vec3 globe=vec3(sin(b)*cos(lat),sin(lat),cos(b)*cos(lat))*(1.42+.33*p.z);
          globe.xy=turn(-.26)*globe.xy;
          spherical=normalMatrix*normalize(globe);
          vec3 q=mix(curved,globe,weights.z);
          q+=flare*vec3(.18*order,.23*cos(order*2.),.22*sin(order*3.));
          vec4 view=modelViewMatrix*vec4(q,1.);
          pt=view.xyz;
          gl_Position=projectionMatrix*view;
        }`,
      fragmentShader:`
        precision highp float;
        varying vec3 pt,local,spherical;
        varying vec2 face;
        uniform vec3 weights;
        uniform float order,flare;
        float lightstrip(float v,float w){return exp(-abs(v)/w);}
        float stripe(float v){return 1.-smoothstep(.0,max(.025,fwidth(v)*.92),abs(fract(v+.5)-.5));}
        void main(){
          vec3 n=normalize(cross(dFdx(pt),dFdy(pt)));
          if(local.z>.49)n=normalize(mix(n,normalize(spherical),weights.z));
          vec3 r=reflect(vec3(0.,0.,-1.),n);
          vec2 f=min(face,1.-face)/max(fwidth(face),vec2(.00001));
          float edge=min(f.x,f.y);
          float rim=pow(1.-abs(n.z),2.);
          float fres=lightstrip(edge,3.);
          float a=r.x*.83+r.y*.42+pt.x*.22+pt.y*.092;
          float light=.42*lightstrip(a-.39,.16)+.75*lightstrip(a+.68,.11)+.62*lightstrip(a+.57,.022)
            +.38*lightstrip(r.y+pt.y*.22-.8,.17)+.6*lightstrip(a-.21,.025);
          vec3 ice=mix(vec3(.25,.52,1.),vec3(.46,.95,1.),.5+order*.2);
          vec3 jade=mix(vec3(.04,.52,.56),vec3(.52,1.,.69),.5+order*.21);
          vec3 tint=ice*weights.x+jade*weights.y+vec3(.99,.63,.24)*weights.z;
          float tone=.34+.36*n.y+.24*local.y+.1*sin(pt.y*3.+pt.x)+.12*n.x;
          tone+=.13*lightstrip(local.x+.28,.1)+.14*lightstrip(local.y+.38,.065);
          vec3 body=tint*(tone+.15*weights.y);
          float meridian=max(stripe(local.x*5.),stripe(local.y*12.));
          body=mix(body,vec3(.022,.062,.083)+vec3(.078,.06,.033)*(.6+n.y)+tint*(.34*meridian+.12*rim),weights.z);
          vec3 sheen=mix(tint,vec3(1.),.48-.30*weights.z);
          body+=sheen*(light*(.54+.18*n.y)+.18*rim+.49*fres+.58*(1.-smoothstep(.0,1.3,edge)));
          body+=tint*(flare*.20+.10*lightstrip(local.y-.46,.018));
          gl_FragColor=vec4(body,1.);
        }`
    });
    const piece=mesh(geometry,mat,shapes);
    piece.frustumCulled=false;
  }
  // The chart sits in a milled two-level base with engraved grid lines.
  basic.rotation.y=.38;
  function plate(w,h,depth,mat,at){
    const p=new T.Shape(),r=.17,x=w/2,z=h/2;
    p.moveTo(-x+r,-z);p.lineTo(x-r,-z);p.quadraticCurveTo(x,-z,x,-z+r);
    p.lineTo(x,z-r);p.quadraticCurveTo(x,z,x-r,z);p.lineTo(-x+r,z);
    p.quadraticCurveTo(-x,z,-x,z-r);p.lineTo(-x,-z+r);p.quadraticCurveTo(-x,-z,-x+r,-z);
    const obj=mesh(new T.ExtrudeGeometry(p,{depth,bevelThickness:.035,bevelSize:.045,bevelSegments:3}),mat,basic);
    obj.rotation.x=-Math.PI/2;obj.position.y=at
  }
  plate(4.86,2.12,.13,chrome,-1.76);
  plate(4.78,2.06,.10,material(0x2965ad),-1.60);
  plate(4.85,2.1,.17,material(0x203954),-1.47);
  for(let x=-2.1;x<2.2;x+=.3)line([vec(x,-1.258,-.93),vec(x,-1.258,.93)],0x8ecfff,basic,.42);
  for(let z=-.9;z<1;z+=.3)line([vec(-2.3,-1.258,z),vec(2.3,-1.258,z)],0x8ecfff,basic,.42);
  const points=heights.map((h,i)=>vec((i-2)*.89,h-1.05,-.08));
  tube(points,.024,chrome,basic);
  points.forEach(p=>ball(.068,ivory,basic).position.copy(p));
  pro.rotation.x=.38;
  // Instrument dial and concentric indicators around the sector chart.
  hoop(2.32,.017,mint,pro).position.y=-.54;
  hoop(2.39,.009,chrome,pro).position.y=-.54;
  hoop(.80,.014,mint,pro).position.y=-.33;
  const ticks=[];
  for(let j=0;j<100;j++){
    const ang=j*tau/100;
    for(const r of [j%5?2.23:2.14,2.29])ticks.push(vec(r*Math.sin(ang),-.54,r*Math.cos(ang)));
  }
  add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ticks),new T.LineBasicMaterial({color:0x9fffe2})),pro);
  // A gyroscope surrounds the globe. Each rail owns its satellite.
  const rails=[];
  for(let k=0;k<3;k++){
    const orbit=add(new T.Group(),premium);
    orbit.rotation.set([.18,.72,-.55][k],0,[-.27,.84,-.91][k]);
    const radius=[2.29,2.11,1.98][k];
    hoop(radius,k===0?.028:.016,k===1?ivory:gold,orbit);
    const sat=add(new T.Group(),orbit);
    ball(k===0?.126:.09,ivory,sat).position.x=radius;
    ball(.045,gold,sat).position.x=-radius;
    rails.push(sat)
  }
  ball(1.29,material(0x332411),premium);
  const poles=add(new T.Group(),premium);
  poles.rotation.z=-.26;
  for(const side of [-1,1]){
    ball(.09,ivory,poles).position.y=1.6*side;
    hoop(.23,.022,gold,poles).position.y=1.59*side;
  }
  function pose(n){
    return {ring:+(n>0),globe:+(n===2),base:+(n===0),dial:+(n===1),rails:+(n===2),spread:0,twist:0}
  }
  const state=pose(initial),pointer={x:0,y:0};
  let tier=initial,tl=null,visible=false,frame=0,last=0,age=0,dirty=true;
  function draw(){
    const globe=state.globe,ring=state.ring;
    weight.set(1-ring,ring*(1-globe),ring*globe);
    flare.value=state.spread;
    shapes.rotation.y=weight.z*Math.sin(age*.31)*.52;
    const idle=motion.matches?0:Math.sin(age*.85);
    rig.position.y=.14+idle*.054+state.spread*.18;
    rig.rotation.y=pointer.x+idle*.075+state.twist;
    rig.rotation.x=pointer.y;
    [basic,pro,premium].forEach((group,i)=>{
      const amount=[state.base,state.dial,state.rails][i];
      group.visible=amount>.005;
      group.scale.setScalar(Math.max(.001,amount))
    });
    rails.forEach((o,i)=>o.rotation.y=(i===0?-.53:i*2.6)+age*(i===1?-.34:.32));
    gl.render(scene,camera);
    dirty=false
  }
  function tick(now){
    frame=0;
    if(!visible)return;
    if(!dirty&&!tl?.isActive()&&now-last<32){frame=requestAnimationFrame(tick);return}
    if(!motion.matches)age+=Math.min(.07,(now-last)/1000);
    last=now;draw();
    if(!motion.matches)frame=requestAnimationFrame(tick)
  }
  function refresh(){
    dirty=true;
    if(visible&&!frame)frame=requestAnimationFrame(tick)
  }
  const size=()=>{const n=Math.max(440,Math.min(960,Math.round((canvas.clientWidth||440)*Math.min(2,window.devicePixelRatio||1.5))));
    if(canvas.width!==n){gl.setSize(n,n,false);refresh()}
  };
  const resize=new ResizeObserver(size);resize.observe(canvas);
  function change(next,instant=false){
    tier=next;
    const p=pose(tier),gs=window.gsap;
    tl?.kill();
    if(instant||!visible||motion.matches||!gs){
      Object.assign(state,p);refresh();return
    }
    const distance=Math.hypot(p.ring-state.ring,p.globe-state.globe);
    const duration=Math.min(1.08,.44+distance*.44);
    const sign=Math.sign(p.ring+p.globe-state.ring-state.globe);
    const throughMiddle=state.globe>.5&&tier===0||state.ring<.5&&tier===2;
    const lag=throughMiddle?.27:0;
    // Bend around the vertical axis first, then close the poles. Reverse on descent.
    tl=gs.timeline()
      .to(state,{spread:.98,twist:sign*.32,duration:duration*.30,ease:'power2.out'},0)
      .to(state,{ring:p.ring,duration:duration*(.87-lag),ease:'power2.inOut'},duration*(.05+(sign<0?lag:0)))
      .to(state,{globe:p.globe,duration:duration*(.87-lag),ease:'power2.inOut'},duration*(.05+(sign>0?lag:0)))
      .to(state,{spread:0,twist:0,duration:duration*.70,ease:'power3.inOut'},duration*.30);
    for(const k of ['base','dial','rails']){
      tl.to(state,{[k]:p[k],duration:duration*(p[k]?.56:.34),ease:p[k]?'back.out(1.2)':'power2.in'},duration*(p[k]?.44:0))
    }
  }
  const reduce=()=>{pointer.x=pointer.y=0;change(tier,true)};
  motion.addEventListener('change',reduce);
  size();draw();
  return {
    change,
    visible(on){
      if(visible===on)return;
      visible=on;
      if(on){size();refresh()}
      else{cancelAnimationFrame(frame);frame=0;change(tier,true)}
    },
    aim(x,y){
      if(motion.matches)return;
      if(window.gsap)window.gsap.to(pointer,{x:x*.64,y:y*.36,overwrite:true,duration:.42,ease:'power2.out'});
      else{pointer.x=x*.64;pointer.y=y*.36}
    },
    dispose(){
      tl?.kill();window.gsap?.killTweensOf(pointer);resize.disconnect();
      motion.removeEventListener('change',reduce);cancelAnimationFrame(frame);
      scene.traverse(item=>{item.geometry?.dispose();item.material?.dispose()});gl.dispose()
    }
  };
};
