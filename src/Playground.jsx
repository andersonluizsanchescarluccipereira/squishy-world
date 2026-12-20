import React,{useEffect,useRef} from 'react';
import {deform} from './physics.js';
const N=10,S=400/N;
const rest=Array.from({length:(N+1)**2},(_,i)=>[i%(N+1)*S,Math.floor(i/(N+1))*S]);
const triangles=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=y*(N+1)+x,b=a+1,c=a+N+1,d=c+1;triangles.push([a,b,c],[b,d,c])}
function triangle(ctx,img,ids,pts){
 const [a,b,c]=ids.map(i=>rest[i]),[p,q,r]=ids.map(i=>pts[i]);
 const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1],det=ux*vy-uy*vx;
 const A=((q[0]-p[0])*vy-(r[0]-p[0])*uy)/det,B=((q[1]-p[1])*vy-(r[1]-p[1])*uy)/det,C=((r[0]-p[0])*ux-(q[0]-p[0])*vx)/det,D=((r[1]-p[1])*ux-(q[1]-p[1])*vx)/det;
 ctx.save();ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineTo(...r);ctx.closePath();ctx.clip();ctx.transform(A,B,C,D,p[0]-A*a[0]-C*a[1],p[1]-B*a[0]-D*a[1]);ctx.drawImage(img,0,0);ctx.restore();
}
export default function Playground({image,mode,action,onTouch,volume,hue}){
 const ref=useRef(null),contacts=useRef(new Map()),m=useRef(mode),anim=useRef(action),sound=useRef(onTouch),imageRef=useRef(image),hueRef=useRef(hue);
 m.current=mode;anim.current=action;sound.current=onTouch;imageRef.current=image;hueRef.current=hue;
 useEffect(()=>{const canvas=ref.current,ctx=canvas.getContext('2d');let frame,pts=rest.map(p=>[...p]),vel=rest.map(()=>[0,0]);let started=performance.now(),lastAction=anim.current,last=started;
 const draw=(now)=>{let dt=Math.min(2,(now-last)/16.67);last=now;if(lastAction!==anim.current){lastAction=anim.current;started=now}let t=(now-started)/1000,a=lastAction.name,w=Math.max(0,1-t/1.4),sx=1,sy=1,dy=0,rotate=0;
 switch(a){case 'pular':dy=-Math.abs(Math.sin(t*6))*85*w;sy=1+.12*Math.sin(t*12)*w;break;case 'quicar':dy=-Math.abs(Math.sin(t*11))*72*w;sx=1+.14*Math.cos(t*22)*w;sy=1-.16*Math.cos(t*22)*w;break;case 'aumentar':sx=sy=1+.28*Math.sin(Math.min(1,t*1.6)*Math.PI/2)*w;break;case 'diminuir':sx=sy=1-.48*Math.sin(Math.min(1,t*1.6)*Math.PI/2)*w;break;case 'girar':rotate=Math.min(1,t/.85)*Math.PI*2;break;case 'balancar':rotate=Math.sin(t*14)*.25*w;break;case 'tremer':rotate=Math.sin(t*45)*.075*w;break;case 'derreter':sx=1+.44*w*Math.sin(t*4);sy=1-.48*w*Math.sin(t*4);dy=38*w*Math.sin(t*4);break;case 'apertar':sx=1+.26*Math.sin(t*8)*w;sy=1-.4*Math.sin(t*8)*w;break;case 'esticar':sx=1+.36*Math.sin(t*8)*w;sy=1-.22*Math.sin(t*8)*w;break;}
 const list=[...contacts.current.values()];let moving=false;
 for(let i=0;i<rest.length;i++){let [x,y]=rest[i],target=deform(x,y,list,m.current),p=pts[i],v=vel[i];for(let j=0;j<2;j++){v[j]=(v[j]+(target[j]-p[j])*.17*dt)*Math.pow(.73,dt);p[j]+=v[j]*dt;if(Math.abs(p[j]-rest[i][j])>.12)moving=true}}
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,400,400);const img=imageRef.current;if(img){ctx.save();ctx.translate(200,200+dy);ctx.rotate(rotate);ctx.scale(sx,sy);ctx.translate(-200,-200);ctx.filter=hueRef.current?'hue-rotate('+hueRef.current+'deg)':'none';if(moving||list.length)for(const tri of triangles)triangle(ctx,img,tri,pts);else ctx.drawImage(img,0,0);ctx.restore();}
 frame=requestAnimationFrame(draw)};frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)},[]);
 const point=e=>{let r=ref.current.getBoundingClientRect();return {x:(e.clientX-r.left)*400/r.width,y:(e.clientY-r.top)*400/r.height}};
 const down=e=>{e.preventDefault();let p=point(e);ref.current.setPointerCapture(e.pointerId);contacts.current.set(e.pointerId,{...p,sx:p.x,sy:p.y,dx:0,dy:0});sound.current(m.current)};
 const move=e=>{const p=contacts.current.get(e.pointerId);if(!p)return;const q=point(e);p.dx=q.x-p.sx;p.dy=q.y-p.sy;if(m.current!=='esticar'){p.x=q.x;p.y=q.y}};
 const up=e=>contacts.current.delete(e.pointerId);
 return <canvas ref={ref} width="400" height="400" className="toy-canvas" aria-label="Squishy interativo. Toque e arraste para brincar." onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}/>;
}
