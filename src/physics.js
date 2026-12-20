export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function deform(x,y,contacts,mode,amount=1){
  let dx=0,dy=0;
  for(const p of contacts){
    const r=Math.hypot(x-p.x,y-p.y), w=Math.exp(-r*r/(2*76*76))*amount;
    if(mode==='esticar'){dx+=clamp(p.dx,-110,110)*w;dy+=clamp(p.dy,-110,110)*w;}
    else {dx+=(p.x-x)*w*.38;dy+=(p.y-y)*w*.52+12*w;}
  }
  return [x+clamp(dx,-110,110),y+clamp(dy,-110,110)];
}
export function cutWhite(data,width,height,threshold=225){
  const seen=new Uint8Array(width*height), queue=new Int32Array(width*height);let read=0,write=0;
  const add=(x,y)=>{if(x<0||y<0||x>=width||y>=height)return;const i=y*width+x;if(seen[i])return;seen[i]=1;const j=i*4; if(data[j+3]===0||Math.min(data[j],data[j+1],data[j+2])>=threshold&&Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2])<32){queue[write++]=i;data[j+3]=0;}};
  for(let x=0;x<width;x++){add(x,0);add(x,height-1)}for(let y=0;y<height;y++){add(0,y);add(width-1,y)}
  while(read<write){let i=queue[read++],x=i%width,y=(i/width)|0;add(x-1,y);add(x+1,y);add(x,y-1);add(x,y+1)}return data;
}
