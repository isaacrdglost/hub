"use client";

import { useEffect, useRef } from "react";
import css from "./party.module.css";


const SPEED = 0.02; // px por ms
const RESUME_AFTER = 2500;
// Cada avaliação ocupa um único cartão. Ao sair pela esquerda, ele volta pela direita.
export default function Reviews({place,items}:{place:string;items:string[][]}) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll("figure"));
    if (cards.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let offset = 0, stride = 0, width = 0;
    let visible = false, last = performance.now(), resume = 0, frame = 0;
    let pointer: number | null = null;
    let previous = 0;
    const draw = () => {
      const total = stride * cards.length;
      if (!total) return;
      offset = ((offset % total) + total) % total;
      cards.forEach((card, i) => {
        const shift = (i+1)*stride <= offset ? total-offset : -offset;
        card.style.transform = "translateX("+shift+"px)";
      });
    };
    const measure = () => {
      width = cards[0].getBoundingClientRect().width;
      stride = width + parseFloat(getComputedStyle(el).columnGap);
      draw();
    };
    const tick = (now:number) => {
      if (visible && !reduced.matches && pointer===null && now>resume) {
        offset += Math.min(now-last,64)*SPEED;
        draw();
      }
      last=now;
      frame=requestAnimationFrame(tick);
    };
    const move = (delta:number) => {
      resume=performance.now()+RESUME_AFTER;
      offset+=delta;
      draw();
    };
    const down = (e:PointerEvent) => {
      if(!e.isPrimary || e.button!==0) return;
      pointer=e.pointerId;
      previous=e.clientX;
      el.setPointerCapture(pointer);
    };
    const drag = (e:PointerEvent) => {
      if(pointer!==e.pointerId) return;
      move(previous-e.clientX);
      previous=e.clientX;
    };
    const up = (e:PointerEvent) => {
      if(pointer===e.pointerId) pointer=null;
    };
    const wheel = (e:WheelEvent) => {
      if(Math.abs(e.deltaX)>Math.abs(e.deltaY)) {
        e.preventDefault();
        move(e.deltaX);
      }
    };
    const key = (e:KeyboardEvent) => {
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
        e.preventDefault();
        move(e.key==="ArrowRight"?stride:-stride);
      }
    };
    el.dataset.loop="true";
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(cards[0]);
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});
    io.observe(el);
    frame=requestAnimationFrame(tick);
    el.addEventListener("pointerdown",down);
    el.addEventListener("pointermove",drag);
    el.addEventListener("lostpointercapture",up);
    el.addEventListener("wheel",wheel,{passive:false});
    el.addEventListener("keydown",key);
    return ()=>{
      cancelAnimationFrame(frame);
      io.disconnect();
      observer.disconnect();
      el.removeEventListener("pointerdown",down);
      el.removeEventListener("pointermove",drag);
      el.removeEventListener("lostpointercapture",up);
      el.removeEventListener("wheel",wheel);
      el.removeEventListener("keydown",key);
      delete el.dataset.loop;
      cards.forEach(card=>card.style.removeProperty("transform"));
    };
  },[items.length]);

  return <section id="avaliacoes" className={css.reviews}>
    <div className={css.wrap}>
      <a href={"https://search.google.com/local/reviews?placeid="+place}>★ 4,8 no Google · 102 avaliações ↗</a>
      <h2>Nas palavras das famílias</h2>
    </div>
    <div ref={track} className={css.track} aria-label="Depoimentos das famílias" tabIndex={0}>
      {items.map(([name,text])=><figure key={name}>
        <figcaption><b aria-hidden>{name[0]}</b>{name}</figcaption>
        <span aria-label="5 de 5 estrelas">★★★★★</span>
        <blockquote>{text}</blockquote>
      </figure>)}
    </div>
    <div className={css.wrap}>
      <a href={"https://search.google.com/local/writereview?placeid="+place}>Avaliar no Google ↗</a>
    </div>
  </section>
}
