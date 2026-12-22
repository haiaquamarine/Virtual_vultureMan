import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {score,rate} from './sound.mjs';
import {fps,frames,width,height} from './timeline.mjs';

const [dir,movie]=process.argv.slice(2);
assert(dir&&movie?.endsWith('.mp4')&&!existsSync(movie),'Use INPUT_DIR and a new OUTPUT.mp4 path');
for(let i=0;i<frames;i++){
  const bytes=readFileSync(join(dir,String(i).padStart(4,'0')+'.jpg'));
  assert.equal(bytes.readUInt16BE(0),0xffd8);
  assert.equal(bytes.readUInt16BE(bytes.length-2),0xffd9);
}
const fonts=process.env.FONTS??'/usr/share/fonts/truetype/dejavu';
const alpha="alpha='min(1,max(0,min((t-0.45)*2,(4.45-t)*1.7)))'";
function title(font,text,size,color,x,y){
  const file=fonts+'/'+font+'.ttf';
  assert(existsSync(file),'Missing '+file);
  return 'drawtext=fontfile='+file+":text='"+text+"':fontsize="+size+':x='+x+':y='+y+
    ':fontcolor='+color+':shadowcolor=black@0.75:shadowx=1:shadowy=2:'+alpha;
}
const filter=[
  'scale='+width+':'+height+':in_range=full:out_range=tv:out_color_matrix=bt709',
  'format=yuv420p','gblur=sigma=0.39','eq=contrast=1.032:saturation=1.06',
  'vignette=angle=PI/5:eval=init:dither=0',
  title('DejaVuSans-Bold','V U L T U R E',39,'0xF0F4F4',62,256),
  title('DejaVuSansMono','M K . I I I',18,'0xFFBF6C',65,306),
  'fade=in:st=0:d=0.54','fade=out:st=29.45:d=0.51'
].join(',');
const result=spawnSync('ffmpeg',['-nostdin','-loglevel','error','-n','-framerate',String(fps),
  '-start_number','0','-i',join(dir,'%04d.jpg'),'-f','s16le','-ar',String(rate),'-ac','2','-i','pipe:0',
  '-map','0:v:0','-map','1:a:0','-t',String(frames/fps),'-vf',filter,
  '-c:v','libx264','-preset','slow','-crf','21','-maxrate','1150k','-bufsize','1450k','-threads','4','-pix_fmt','yuv420p',
  '-g','48','-force_key_frames','6,8.333333,12,15,18,21.5,25,28',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  '-c:a','aac','-b:a','128k','-movflags','+faststart','-metadata','title=Vulture Mk.III',movie],
  {input:score(),stdio:['pipe','inherit','inherit']});
if(result.status!==0)throw result.error??Error('FFmpeg failed');
