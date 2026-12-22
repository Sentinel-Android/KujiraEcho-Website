import test from 'node:test';
import assert from 'node:assert/strict';
import {collect} from './preview-file.mjs';
test('The sender flow uses real app views for all receiver choices and never asks the browser for capture',async()=>{
 const {documents,assets}=await collect();
 const page=documents['index.html'];
 for(const tone of ['dark','light'])for(const receiver of ['pc','phone','both'])for(const state of ['on','off']){
   const path = './assets/android-'+tone+'-cast-'+receiver+'-'+state+'.webp';
   assert.ok(assets[path] && page.includes(path));
 }
 for(const item of ['Preview cast prompt','Start now','Cancel','Stop sharing audio'])assert.ok(page.includes(item));
 assert.doesNotMatch(page,/getDisplayMedia|getUserMedia|requestDevice\(/);
});
