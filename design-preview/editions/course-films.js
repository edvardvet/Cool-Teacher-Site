// Procedural scenes use a 500 × 200 camera. Photo overlays use the cover's coordinates.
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
  function light(g,x,y,radius,color,opacity) {
    const glow=g.createRadialGradient(x,y,0,x,y,radius);
    glow.addColorStop(0,`rgba(${color},${opacity})`);
    glow.addColorStop(1,`rgba(${color},0)`);
    g.fillStyle=glow;
    g.fillRect(x-radius,y-radius,radius*2,radius*2);
  }
  function trace(points) {
    let length=0;
    const segments=points.slice(1).map(([x,y],i)=>{
      const [left,top]=points[i], dx=x-left, dy=y-top;
      const start=length, distance=Math.hypot(dx,dy);
      length+=distance;
      return {left,top,dx,dy,start,distance};
    });
    return phase=>{
      const position=Math.max(0,Math.min(length,phase*length));
      const segment=segments.find(({start,distance})=>position<=start+distance) || segments.at(-1);
      const progress=(position-segment.start)/segment.distance;
      return [segment.left+segment.dx*progress,segment.top+segment.dy*progress];
    };
  }
  function pulse(g,path,phase,color,size) {
    if(phase<=0 || phase>=1) return;
    const fade=Math.min(1,phase*9,(1-phase)*9);
    const [x,y]=path(phase);
    const tail=Array.from({length:6},(_,i)=>path(phase-(5-i)*.008));
    const gradient=g.createLinearGradient(...tail[0],x,y);
    gradient.addColorStop(0,`rgba(${color},0)`);
    gradient.addColorStop(1,`rgba(${color},${.86*fade})`);
    stroke(g,tail,gradient,size*.7);
    light(g,x,y,size*3,color,.57*fade);
    dot(g,x,y,size*.35,`rgba(255,251,227,${fade})`);
  }
  const networkTraces=[
    [[309,127],[724,127],[1134,222]],
    [[309,220],[724,128],[1134,127]],
    [[309,309],[724,222],[1134,308]],
    [[309,403],[724,310],[1134,399]]
  ].map(trace);
  function network(g,t) {
    networkTraces.forEach((path,i)=>pulse(g,path,((t+i*.86)%4.4)/2.25,i%2?"255,208,132":"147,225,255",8));
  }
  const circuitTraces=[
    [[856,215],[865,233],[887,254],[980,263],[1132,354]],
    [[827,224],[840,248],[866,273],[963,283],[1050,353]],
    [[797,233],[807,259],[878,308],[952,354]],
    [[453,225],[447,254],[433,265],[245,311],[233,321],[226,354]]
  ].map(trace);
  function circuit(g,t) {
    const phase=t%6/6;
    light(g,524+334*phase,324-134*phase,55,"255,244,170",.26*Math.sin(phase*Math.PI)**2);
    circuitTraces.forEach((path,i)=>pulse(g,path,((t+i*.69)%3.2)/1.58,"234,255,162",8.5));
  }
  function vector(g,t) {
    const shimmer=235+90*Math.sin(t*.53), gold=g.createLinearGradient(81,150,420,48);
    gold.addColorStop(0,"#936120");
    gold.addColorStop(.31,"#d4a044");
    gold.addColorStop(.58+.16*Math.sin(t*.53),"#fff0ad");
    gold.addColorStop(1,"#a8762c");
    g.save();
    for(let i=40;i>=0;i--){
      const phase=t*.24+i*.036, r=1-i*.013;
      const points=Array.from({length:141},(_,k)=>{
        const a=k/140*tau;
        const wave=1+.23*Math.sin(3*a+phase)+.09*Math.cos(5*a-phase);
        return [244+141*r*wave*Math.cos(a)+i*.5,99+70*r*wave*Math.sin(a)-i*.27];
      });
      g.globalAlpha=i===0?1:.37+(40-i)*.009;
      stroke(g,points,gold,i===0?1.8:i%8===0?1.2:.82);
      if(i!==0) continue;
      for(const index of [17,62,107]){
        const [x,y]=points[index], before=points[index-1], after=points[index+1];
        const length=Math.hypot(after[0]-before[0],after[1]-before[1]);
        const dx=(after[0]-before[0])*15/length, dy=(after[1]-before[1])*15/length;
        stroke(g,[[x-dx,y-dy],[x+dx,y+dy]],"#a77d43",.8);
        dot(g,x-dx,y-dy,1.4,"#d2a864");dot(g,x+dx,y+dy,1.4,"#d2a864");
        g.fillStyle=Math.abs(x-shimmer)<58?"#fff0ad":"#d6a757";
        g.fillRect(x-2,y-2,4,4);
      }
    }
    g.restore();
  }
  const difference=(a,b)=>a.map((value,i)=>value-b[i]);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=v=>{const length=Math.hypot(...v);return v.map(value=>value/length);};

  const modelingFaces=(() => {
    const sides=40;
    // A continuous cross section joins the beveled shell to both ends of the bore.
    const profile=[
      [59,-36,9],[62,-35,11],[63,-32,12],[63,-16,12],[63,0,12],[63,16,12],[63,32,12],[62,35,11],[59,36,9],
      [50,36,10],[39,36],[34,33],[33,29],[33,15],[33,0],[33,-15],[33,-29],[34,-33],[39,-36],[47,-36,6]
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
    const patches=rings.map((ring,index)=>{
      const next=rings[(index+1)%rings.length];
      return ring.map((point,i)=>{
        const j=(i+1)%sides, points=[point,next[i],next[j],ring[j]];
        const normal=unit(cross(difference(next[i],point),difference(ring[j],point)));
        return {points,normal};
      });
    });
    function roundedNormal(row,column,normal) {
      const smooth=[0,0,0];
      for(const rowOffset of [-1,0]) for(const columnOffset of [-1,0]){
        const neighbor=patches[(row+rowOffset+rings.length)%rings.length][(column+columnOffset+sides)%sides].normal;
        const agreement=normal.reduce((sum,value,i)=>sum+value*neighbor[i],0);
        if(agreement>.62) neighbor.forEach((value,i)=>{smooth[i]+=value;});
      }
      return unit(smooth);
    }
    return patches.flatMap((patch,row)=>patch.map(({points,normal},column)=>({
      points,
      normals:[[row,column],[row+1,column],[row+1,column+1],[row,column+1]].map(([r,c])=>roundedNormal(r,c,normal)),
      color:[123,31,240],
      gloss:row>=11&&row<=17?.30:.74
    })));
  })();

  function modeling(scene,t) {
    const angle=.30+.20*Math.sin(t*.78);
    const c=Math.cos(angle), s=Math.sin(angle);
    const project=([x,y,z])=>[250+(x*c-y*s)*1.23,95+(x*s+y*c)*.32-z*.96,(x*s+y*c)*.95+z*.32];
    const view=([x,y,z])=>[x*c-y*s,.95*z-.32*(x*s+y*c),.95*(x*s+y*c)+.32*z];
    return scene.render(modelingFaces,project,view,true);
  }
  function modelFloor(g) {
    const floor=(x,y)=>[250+x+y*.65,174+y*.22];
    const grid=g.createLinearGradient(0,150,0,198);
    grid.addColorStop(0,"rgba(171,133,255,0)");grid.addColorStop(.48,"rgba(171,133,255,.25)");grid.addColorStop(1,"rgba(171,133,255,0)");
    for(let i=-180;i<=180;i+=20) stroke(g,[floor(i,-110),floor(i,110)],grid,.75);
    for(let i=-110;i<=110;i+=20) stroke(g,[floor(-180,i),floor(180,i)],grid,.75);
    g.save();g.translate(259,177);g.scale(1,.17);
    const shadow=g.createRadialGradient(0,0,5,0,0,104);
    shadow.addColorStop(0,"rgba(8,3,31,.85)");shadow.addColorStop(1,"rgba(8,3,31,0)");
    g.fillStyle=shadow;g.fillRect(-104,-104,208,208);g.restore();

  }

  function robot(scene,t) {
    const phase=t*tau/6.5, swing=(1-Math.cos(phase))/2;
    const yaw=.10+.48*swing, reach=134-20*swing, z=26+16*swing;
    const x=reach*Math.cos(yaw), y=reach*Math.sin(yaw);
    const jaws=3.1+3.1*Math.cos(phase-.54), roll=yaw-.28;
    const project=([a,b,h])=>[148+a*1.76,165+b*.50-h*1.16,b*.92+h*.40];
    const view=([a,b,h])=>[a,.92*h-.40*b,.92*b+.40*h];
    const offset=(v,dir,d)=>v.map((n,i)=>n+dir[i]*d);
    const faces=[];
    const metal=[166,167,174], graphite=[39,36,41], orange=[255,127,33];
    function face(points,color,gloss,normals) {
      if(!normals){
        const normal=unit(cross(difference(points[1],points[0]),difference(points[2],points[0])));
        normals=points.map(()=>normal);
      }
      faces.push({points,normals,color,gloss});
    }
    function cylinder(a,b,r1,r2,color,sides=24,gloss=.62) {
      const length=Math.hypot(...difference(b,a));
      const axis=unit(difference(b,a)),u=unit(cross(Math.abs(axis[2])>.9?[0,1,0]:[0,0,1],axis)),v=cross(axis,u);
      const radial=Array.from({length:sides},(_,i)=>{
        const angle=tau*i/sides;
        return u.map((value,k)=>value*Math.cos(angle)+v[k]*Math.sin(angle));
      });
      const ring=(p,r)=>radial.map(direction=>offset(p,direction,r));
      const lower=ring(a,r1),upper=ring(b,r2);
      const normals=radial.map(direction=>unit(offset(direction,axis,(r1-r2)/length)));
      for(let i=0;i<sides;i++){
        const j=(i+1)%sides;
        face([lower[i],lower[j],upper[j],upper[i]],color,gloss,[normals[i],normals[j],normals[j],normals[i]]);
      }
      face(upper,color,gloss,upper.map(()=>axis));
      face(lower.reverse(),color,gloss,lower.map(()=>axis.map(value=>-value)));
    }
    function block(center,w,d,h,angle,color) {
      const [cx,cy,cz]=center,c=Math.cos(angle),s=Math.sin(angle);
      const ring=level=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[cx+(a*c-b*s)/2,cy+(a*s+b*c)/2,cz+level*h/2]);
      const bot=ring(-1),top=ring(1);
      face(top,color,.6);
      for(let i=0;i<4;i++){const j=(i+1)%4;face([bot[i],bot[j],top[j],top[i]],color,.6);}
      face(bot.reverse(),color,.6);
    }
    const axis=[-Math.sin(yaw),Math.cos(yaw),0];
    const radial=(r,h)=>[r*Math.cos(yaw),r*Math.sin(yaw),h];
    const shoulder=radial(0,40),wrist=radial(reach,z+28);
    // Solve the shoulder/elbow in their rotating vertical plane. Both links
    // retain their lengths while the tool stays upright.
    const dz=wrist[2]-shoulder[2], dist=Math.hypot(reach,dz), upper=79, fore=86;
    const along=(upper*upper-fore*fore+dist*dist)/(2*dist);
    const rise=Math.sqrt(Math.max(0,upper*upper-along*along));
    const elbow=radial((along*reach-rise*dz)/dist,40+(along*dz+rise*reach)/dist);
    function bearing(p,r,width) {
      cylinder(offset(p,axis,-width/2),offset(p,axis,width/2),r,r,graphite);
      for(const side of [-1,1]){
        const a=offset(p,axis,side*width/2),b=offset(a,axis,side*2.7);
        const cap=offset(b,axis,side*1.25);
        cylinder(a,b,r*.95,r*.85,orange);
        cylinder(b,cap,r*.75,r*.71,graphite,30,.31);
        for(let i=0;i<5;i++){
          const angle=i*tau/5, d=r*.56*Math.cos(angle);
          const bolt=[cap[0]+d*Math.cos(yaw),cap[1]+d*Math.sin(yaw),cap[2]+r*.56*Math.sin(angle)];
          cylinder(bolt,offset(bolt,axis,side*.6),.85,.85,metal,6);
        }
      }
    }
    function link(start,end,wide,narrow) {
      const direction=difference(end,start);
      const bevelStart=offset(start,direction,.15), bevelEnd=offset(start,direction,.84);
      cylinder(start,bevelStart,wide-3,wide,orange,32,.78);
      cylinder(bevelStart,bevelEnd,wide,narrow,orange,32,.78);
      cylinder(bevelEnd,end,narrow,narrow-2,orange,32,.78);
    }
    cylinder([0,0,0],[0,0,5],36,36,graphite,40,.35);
    cylinder([0,0,5],[0,0,7],36,32,metal,40,.77);
    cylinder([0,0,7],[0,0,15],30,29,graphite,40,.37);
    cylinder([0,0,15],[0,0,23],29,26,orange,40);
    for(let i=0;i<6;i++){
      const angle=i*tau/6, bx=33*Math.cos(angle), by=33*Math.sin(angle);
      cylinder([bx,by,6],[bx,by,8],1.45,1.3,graphite,8);
    }
    block(radial(0,30),38,31,19,yaw,orange);
    link(shoulder,elbow,15,11.5);
    link(elbow,wrist,13,8.5);
    bearing(shoulder,16,34);bearing(elbow,13,26);bearing(wrist,9,18);
    cylinder([x,y,z+13],wrist,6.6,7.2,graphite,24,.36);
    block([x,y,z+12],30,16,9,roll,graphite);
    const gripAxis=[Math.cos(roll),Math.sin(roll),0];
    const gripNormal=[-Math.sin(roll),Math.cos(roll),0];
    for(const side of [-1,1]){
      const base=offset([x,y,z+6],gripAxis,side*(9+jaws));
      const segments=[
        [[-2,4],[3,4],[7,-5],[2,-5]],
        [[2,-5],[7,-5],[4,-15],[-1,-13]]
      ];
      for(const segment of segments){
        const outline=side===1?segment:segment.slice().reverse();
        const rim=depth=>outline.map(([out,height])=>offset(offset([base[0],base[1],base[2]+height],gripAxis,out*side),gripNormal,depth));
        const near=rim(4.4), far=rim(-4.4);
        face(near,metal,.91);
        face(far.slice().reverse(),metal,.91);
        for(let i=0;i<4;i++){
          const j=(i+1)%4;
          face([near[i],far[i],far[j],near[j]],metal,.91);
        }
      }
    }
    return scene.render(faces,project,view);
  }
  function robotFloor(g) {
    g.save();g.translate(199,172);g.scale(1,.18);
    const shadow=g.createRadialGradient(0,0,5,0,0,120);
    shadow.addColorStop(0,"rgba(21,8,3,.78)");shadow.addColorStop(1,"rgba(21,8,3,0)");
    g.fillStyle=shadow;g.fillRect(-120,-120,240,240);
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
  const photoScenes={ai:[1440,533,network],electronics:[1254,355,circuit]};
  const solidScenes={modeling:[modeling,modelFloor],robotics:[robot,robotFloor]};
  const painters={graphics:vector,code,spectrum,drafting,layout,text:typography,film:filmstrip,score,pattern};
  let stop=()=>{},paused=false;
  return {
    mount(root) {
      stop();
      const cards=Array.from(root.querySelectorAll("canvas[data-film]"));
      if(!cards.length) return;
      const motion=matchMedia("(prefers-reduced-motion: reduce)");
      const visible=new Set(),sizes=new Map(),layers=new Map();let frame=0,elapsed=0,last=0;
      function showStill(canvas) {
        canvas.parentElement.classList.add("film-still");
        const layer=layers.get(canvas);
        if(layer){layer.renderer.destroy();layer.surface.remove();layers.delete(canvas);}
        visible.delete(canvas);
      }
      function paint(canvas) {
        const size=sizes.get(canvas);if(!size || canvas.parentElement.classList.contains("film-still")) return;
        const {film,offset}=canvas.dataset, time=elapsed+Number(offset);
        const layer=layers.get(canvas);
        if(layer){
          if(!solidScenes[film][0](layer.renderer,time)) showStill(canvas);
          return;
        }
        const [width,height,ratio]=size, g=canvas.getContext("2d");if(!g)return;
        g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,width,height);
        const photo=photoScenes[film];
        if(photo){
          const [photoWidth,photoHeight,draw]=photo;
          const scale=Math.max(width/photoWidth,height/photoHeight);
          g.translate((width-photoWidth*scale)/2,(height-photoHeight*scale)/2);g.scale(scale,scale);
          draw(g,time);
          return;
        }
        const scale=Math.min(width/435,height/183);
        g.translate(width/2-250*scale,height/2-100*scale);g.scale(scale,scale);
        (painters[film]||painters.code)(g,time);
      }
      function tick(now) {
        frame=0;if(now-last>=30){elapsed+=Math.min(now-last,100)/1000;last=now;visible.forEach(paint);}
        if(visible.size) frame=requestAnimationFrame(tick);
      }
      function sync() {
        cancelAnimationFrame(frame);frame=0;last=performance.now();
        if(visible.size&&!document.hidden&&!motion.matches&&!paused) frame=requestAnimationFrame(tick);
        const control=root.querySelector("[data-film-toggle]");
        if(control){control.hidden=motion.matches;control.textContent=paused?"Включить движение":"Пауза анимации";control.setAttribute("aria-pressed",String(paused));}
      }
      const io=new IntersectionObserver(entries=>{for(const e of entries){
        if(e.isIntersecting&&!e.target.parentElement.classList.contains("film-still")) visible.add(e.target);
        else visible.delete(e.target);
      }sync();});
      const ro=new ResizeObserver(entries=>{for(const e of entries){
        const {width,height}=e.contentRect, ratio=Math.min(devicePixelRatio||1,1.5);
        const canvas=e.target, solid=solidScenes[canvas.dataset.film];
        if(!width || !height || canvas.parentElement.classList.contains("film-still")) continue;
        canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
        sizes.set(canvas,[width,height,ratio]);
        if(solid){
          let layer=layers.get(canvas);
          if(!layer){
            const surface=document.createElement("canvas");
            const renderer=courseDepth(surface);
            if(!renderer){showStill(canvas);continue;}
            canvas.after(surface);
            layer={surface,renderer};
            layers.set(canvas,layer);
          }
          layer.surface.width=canvas.width;layer.surface.height=canvas.height;
          const scale=Math.min(width/435,height/183), g=canvas.getContext("2d");
          layer.renderer.resize(width,height,scale);
          g.setTransform(ratio,0,0,ratio,0,0);
          g.translate(width/2-250*scale,height/2-100*scale);g.scale(scale,scale);
          solid[1](g);
        }
        paint(canvas);
      }});
      cards.forEach(c=>{io.observe(c);ro.observe(c);});
      const toggle=root.querySelector("[data-film-toggle]");
      if(toggle)toggle.onclick=()=>{paused=!paused;sync();};
      motion.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);sync();
      stop=()=>{
        cancelAnimationFrame(frame);io.disconnect();ro.disconnect();
        layers.forEach(({renderer})=>renderer.destroy());
        document.removeEventListener("visibilitychange",sync);motion.removeEventListener("change",sync);stop=()=>{};
      };
    }
  };
})();
