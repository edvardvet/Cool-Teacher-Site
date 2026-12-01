// Procedural title sequences. All coordinates below use the same 500 × 200 camera.
const courseFilms = (() => {
  const tau = Math.PI * 2;
  function stroke(g,points,color,width=1) {
    g.beginPath();
    points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    g.strokeStyle=color; g.lineWidth=width; g.stroke();
  }
  function polygon(g,points,fill) {
    g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
    g.fillStyle=fill;g.fill();
  }
  function dot(g,x,y,r,color) {
    g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=color;g.fill();
  }
  function network(g,t) {
    const counts=[4,6,7,6,4];
    const travel=(t*.46+.65)%(counts.length-1);
    const planes=counts.map((count,layer)=>{
      const x=35+107*layer, tilt=.54+.09*Math.sin(t*.19+layer*.27);
      const unit=11.3, points=[];
      for(let row=0;row<count;row++)for(let col=0;col<count;col++){
        const u=(col-(count-1)/2)*unit,v=(row-(count-1)/2)*unit;
        points.push([x+u*tilt,101+v*1.55-u*.48]);
      }
      return points;
    });
    for(let layer=0;layer<planes.length;layer++){
      const nodes=planes[layer],n=counts[layer];
      if(layer+1<planes.length) {
        const next=planes[layer+1],pulse=travel-layer;
        nodes.forEach(([ax,ay],i)=>{
          for(let branch=0;branch<2;branch++){
            const j=(Math.floor(i*next.length/nodes.length)+branch*(counts[layer+1]+1))%next.length;
            const [bx,by]=next[j],mid=(ax+bx)*.5;
            g.beginPath();g.moveTo(ax,ay);g.bezierCurveTo(mid,ay,mid,by,bx,by);
            g.lineWidth=.62;g.strokeStyle=branch?"rgba(134,158,240,.2)":"rgba(120,193,255,.47)";g.stroke();
            if(pulse>=0 && pulse<=1 && branch===0 && i%2===0){
              const s=1-pulse,k=pulse;
              dot(g,s*s*s*ax+3*s*k*mid+k*k*k*bx,(s*s*s+3*s*s*k)*ay+(3*s*k*k+k*k*k)*by,1.5,"#ffd6a4");
            }
          }
        });
      }
      const perimeter=[nodes[0],nodes[n-1],nodes[n*n-1],nodes[n*(n-1)],nodes[0]];
      polygon(g,perimeter,"rgba(56,99,170,.16)");stroke(g,perimeter,"rgba(150,193,252,.53)",.8);
      const glow=Math.max(0,1-Math.abs(travel-layer)*2);
      for(const [x,y] of nodes)dot(g,x,y,1.1+glow*.8,glow>.55?"#ffd2a6":"#afd8ff");
    }
  }
  function circuit(g,t,width,height) {
    if(!width || !height) return;
    // Match the centered cover crop so the reflection follows the front row of pins.
    const scale=Math.max(width/1254,height/355);
    const phase=t%6/6;
    const x=width/2+(524+334*phase-627)*scale;
    const y=height/2+(324-134*phase-177.5)*scale;
    const radius=58*scale, glow=Math.sin(phase*Math.PI)**2;
    const reflection=g.createRadialGradient(x,y,0,x,y,radius);
    reflection.addColorStop(0,`rgba(255,244,170,${.32*glow})`);
    reflection.addColorStop(1,"rgba(255,244,170,0)");
    g.fillStyle=reflection;
    g.fillRect(x-radius,y-radius,radius*2,radius*2);
  }
  function vector(g,t) {
    for(let i=42;i>=0;i--){
      const phase=t*.23+i*.032, r=1-i*.012;
      const pts=[];
      for(let k=0;k<=160;k++){
        const a=k/160*tau;
        const wave=1+.23*Math.sin(3*a+phase)+.09*Math.cos(5*a-phase);
        pts.push([244+141*r*wave*Math.cos(a)+i*.52,99+70*r*wave*Math.sin(a)-i*.28]);
      }
      stroke(g,pts,i%7===0?"#f4d4af":`hsla(${19+i*.6},85%,${72-i*.7}%,.85)`,i%7===0?1.4:.82);
    }
  }
  const modelingFaces=(() => {
    const sides=40;
    // A continuous cross section joins the beveled shell to both ends of the bore.
    const profile=[
      [59,-43,9],[63,-39,12],[63,-19,12],[63,0,12],[63,19,12],[63,39,12],[59,43,9],
      [51,43,10],[39,43,8],[31,43],[28,39],[28,18],[28,0],[28,-18],[28,-39],[31,-43],[43,-43,6]
    ];
    const rings=profile.map(([size,y,corner])=>Array.from({length:sides},(_,i)=>{
      const angle=i*tau/sides, x=Math.cos(angle), z=Math.sin(angle);
      if(!corner) return [size*x,y,size*z];
      let radius=size/Math.max(Math.abs(x),Math.abs(z));
      const center=size-corner;
      if(radius*Math.min(Math.abs(x),Math.abs(z))>center){
        const along=center*(Math.abs(x)+Math.abs(z));
        radius=along+Math.sqrt(Math.max(0,along**2-2*center**2+corner**2));
      }
      return [radius*x,y,radius*z];
    }));
    return rings.flatMap((ring,index)=>{
      const next=rings[(index+1)%rings.length];
      return ring.map((point,i)=>{
        const j=(i+1)%sides, points=[point,next[i],next[j],ring[j]];
        const [ax,ay,az]=next[i].map((value,k)=>value-point[k]);
        const [bx,by,bz]=ring[j].map((value,k)=>value-point[k]);
        const normal=[ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx];
        const length=Math.hypot(...normal);
        const center=point.map((_,axis)=>points.reduce((sum,p)=>sum+p[axis],0)/points.length);
        return {points,normal:normal.map(value=>value/length),center,front:index>=6&&index<=8};
      });
    });
  })();

  function modeling(g,t) {
    const angle=.43+.19*Math.sin(t*.78);
    const c=Math.cos(angle), s=Math.sin(angle);
    const project=([x,y,z])=>[250+(x*c-y*s)*1.15,95+(x*s+y*c)*.32-z*.94];
    const floor=(x,y)=>[250+x+y*.65,174+y*.22];
    const grid=g.createLinearGradient(0,150,0,198);
    grid.addColorStop(0,"rgba(171,133,255,0)");grid.addColorStop(.48,"rgba(171,133,255,.25)");grid.addColorStop(1,"rgba(171,133,255,0)");
    for(let i=-180;i<=180;i+=20) stroke(g,[floor(i,-110),floor(i,110)],grid,.75);
    for(let i=-110;i<=110;i+=20) stroke(g,[floor(-180,i),floor(180,i)],grid,.75);
    g.save();g.translate(259,177);g.scale(1,.17);
    const shadow=g.createRadialGradient(0,0,5,0,0,104);
    shadow.addColorStop(0,"rgba(8,3,31,.85)");shadow.addColorStop(1,"rgba(8,3,31,0)");
    g.fillStyle=shadow;g.fillRect(-104,-104,208,208);g.restore();

    const enamel=g.createLinearGradient(174,30,319,165);
    enamel.addColorStop(0,"#ae56ff");enamel.addColorStop(.45,"#781bec");enamel.addColorStop(1,"#452196");
    const mesh=g.createLinearGradient(236,0,297,0);
    mesh.addColorStop(0,"rgba(234,216,255,0)");mesh.addColorStop(1,"rgba(234,216,255,.82)");
    const faces=[];
    for(const {points,normal:[nx,ny,nz],center:[x,y,z],front} of modelingFaces){
      const viewY=nx*s+ny*c;
      if(viewY*.94+nz*.32<=0) continue;
      const viewX=nx*c-ny*s;
      const light=Math.max(0,-viewX*.42+viewY*.47+nz*.77);
      const shine=Math.max(0,-viewX*.18+viewY*.84+nz*.51)**12;
      const fill=front?enamel:`hsl(${262+12*light} 83% ${23+31*light+24*shine}%)`;
      faces.push({depth:(x*s+y*c)*.94+z*.32,points:points.map(project),fill});
    }
    faces.sort((a,b)=>a.depth-b.depth);
    g.lineJoin="round";
    for(const face of faces){
      polygon(g,face.points,face.fill);
      g.lineWidth=.85;g.strokeStyle=face.fill;g.stroke();
      g.lineWidth=.7;g.strokeStyle=mesh;g.stroke();
    }
    g.lineJoin="miter";
  }

  function robot(g,t) {
    const swing=(1-Math.cos(t*tau/6))/2;
    const yaw=.18+.39*swing, reach=131-16*swing, z=28+13*swing;
    const x=reach*Math.cos(yaw), y=reach*Math.sin(yaw);
    const jaws=6*(1-swing), roll=yaw-.22;
    const project=([a,b,h])=>[150+a*1.6,164+b*.48-h*1.1];
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const diff=(a,b)=>a.map((v,i)=>v-b[i]);
    const unit=v=>{const len=Math.hypot(...v);return v.map(n=>n/len);};
    const offset=(v,dir,d)=>v.map((n,i)=>n+dir[i]*d);
    const faces=[];
    const metal=[176,180,185], graphite=[50,46,54], orange=[255,79,24], collar=[179,42,19];
    function face(points,color) {
      const normal=unit(cross(diff(points[1],points[0]),diff(points[2],points[0])));
      if(normal[1]*.92+normal[2]*.40<.001)return;
      const light=.39+.61*Math.max(0,-normal[0]*.34+normal[1]*.36+normal[2]*.86);
      const spec=66*Math.pow(Math.max(0,-normal[0]*.22+normal[1]*.65+normal[2]*.72),16);
      const fill="rgb("+color.map(v=>Math.min(255,Math.round(v*light+spec))).join(",")+")";
      const depth=points.reduce((s,p)=>s+p[1]*.92+p[2]*.40,0)/points.length;
      faces.push({depth,points:points.map(project),fill});
    }
    function cylinder(a,b,r1,r2,color,sides=18) {
      const axis=unit(diff(b,a)),u=unit(cross(Math.abs(axis[2])>.9?[0,1,0]:[0,0,1],axis)),v=cross(axis,u);
      const ring=(p,r)=>Array.from({length:sides},(_,i)=>{
        const angle=tau*i/sides;
        return p.map((n,k)=>n+r*(u[k]*Math.cos(angle)+v[k]*Math.sin(angle)));
      });
      const lower=ring(a,r1),upper=ring(b,r2);
      for(let i=0;i<sides;i++){const j=(i+1)%sides;face([lower[i],lower[j],upper[j],upper[i]],color);}
      face(upper,color);face(lower.reverse(),color);
    }
    function block(center,w,d,h,angle,color) {
      const [cx,cy,cz]=center,c=Math.cos(angle),s=Math.sin(angle);
      const ring=level=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[cx+(a*c-b*s)/2,cy+(a*s+b*c)/2,cz+level*h/2]);
      const bot=ring(-1),top=ring(1);
      face(top,color);
      for(let i=0;i<4;i++){const j=(i+1)%4;face([bot[i],bot[j],top[j],top[i]],color);}
      face(bot.reverse(),color);
    }
    const axis=[-Math.sin(yaw),Math.cos(yaw),0];
    const radial=(r,h)=>[r*Math.cos(yaw),r*Math.sin(yaw),h];
    const shoulder=radial(0,40),wrist=radial(reach,z+28);
    // Solve the shoulder/elbow in their rotating vertical plane. Both links
    // retain their lengths while the tool stays upright.
    const dz=wrist[2]-shoulder[2], dist=Math.hypot(reach,dz), upper=79, fore=82;
    const along=(upper*upper-fore*fore+dist*dist)/(2*dist);
    const rise=Math.sqrt(Math.max(0,upper*upper-along*along));
    const elbow=radial((along*reach-rise*dz)/dist,40+(along*dz+rise*reach)/dist);
    function bearing(p,r,width) {
      cylinder(offset(p,axis,-width/2),offset(p,axis,width/2),r,r,graphite);
      for(const side of [-1,1]){
        const a=offset(p,axis,side*width/2),b=offset(a,axis,side*2);
        const cap=offset(b,axis,side);
        cylinder(a,b,r*.88,r*.84,collar);
        cylinder(b,cap,r*.72,r*.70,graphite);
        for(let i=0;i<5;i++){
          const angle=i*tau/5, d=r*.56*Math.cos(angle);
          const bolt=[cap[0]+d*Math.cos(yaw),cap[1]+d*Math.sin(yaw),cap[2]+r*.56*Math.sin(angle)];
          cylinder(bolt,offset(bolt,axis,side*.6),.85,.85,metal,6);
        }
      }
    }
    function link(start,end,wide,narrow) {
      const direction=diff(end,start);
      const bevelStart=offset(start,direction,.15), bevelEnd=offset(start,direction,.84);
      cylinder(start,bevelStart,wide-2,wide,orange,16);
      cylinder(bevelStart,bevelEnd,wide,narrow,orange,16);
      cylinder(bevelEnd,end,narrow,narrow-2,orange,16);
    }
    g.save();
    g.save();g.translate(201,170);g.scale(1,.19);
    const shadow=g.createRadialGradient(0,0,5,0,0,120);
    shadow.addColorStop(0,"rgba(15,4,9,.78)");shadow.addColorStop(1,"rgba(15,4,9,0)");
    g.fillStyle=shadow;g.fillRect(-120,-120,240,240);g.restore();
    cylinder([0,0,0],[0,0,6],35,35,graphite,28);
    cylinder([0,0,6],[0,0,16],30,28,graphite,28);
    cylinder([0,0,16],[0,0,22],27,26,orange,28);
    block(radial(0,30),38,31,19,yaw,orange);
    link(shoulder,elbow,15,11.5);
    link(elbow,wrist,13,8.5);
    cylinder(offset(shoulder,axis,14),offset(elbow,axis,11),1.9,1.5,collar,10);
    cylinder(offset(elbow,axis,11),offset(wrist,axis,8),1.5,1.2,collar,10);
    bearing(shoulder,16,34);bearing(elbow,13,26);bearing(wrist,9,18);
    cylinder([x,y,z+13],wrist,7,7,graphite);block([x,y,z+12],38,12,8,roll,metal);
    const gripAxis=[Math.cos(roll),Math.sin(roll),0];
    for(const side of [-1,1]){
      const finger=offset([x,y,z+3],gripAxis,side*(11+jaws));
      block(finger,4.5,10,15,roll,metal);
      const tip=offset([finger[0],finger[1],z-5],gripAxis,-side*2.5);
      block(tip,6,8,5,roll,graphite);
    }
    faces.sort((a,b)=>a.depth-b.depth);
    // Cover antialiasing seams between adjacent metal facets.
    g.lineWidth=.6;g.lineJoin="round";
    for(const f of faces){polygon(g,f.points,f.fill);g.strokeStyle=f.fill;g.stroke();}
    g.restore();
  }
  function code(g,t) {
    const lines=["let score = 0;","function onAnswer(event) {","  const color = event.currentTarget.value;","  if (color === target) score += 1;","  output.textContent = score;","}","button.addEventListener('click', onAnswer);"];
    g.save();g.transform(1,-.035,.08,1,54,31);g.font="14px Consolas,monospace";
    const row=Math.floor(t*.8)%lines.length;g.fillStyle="#334054";g.fillRect(0,row*20-13,394,18);
    lines.forEach((line,i)=>{g.fillStyle="#73859b";g.fillText(String(i+1).padStart(2,"0"),4,i*20);g.fillStyle=i===row?"#ffd2a2":"#bfcee1";g.fillText(line,33,i*20);});g.restore();
  }
  function spectrum(g,t) {
    for(let i=0;i<100;i++){
      const h=3+Math.abs(Math.sin(i*.08+t*.5)*Math.cos(i*.16-t*.37))*(68+16*Math.sin(i*.23));
      stroke(g,[[51+i*4,100-h],[51+i*4,100+h]],`hsl(${18+i*.36},80%,${54+i*.16}%)`,2);
    }
  }
  function drafting(g,t) {
    const lift=10+10*Math.sin(t*.45), proj=(x,y,z)=>[248+x-y*.56,104+x*.10+y*.54-z];
    for(const z of [0,12+lift,30+lift*1.6]){
      const color=z===0?"#536d87":z<30?"#e89768":"#d4dce2";
      const outline=[[-95,-51],[95,-51],[95,51],[-95,51],[-95,-51]].map(([x,y])=>proj(x,y,z));stroke(g,outline,color,1.7);
      for(const [x,y,r] of [[-74,-33,3],[74,-33,3],[-74,33,3],[74,33,3],[27,0,20],[-43,0,7]]){
        const ring=Array.from({length:33},(_,i)=>proj(x+r*Math.cos(i*tau/32),y+r*Math.sin(i*tau/32),z));stroke(g,ring,color,1);
      }
    }
    g.setLineDash([3,4]);for(const x of [-95,95])for(const y of [-51,51])stroke(g,[proj(x,y,0),proj(x,y,48+lift)],"#88969c",.8);
    g.setLineDash([]);
  }
  function layout(g,t) {
    const phase=(1+Math.cos(t*.55))/2;
    const w=160+214*phase,x=(500-w)/2,y=16,h=167;
    g.fillStyle="#e8e5dc";g.fillRect(x,y,w,h);
    g.fillStyle="#b7bac1";g.fillRect(x,y,w,12);
    for(let i=0;i<3;i++)dot(g,x+9+i*7,y+6,1.8,"#52585f");
    const left=x+12,right=x+w-12,top=y+27;
    g.fillStyle="#172b66";g.font="bold 19px Georgia";g.fillText("Portfolio",left,top+15);
    stroke(g,[[left,top+24],[right,top+24]],"#858eaa");
    const column=(w-30)/2;
    const rect=(px,py,ww,hh,fill)=>{g.fillStyle=fill;g.fillRect(px,py,ww,hh);};
    const stacked=Math.max(0,Math.min(1,(236-w)/28));
    const blockWidth=column+stacked*(w-24-column);
    for(let i=0;i<2;i++){
      const bx=left+i*(column+6)*(1-stacked),by=top+30+i*45*stacked;
      rect(bx,by,blockWidth,59-27*stacked,i?"#b0afc9":"#d37446");
      stroke(g,[[bx+3,by+53-27*stacked],[bx+blockWidth*.34,by+14],[bx+blockWidth*.61,by+29],[bx+blockWidth-4,by+7]],i?"#534c76":"#ffe4be",2);
      rect(bx,by+64-27*stacked,blockWidth*.61,3,"#333740");
    }
    stroke(g,[[x-10,13],[x-10,186]],"#edb786",1);stroke(g,[[x+w+10,13],[x+w+10,186]],"#edb786",1);
  }
  function typography(g,t) {
    g.fillStyle="#cbc4b6";g.font="italic 24px Georgia";
    const words=["В дверь постучали.","На пороге лежал ключ.","Но дверь уже была открыта."];
    const chars=Math.floor(t*10)%100;
    words.forEach((line,i)=>{g.fillText(line.slice(0,Math.max(0,chars-i*23)),57,62+i*42);stroke(g,[[56,70+i*42],[454,70+i*42]],"#68584b",.65);});
  }
  function filmstrip(g,t) {
    const left=36,w=429,play=left+(t*.064%1)*w;
    for(let i=0;i<=48;i++){const x=left+i*w/48;stroke(g,[[x,42],[x,i%8?47:54]],"#9aa8ad",1);}
    for(const [x,len,color] of [[36,105,"#506b87"],[144,171,"#345b83"],[318,147,"#65798c"]]){
      g.fillStyle=color;g.fillRect(x,63,len,44);
      for(let j=4;j<len;j+=9){g.fillStyle="rgba(255,255,255,.21)";g.fillRect(x+j,70+(j%13),2,20-j%8);}
    }
    g.fillStyle="#1e514c";g.fillRect(left,114,w,36);
    for(let i=0;i<200;i++){const x=left+i*w/200,h=2+12*Math.abs(Math.sin(i*.21)*Math.cos(i*.095));stroke(g,[[x,132-h],[x,132+h]],"#9acabc",1);}
    stroke(g,[[play,37],[play,156]],"#ffbd88",2);polygon(g,[[play-5,34],[play+5,34],[play,42]],"#ffbd88");
  }
  function score(g,t) {
    const a=Math.floor(t*.7)%10,b=Math.floor(t*.44)%10;
    g.textAlign="center";g.fillStyle="#d1d9e1";g.font="75px Consolas,monospace";g.fillText(a+" : "+b,250,124);
    stroke(g,[[121,149],[379,149]],"#8ba9c5",1);g.textAlign="start";
  }
  function pattern(g,t) {
    for(let x=0;x<14;x++)for(let y=0;y<6;y++){
      g.save();g.translate(20+x*36,12+y*36);g.rotate((x+y)%2*Math.PI/2+.28*Math.sin(t*.48));
      g.beginPath();g.moveTo(-13,13);g.quadraticCurveTo(-14,-12,13,-13);g.quadraticCurveTo(14,12,-13,13);
      g.strokeStyle=(x+y)%3?"#d0a181":"#fae5c5";g.stroke();g.restore();
    }
  }
  const painters={ai:network,graphics:vector,modeling,robotics:robot,code,spectrum,drafting,layout,text:typography,film:filmstrip,score,pattern};
  let stop=()=>{},paused=false;
  return {
    mount(root) {
      stop();
      const cards=Array.from(root.querySelectorAll("canvas[data-film]"));
      if(!cards.length) return;
      const motion=matchMedia("(prefers-reduced-motion: reduce)");
      const visible=new Set(),sizes=new Map();let frame=0,elapsed=0,last=0;
      function paint(canvas) {
        const size=sizes.get(canvas);if(!size) return;
        const [width,height,ratio]=size, g=canvas.getContext("2d");if(!g)return;
        g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,width,height);
        const {film,offset}=canvas.dataset, time=elapsed+Number(offset);
        if(film==="electronics"){
          circuit(g,time,width,height);
          return;
        }
        const scale=Math.min(width/435,height/183);
        g.translate(width/2-250*scale,height/2-100*scale);g.scale(scale,scale);
        (painters[film]||painters.code)(g,time);
      }
      function tick(now) {
        frame=0;if(now-last>=30){elapsed+=Math.min(now-last,100)/1000;last=now;visible.forEach(paint);}
        frame=requestAnimationFrame(tick);
      }
      function sync() {
        cancelAnimationFrame(frame);frame=0;last=performance.now();
        if(visible.size&&!document.hidden&&!motion.matches&&!paused) frame=requestAnimationFrame(tick);
        const control=root.querySelector("[data-film-toggle]");
        if(control){control.hidden=motion.matches;control.textContent=paused?"Включить движение":"Пауза анимации";control.setAttribute("aria-pressed",String(paused));}
      }
      const io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);}sync();});
      const ro=new ResizeObserver(entries=>{for(const e of entries){
        const {width,height}=e.contentRect, ratio=Math.min(devicePixelRatio||1,1.5);
        e.target.width=Math.max(1,Math.round(width*ratio));e.target.height=Math.max(1,Math.round(height*ratio));
        sizes.set(e.target,[width,height,ratio]);paint(e.target);
      }});
      cards.forEach(c=>{io.observe(c);ro.observe(c);});
      const toggle=root.querySelector("[data-film-toggle]");
      if(toggle)toggle.onclick=()=>{paused=!paused;sync();};
      motion.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);sync();
      stop=()=>{cancelAnimationFrame(frame);io.disconnect();ro.disconnect();document.removeEventListener("visibilitychange",sync);motion.removeEventListener("change",sync);stop=()=>{};};
    }
  };
})();
