import Image from "next/image";
import {useRef, useState, useEffect} from "react";
import css from "./party.module.css";

import {album,source} from "./media";

export default function Gallery({bio}:{bio:boolean}) {
  const modal=useRef<HTMLDialogElement>(null);
  const [current,setCurrent]=useState(-1);
  const open=current>=0;
  useEffect(()=>{if(open)modal.current?.showModal()},[open]);
  const step=(delta:number)=>setCurrent(i=>(i+delta+album.length)%album.length);
  const [id,title]=album[Math.max(0,current)];
  return <section className={bio?css.strip:css.album} id="fotos">

    <div className={css.grid}>
      {album.slice(0,bio?3:8).map(([key,label],i)=>
        <a key={key} href={source(key)} aria-haspopup="dialog" onClick={e=>{
          if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!window.HTMLDialogElement)return;
          e.preventDefault();
          setCurrent(i);
        }} aria-label={"Ampliar foto · "+label}>
          <Image src={source(key)} unoptimized fill alt={label}/>
        </a>)}
    </div>
    {open&&<dialog onClose={()=>setCurrent(-1)} className={css.viewer} ref={modal} aria-label="Fotos das festas" onKeyDown={e=>{
      if(e.key==="ArrowLeft") step(-1);
      if(e.key==="ArrowRight") step(1);
    }}>
      <button className={css.close} aria-label="Fechar galeria" onClick={()=>modal.current?.close()}>×</button>
      <Image unoptimized width={900} height={900} src={source(id)} alt={title}/>
      <div><button aria-label="Foto anterior" onClick={()=>step(-1)}>←</button>
        <span aria-live="polite">{current+1} / {album.length} · {title}</span>
        <button aria-label="Próxima foto" onClick={()=>step(1)}>→</button></div>
    </dialog>}
  </section>
}
