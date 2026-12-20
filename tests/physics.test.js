import test from 'node:test';
import assert from 'node:assert/strict';
import {deform,cutWhite} from '../src/physics.js';
test('sem toque retorna a posição original',()=>assert.deepEqual(deform(120,80,[],'apertar'),[120,80]));
test('esticar acompanha a direção do dedo mais perto do contato',()=>{const p={x:100,y:100,dx:60,dy:-30};const [x,y]=deform(100,100,[p],'esticar');assert.ok(x>100&&y<100);assert.ok(deform(350,350,[p],'esticar')[0]-350<x-100)});
test('apertar aproxima a malha do contato',()=>assert.ok(deform(140,100,[{x:100,y:100}],'apertar')[0]<140));
test('remoção de fundo mantém pixel escuro central',()=>{let d=new Uint8ClampedArray(36).fill(255);d.set([50,60,70,255],16);cutWhite(d,3,3);assert.equal(d[3],0);assert.equal(d[19],255)});
test('preserva branco dentro de um contorno fechado',()=>{let d=new Uint8ClampedArray(100).fill(255);for(let y=1;y<4;y++)for(let x=1;x<4;x++)if(x===1||x===3||y===1||y===3)d.set([0,0,0,255],(y*5+x)*4);cutWhite(d,5,5);assert.equal(d[51],255);assert.equal(d[3],0)});
