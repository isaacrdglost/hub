import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import {source,tours} from "./media";
import css from "./party.module.css";

function Film({index}:{index:number}){
  const video=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  const [position,setPosition]=useState(0);
  const [error,setError]=useState(false);
  useEffect(()=>{if(video.current)video.current.controls=false},[]);
  async function toggle(){
    const el=video.current;
    if(!el)return;
    if(!el.paused){el.pause();return}
    try{await el.play()}catch{setError(true)}
  }
  return <div className={css.film}>
    <video ref={video} controls playsInline preload="metadata"
      poster={source("tour"+index+".jpg")} src={source("tour"+index+".mp4")} aria-label={tours[index]}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
      onTimeUpdate={({currentTarget:v})=>{
        if(Number.isFinite(v.duration)&&v.duration>0)setPosition(v.currentTime/v.duration);
      }}
      onEnded={()=>setPosition(1)}
      onError={()=>setError(true)}/>
    {error?<a className={css.fallback} href={source("tour"+index+".mp4")}>Abrir vídeo ↗</a>:
    <button className={css.play} aria-label={playing?"Pausar vídeo":"Reproduzir vídeo"} onClick={toggle}>
      <span data-playing={playing}><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={playing?"M5 4H10V20H5ZM14 4H19V20H14Z":"M6 3L21 12L6 21Z"}/></svg></span>
    </button>}
    <div className={css.progress}>
      <span style={{transform:"scaleX("+position+")"}}/>
      <input type="range" min="0" step=".1" max="100" value={position*100} aria-label="Posição do vídeo"
        onChange={e=>{const v=video.current;if(v&&Number.isFinite(v.duration))v.currentTime=v.duration*Number(e.target.value)/100}}/>
    </div>
  </div>
}

export default function Player(){
  const [clip,setClip]=useState(0);
  const next=(delta:number)=>(clip+delta+tours.length)%tours.length;
  return <figure className={css.deck}>
    <noscript><style>{'.'+css.play+',.'+css.progress+',.'+css.peek+'{display:none!important}'}</style></noscript>
    <div className={css.stack}>
      {[-1,1].map(dir=><button key={dir} className={css.peek} aria-label={dir===1?"Próximo vídeo":"Vídeo anterior"} onClick={()=>setClip(next(dir))}>
        <Image src={source("tour"+next(dir)+".jpg")} alt={"Prévia de vídeo: "+tours[next(dir)]} fill unoptimized/>
        <span>{dir===1?"→":"←"}</span></button>)}
      <Film key={clip} index={clip}/>
    </div>
    <figcaption className={css.caption} aria-live="polite">{tours[clip]}<span>0{clip+1} / 03</span></figcaption>
  </figure>
}
