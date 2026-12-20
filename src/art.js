export const toys=[
 {id:'capivara',name:'Capivara',emoji:'🦫',color:'#c38b62'},
 {id:'gato',name:'Gatinho',emoji:'🐱',color:'#f6adbd'},
 {id:'panda',name:'Panda',emoji:'🐼',color:'#e9e6f5'},
 {id:'dino',name:'Dinossauro',emoji:'🦕',color:'#9bdab0'},
 {id:'polvo',name:'Polvinho',emoji:'🐙',color:'#c4a4ed'},
 {id:'morango',name:'Morango',emoji:'🍓',color:'#f47e9c'},
 {id:'estrela',name:'Estrela',emoji:'⭐',color:'#f9cf78'},
 {id:'coracao',name:'Coração',emoji:'💗',color:'#f49fb8'},
 {id:'nuvem',name:'Nuvem',emoji:'☁️',color:'#a9d9f7'},
 {id:'donut',name:'Donut',emoji:'🍩',color:'#e3b184'}
];
export const newCanvas=(w=400,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
function shade(c,col){let g=c.createRadialGradient(155,128,12,200,218,165);g.addColorStop(0,'#ffffff');g.addColorStop(.25,col);g.addColorStop(1,'#725268');return g}
function body(c,col,draw){c.beginPath();draw();c.closePath();c.fillStyle=shade(c,col);c.fill();c.lineWidth=2;c.strokeStyle='rgba(70,38,73,.12)';c.stroke();}
export function makeToy(id,color){let cv=newCanvas(),c=cv.getContext('2d'),col=color||toys.find(t=>t.id===id)?.color||'#f6adbd';
 const round=(x,y,w,h,r)=>c.roundRect(x,y,w,h,r);
 const E=(x,y,rx,ry,fill)=>ellipse(c,x,y,rx,ry,fill);
 if(id==='gato'){E(110,120,45,58,col);E(290,120,45,58,col);E(110,119,22,32,'#fbd2db');E(290,119,22,32,'#fbd2db');}
 if(id==='panda'){E(95,115,46,45,'#48415d');E(305,115,46,45,'#48415d');}
 if(id==='capivara'){E(115,111,30,32,'#996749');E(285,111,30,32,'#996749');}
 if(id==='dino'){for(let i=0;i<4;i++)E(94+i*70,106-i%2*13,23,40,'#63b98a');}
 if(id==='polvo'){for(let i=0;i<6;i++)E(78+i*48,287+Math.sin(i)*8,32,48,col);}
 if(id==='morango'){
 body(c,col,()=>{c.moveTo(200,335);c.bezierCurveTo(90,290,38,171,83,114);c.bezierCurveTo(113,72,162,91,200,105);c.bezierCurveTo(238,91,287,72,317,114);c.bezierCurveTo(362,171,310,290,200,335)});
 for(let i=0;i<9;i++){let x=100+(i%3)*95,y=150+Math.floor(i/3)*62;E(x,y,3,7,'#ffe6af');}for(let i=0;i<5;i++)E(140+i*30,103-(i%2)*12,20,32,'#69b67f');
 }else if(id==='estrela'){body(c,col,()=>{for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,r=i%2?79:145;let x=200+Math.cos(a)*r,y=203+Math.sin(a)*r;i?c.lineTo(x,y):c.moveTo(x,y)}})}
 else if(id==='coracao'){body(c,col,()=>{c.moveTo(200,334);c.bezierCurveTo(12,223,50,83,144,90);c.bezierCurveTo(180,91,194,120,200,135);c.bezierCurveTo(206,120,220,91,256,90);c.bezierCurveTo(350,83,388,223,200,334)})}
 else if(id==='nuvem'){body(c,col,()=>{c.moveTo(87,298);c.bezierCurveTo(5,290,19,192,90,184);c.bezierCurveTo(65,100,172,78,204,137);c.bezierCurveTo(264,70,343,132,315,187);c.bezierCurveTo(402,205,370,298,310,298);c.lineTo(87,298)})}
 else if(id==='donut'){body(c,col,()=>{c.arc(200,200,143,0,Math.PI*2)});E(200,192,125,115,'#f5a1be');for(let i=0;i<22;i++){let a=i*2.399,r=83+(i%4)*9;c.save();c.translate(200+Math.cos(a)*r,192+Math.sin(a)*r);c.rotate(a);c.fillStyle=['#fef0a0','#b8e3ed','#fff','#c0a2e9'][i%4];c.fillRect(-7,-2,14,4);c.restore()}c.globalCompositeOperation='destination-out';E(200,177,35,34,'#000');c.globalCompositeOperation='source-over';}
 else {body(c,col,()=>round(65,104,270,226,100));}
 if(id==='panda'){E(149,203,33,42,'#51465c');E(251,203,33,42,'#51465c');}
 if(id==='gato'){for(let i=0;i<3;i++){c.strokeStyle='#8c5c73';c.lineWidth=2;c.beginPath();c.moveTo(93,225+i*8);c.lineTo(118,228+i*7);c.moveTo(307,225+i*8);c.lineTo(282,228+i*7);c.stroke()}}
 const y=id==='donut'?252:211;E(151,y,11,15,'#382b48');E(249,y,11,15,'#382b48');E(148,y-5,4,5,'#fff');E(246,y-5,4,5,'#fff');E(119,y+24,18,8,'rgba(245,104,143,.50)');E(281,y+24,18,8,'rgba(245,104,143,.50)');c.strokeStyle='#382b48';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(189,y+20);c.quadraticCurveTo(200,y+34,211,y+20);c.stroke();
 return cv;
}
