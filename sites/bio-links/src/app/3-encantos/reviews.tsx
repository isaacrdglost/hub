"use client";

import { useEffect, useRef } from "react";
import css from "./party.module.css";


const SPEED = 0.02; // px por ms
const RESUME_AFTER = 2500;
const MIN_CARDS = 8;

/**
 * Faixa de depoimentos que corre sozinha e em loop. A pessoa pode arrastar
 * para os lados (dedo ou mouse); depois de soltar, a faixa volta a correr.
 */
export default function Reviews({place,items}:{place:string;items:string[][]}) {
  const track = useRef<HTMLDivElement>(null);
  const repeat = Math.max(1, Math.ceil(MIN_CARDS / Math.max(items.length, 1)));
  const base = Array.from({ length: repeat }, () => items).flat();
  // Duas cópias idênticas: ao passar da metade, volta ao início sem salto visível.
  const loop = [...base, ...base];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pausedUntil = 0;
    let dragging = false;
    let visible = true;
    let last = performance.now();
    let pos = el.scrollLeft;
    let frame = 0;

    // Distância entre o primeiro card e o mesmo card na segunda cópia.
    const period = (): number => {
      const cards = el.children;
      const a = cards[0] as HTMLElement | undefined;
      const b = cards[base.length] as HTMLElement | undefined;
      return a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    const wrap = (): void => {
      const p = period();
      if (p <= 0) return;
      if (pos >= p) pos -= p;
      if (pos < 0) pos += p;
    };

    const tick = (now: number): void => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (visible && !dragging && !reduced.matches && now > pausedUntil) {
        pos += dt * SPEED;
        wrap();
        el.scrollLeft = pos;
      } else if (!dragging) {
        pos = el.scrollLeft;
        wrap();
        if (pos !== el.scrollLeft) el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const hold = (): void => {
      pausedUntil = performance.now() + RESUME_AFTER;
    };

    // Arrastar com o mouse; no toque o navegador já rola nativamente.
    let startX = 0;
    let startScroll = 0;
    const onDown = (e: PointerEvent): void => {
      hold();
      if (e.pointerType !== "mouse") return;
      dragging = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent): void => {
      if (!dragging) return;
      pos = startScroll - (e.clientX - startX);
      wrap();
      el.scrollLeft = pos;
    };
    const onUp = (): void => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
      hold();
    };
    const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaX)>Math.abs(e.deltaY)) hold(); };
    el.addEventListener("wheel", onWheel, {passive:true});
    el.addEventListener("touchend", hold, {passive:true});
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(el);

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchend", hold);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [base.length]);

  return <section id="avaliacoes" className={css.reviews}>
    <div className={css.wrap}>
      <a href={"https://search.google.com/local/reviews?placeid="+place}>★ 4,8 no Google · 102 avaliações ↗</a>
      <h2>Nas palavras das famílias</h2>
    </div>
    <div ref={track} className={css.track} aria-label="Depoimentos das famílias" tabIndex={0}>
      {loop.map(([name,text],i)=><figure key={i} aria-hidden={i>=items.length}>
        <figcaption><b>{name[0]}</b>{name}</figcaption>
        <span aria-label="5 de 5 estrelas">★★★★★</span>
        <blockquote>{text}</blockquote>
      </figure>)}
    </div>
    <div className={css.wrap}>
      <a href={"https://search.google.com/local/writereview?placeid="+place}>Avaliar no Google ↗</a>
    </div>
  </section>
}
