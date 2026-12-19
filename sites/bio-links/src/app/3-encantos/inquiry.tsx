import { events } from "./media";
import { useState } from "react";

import css from "./party.module.css";

export const chat = (text: string) => "https://wa.me/5541992536653?text=" + encodeURIComponent(text);
export const types = [...events,"Outro evento"];
const guests = ["Até 30", "31 a 50", "51 a 80", "Mais de 80", "A definir"];
const services = ["Salão", "Decoração", "Buffet"];

function Calendar() {
  const [today] = useState(() => {
    const day = new Date().toLocaleDateString("sv-SE", {timeZone:"America/Sao_Paulo"});
    return new Date(day+"T00:00:00");
  });
  const [month,setMonth] = useState(() => new Date(today.getFullYear(),today.getMonth(),1));
  const [date,setDate] = useState("");

  const move = (offset:number) => new Date(month.getFullYear(),month.getMonth()+offset,1);
  const days = new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  return <div className={css.calendar}>
    <input type="hidden" name="date" value={date}/>
      <div className={css.month}>
        <button type="button" aria-label="Mês anterior" disabled={month<=today} onClick={()=>setMonth(move(-1))}>‹</button>
        <b aria-live="polite">{month.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</b>
        <button type="button" aria-label="Próximo mês" onClick={()=>setMonth(move(1))}>›</button>
      </div>
      <div className={css.days}>
        {["D","S","T","Q","Q","S","S"].map((d,i)=><b key={i}>{d}</b>)}
        {Array.from({length:days},(_,i)=>{
          const day = new Date(month.getFullYear(),month.getMonth(),i+1);
          const formatted = day.toLocaleDateString("pt-BR");
          return <button type="button" key={i} style={!i?{gridColumnStart:month.getDay()+1}:undefined}
            aria-label={formatted} aria-pressed={date===formatted} disabled={day<today}
            onClick={()=>setDate(formatted===date?"":formatted)}>{i+1}</button>
        })}
      </div>
      <div className={css.dateHint} aria-live="polite">
        {date?<><span>{date}</span><button type="button" onClick={()=>setDate("")}>Limpar data</button></>:"Sem data definida? Pode deixar em aberto."}
      </div>
  </div>
}

export function Inquiry({initial,bio}:{initial:string;bio:boolean}) {
  const [event,setEvent]=useState(initial);
  const [size,setSize]=useState("A definir");
  const [items,setItems]=useState<string[]>([]);
  const [details,setDetails]=useState(false);
  return <form data-step={details?"details":"date"} onSubmit={e=>{
    e.preventDefault();
    if(!bio&&!details&&window.matchMedia("(max-width: 820px)").matches){
      setDetails(true);
      return;
    }
    const data=new FormData(e.currentTarget);
    const name=String(data.get("name")).trim();
    const theme=String(data.get("theme")).trim();
    location.href=chat([
      "Oi, 3 Encantos! "+(name?"Sou "+name+". ":"")+"Vim pelo "+(bio?"link da bio":"site")+" e queria consultar a disponibilidade.",
      "Evento: "+event, "Data: "+(data.get("date")||"a definir"), !bio&&"Convidados: "+size,
      items.length && "Tenho interesse em: "+items.join(", "),theme && "Tema: "+theme
    ].filter(Boolean).join("\n"));
  }}>
    <div className={css.basics}>
    <div className={css.fields}>
      <label>Seu nome<input name="name" autoComplete="given-name" maxLength={50} placeholder="Ex. Ana"/></label>
      <label>Tema da festa<input name="theme" maxLength={90} placeholder="Ex. Jardim"/></label>
    </div>
    <Calendar/>
    </div>
    {!bio&&<div className={css.preferences}>
    <fieldset className={css.kind}><legend>Tipo de festa</legend>
      {types.map(t=><button key={t} type="button" aria-pressed={event===t} onClick={()=>setEvent(t)}>{t==="Aniversário infantil"?"Infantil":t==="Aniversário adulto"?"Adulto":t==="Outro evento"?"Outro":t}</button>)}
    </fieldset>
    <fieldset className={css.size}><legend>Convidados</legend>
      {guests.map(t=><button key={t} type="button" aria-pressed={size===t} onClick={()=>setSize(t)}>{t}</button>)}
    </fieldset>
    <fieldset className={css.services}><legend>O que você procura?</legend>
      {services.map(t=><button key={t} type="button" aria-pressed={items.includes(t)} onClick={()=>setItems(items.includes(t)?items.filter(i=>i!==t):[...items,t])}>{items.includes(t)?"✓ ":"+ "}{t}</button>)}
    </fieldset>
    </div>}
    <div className={css.actions}>
      {!bio&&details&&<button className={css.back} type="button" onClick={()=>setDetails(false)}>← Voltar</button>}
      <button type="submit" className={css.cta}>
        {!bio&&!details&&<span className={css.nextStep}>Continuar →</span>}
        <span className={!bio&&!details?css.desktopLabel:undefined}>Ver disponibilidade</span>
      </button>
    </div>
  </form>
}
