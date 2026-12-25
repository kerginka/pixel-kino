let endStream=()=>{};
function playFullHD(video,manifest,start){
 const control=new AbortController(), opt={signal:control.signal}, err=document.getElementById('error');
 let objectUrl='',stopped=false,loading=false;
 endStream=()=>{stopped=true;control.abort();video.pause();video.removeAttribute('src');video.load();if(objectUrl)URL.revokeObjectURL(objectUrl);endStream=()=>{}};
 const play=()=>video.play().catch(()=>{});
 const on=(type,fn)=>video.addEventListener(type,fn,opt);
 const mime='video/mp4; codecs="avc1.640029, mp4a.40.2"';
 if(video.canPlayType('application/vnd.apple.mpegurl')||!window.MediaSource||!MediaSource.isTypeSupported(mime)){
    on('loadedmetadata',()=>{video.currentTime=start;play()});
    video.src=manifest;play();return
 }
 const media=new MediaSource();
 objectUrl=URL.createObjectURL(media);
 const wait=(target,typ)=>new Promise((resolve,reject)=>{
    target.addEventListener(typ,resolve,{once:true,signal:opt.signal});
    target.addEventListener('error',reject,{once:true,signal:opt.signal});
 });
 async function load(url){
    for(let i=0;i<3;i++){
      try{const r=await fetch(url,opt);if(!r.ok)throw Error(r.status);return await r.arrayBuffer()}
      catch(ex){if(i===2||stopped)throw ex}
    }
 }
 function failure(){if(!stopped)err.textContent='Не удалось загрузить видео. Закройте плеер и попробуйте ещё раз.'}
 media.addEventListener('sourceopen',async()=>{
   try{
    const list=new TextDecoder().decode(await load(manifest));
    const init=list.match(/#EXT-X-MAP:URI="([^"]+)"/)[1];
    let length=0;
    const chunks=Array.from(list.matchAll(/#EXTINF:([\d.]+),[^\n]*\n([^#\s]+)/g),m=>{
      const from=length;length+=Number(m[1]);return {from,to:length,url:m[2]}
    });
    const buf=media.addSourceBuffer(mime);buf.timestampOffset=-0.083;
    async function append(data){const done=wait(buf,'updateend');buf.appendBuffer(data);await done}
    await append(await load(init));
    media.duration=length;
    video.currentTime=Math.max(0,Math.min(start,length-.2));
    const buffered=t=>{for(let i=0;i<buf.buffered.length;i++)if(buf.buffered.start(i)<=t&&t<buf.buffered.end(i))return true;return false};
    async function fill(){
     if(loading||stopped||media.readyState==='closed'||buf.updating)return;
     if(media.readyState==='ended'){if(video.currentTime>=length-2)return;media.duration=length}
     loading=true;
     try{
       for(;;){
         const t=video.currentTime;
         if(stopped||media.readyState!=='open')break;
         const idx=chunks.findIndex(c=>t<c.to);
         if(idx<0)break;
         const segment=chunks.slice(idx,idx+2).find(c=>!buffered(Math.min(c.to-.2,Math.max(c.from+.2,t))));
         if(!segment){if(t>length-2&&media.readyState==="open")media.endOfStream();break;}
         const data=await load(segment.url);
         if(stopped)break;
         if(Math.abs(video.currentTime-t)>16)continue;
         for(const [a,b] of [[0,t-32],[t+65,length+1]])if(b>a&&a<length){
           const done=wait(buf,'updateend');buf.remove(a,b);await done
         }
         await append(data);
         err.textContent='';
       }
     }catch(ex){failure()}finally{loading=false}
    }
    for(const ev of ['timeupdate','seeking','waiting','play'])on(ev,fill);
    await fill()
   }catch(ex){failure()}
 },{once:true});
 video.src=objectUrl;play()
}
