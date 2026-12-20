import {newCanvas} from './art.js';
import {cutWhite} from './physics.js';
export async function readImage(file){
 if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>12*1024*1024)throw Error('Escolha uma imagem PNG, JPG ou WebP de até 12 MB.');
 const url=URL.createObjectURL(file);
 try{let img=new Image();img.src=url;await img.decode();const scale=Math.min(1,900/Math.max(img.width,img.height));let c=newCanvas(Math.max(1,Math.round(img.width*scale)),Math.max(1,Math.round(img.height*scale)));c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c;}finally{URL.revokeObjectURL(url)}
}
export function prepareImage(original,remove=true){const cv=newCanvas(original.width,original.height),c=cv.getContext('2d');c.drawImage(original,0,0);const image=c.getImageData(0,0,cv.width,cv.height);if(remove)cutWhite(image.data,cv.width,cv.height);c.putImageData(image,0,0);let minX=cv.width,minY=cv.height,maxX=-1,maxY=-1;
 for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(image.data[(y*cv.width+x)*4+3]>40){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)}
 let out=newCanvas(),d=out.getContext('2d');if(maxX<0)return out;let w=maxX-minX+1,h=maxY-minY+1,s=Math.min(300/w,300/h);d.drawImage(cv,minX,minY,w,h,200-w*s/2,200-h*s/2,w*s,h*s);d.globalCompositeOperation='source-atop';let g=d.createLinearGradient(0,55,0,345);g.addColorStop(0,'rgba(255,255,255,.24)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(54,27,77,.22)');d.fillStyle=g;d.fillRect(0,0,400,400);return out;
}
