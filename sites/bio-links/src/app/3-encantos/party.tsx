"use client";

import Image from "next/image";
import Link from "next/link";
import Gallery from "./gallery";
import { useRef, useState, useEffect, type MouseEvent } from "react";
import css from "./party.module.css";

const site = "/amostra/3-encantos";
const photos = "https://www.instagram.com/3encantosfestas/";
const maps = "https://www.google.com/maps/search/?api=1&query=3+Encantos+Festas+e+Eventos&query_place_id=ChIJlzocwF773JQRTEabHEQwDvY";
import { Icon, InstagramIcon, FacebookIcon, WhatsAppIcon } from "@/components/icons";
import { Inquiry, chat, types } from "./inquiry";

const place = "ChIJlzocwF773JQRTEabHEQwDvY";
const route = "https://www.google.com/maps/dir/?api=1&destination=3+Encantos+Curitiba&destination_place_id="+place;
import Player from "./player";
import Reviews from "./reviews";
const visit = chat("Olá, 3 Encantos! Vim do site e queria saber quais horários vocês têm para uma visita ao salão.");

const reviews=[
  ["Letícia Souza","A decoração e o salão estavam impecáveis, tudo perfeito! Com certeza, recomendo de olhos fechados."],
  ["Michelle Costa","Cada detalhe foi preparado com muito carinho, cuidado e dedicação."],
  ["Willyane Camyla","Eles superaram as minhas expectativas. Recriaram um tema que faz parte da vivência do meu filho e que nunca tinha feito antes. Eu amei!!"],
  ["Lucienne Xerfan","A Gabi sempre muito atenciosa e a equipe no dia foi muito cuidadosa com tudo!"],
  ["Sofia Martins","Fiz a festa de 1 ano da minha filha no local, tudo perfeito e valores acessíveis, local com bastante espaço e decoração impecável, atendimento perfeito e os brinquedos todos novos!"],
  ["Mayara Gonçalves","Tanto a decoração quanto o atendimento e os serviços prestados foram impecáveis"],
];

function Space(){

  return <section id="salao" className={css.space}>
    <div className={css.wrap}>
      <div>
        <small>O espaço</small>
        <h2>Conheça o salão</h2>
        <p>Veja onde as crianças brincam, onde a família se reúne e como o salão fica pronto para o parabéns.</p>
        <ul>
          <li><Icon name="cake" size={24}/><b>Salão e buffet</b>Combine a disposição das mesas, o cardápio e a decoração com a equipe.</li>
          <li><Icon name="star" size={24}/><b>Área de brincadeiras</b>Brinquedão com escorregador, piscina de bolinhas e pebolim.</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4M4 16l4 4"/></svg><b>Mesa de pintura</b>Desenhos e lápis de cor para os pequenos soltarem a imaginação.</li>
        </ul>
      </div>
      <Player/>
    </div>
  </section>
}
function Address({bio=false}:{bio?:boolean}) {
  const [status,setStatus]=useState("");
  async function share(){
    try {
      if(navigator.share) await navigator.share({title:"3 Encantos Festas e Eventos",url:maps});
      else {await navigator.clipboard.writeText(maps);setStatus("Link copiado!")}
    } catch(error) {
      if((error as Error).name!=="AbortError") setStatus("Copie o endereço abaixo");
    }
  }
  return <div className={css.address}>
    <iframe title="Mapa da 3 Encantos em Curitiba" loading="lazy" src="https://www.google.com/maps?q=-25.5393193,-49.2427093&z=16&hl=pt-BR&output=embed"/>
    <div className={css.street}><Image src="/3-encantos/fachada.jpg" alt="Fachada do salão" width={62} height={70}/><p>Rua 8 de Maio – Dia da Vitória, 298<br/>Alto Boqueirão, Curitiba</p></div>
    {!bio&&<div className={css.row}><a href={route}>Como chegar ↗</a><a href={maps} onClick={e=>{e.preventDefault();void share()}}>Compartilhar</a></div>}
    <span role="status">{status}</span>
    {status.startsWith("Copie")&&<input readOnly value={maps} aria-label="Link do mapa" onFocus={e=>e.target.select()}/>}
  </div>
}

export default function Party({bio=false}:{bio?:boolean}) {
  const question=chat("Olá, 3 Encantos! Vim "+(bio?"do link da bio":"do site")+" e tenho uma dúvida sobre uma festa.");
  const dialog=useRef<HTMLDialogElement>(null);
  const [initial,setInitial]=useState("");
  useEffect(()=>{
    if(initial)dialog.current?.showModal();
  },[initial]);
  function ask(e:MouseEvent<HTMLAnchorElement>,type=types[0]){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!window.HTMLDialogElement)return;
    e.preventDefault();
    setInitial(type);
  }
  const quote=<a className={css.cta} aria-haspopup="dialog" href={chat("Olá, vim pelo site e gostaria de consultar uma data para uma festa.")} onClick={e=>ask(e)}><Icon name="calendar"/>Consultar data</a>;
  const brand=<Image className={css.logo} src="/3-encantos/logo.jpg" width={180} height={180} alt="3 Encantos Festas e Eventos"/>;
  const profile=<Image className={css.cover} src="/3-encantos/festa.png" width={620} height={620} loading="eager" sizes="(max-width:740px) 88vw,540px" alt="Capivarinha de chapéu de festa ao lado do bolo"/>;
  return <main className={css.party} lang="pt-BR">
    {bio?<section className={css.bio}>
      {brand}
      <h1>3 Encantos Festas e Eventos</h1>
      <a className={css.handle} href={photos}>@3encantosfestas</a>
      <p>Buffet infantil · Alto Boqueirão, Curitiba</p>
      <Link className={css.proof} href={site+"#avaliacoes"}>★ 4,8 no Google · 102 avaliações</Link>
      <Link className={css.siteLink} href={site}>{profile}<span>Conheça a 3 Encantos<small>Salão, vídeos e festas realizadas</small></span>→</Link>
      <h2>Qual é a sua festa?</h2>
      {([
        ["cake","Aniversário infantil","Consultar data, tema e buffet",types[0]],
        ["baby","Chá de bebê","Planejar a chegada do bebê",types[1]],
        ["star","Outras comemorações","15 anos, aniversários e noivados",types[5]]
      ] as const).map(([icon,title,hint,type])=><a className={css.bioAction} data-icon={icon} key={title} aria-haspopup="dialog"
        href={chat("Olá, vim pelo link da bio e gostaria de consultar uma data. Evento: "+type)}
        onClick={e=>ask(e,type)}>
        <Icon name={icon} size={26}/><span>{title}<small>{hint}</small></span>→
      </a>)}
      <Gallery bio/>
      <blockquote>“Cada detalhe foi preparado com muito carinho, cuidado e dedicação.”<cite>Michelle Costa · Google</cite></blockquote>
      <Address bio/>
      <div className={css.social}>
        <a href="https://www.facebook.com/3encantosfestas/" aria-label="Facebook"><FacebookIcon/></a>
        <a href={photos} aria-label="Instagram"><InstagramIcon/></a>
        <a href={question} aria-label="WhatsApp"><WhatsAppIcon/></a>
      </div>
    </section>:<>
      <header className={css.wrap}>{brand}
        <nav><a href="#salao">O espaço</a><a href="#festas">Eventos</a><a href="#fotos">Galeria</a><a href="#avaliacoes">Avaliações</a><a href="#visita">Localização</a></nav>
        <a className={css.contact} href={visit}>Agendar visita ↗</a>
      </header>
      <section className={css.hero}>
        <div className={css.wrap}>
          <div><small>Alto Boqueirão · Curitiba</small>
            <h1>Hoje é dia de <em>parabéns!</em></h1>
            <p>A gente prepara o salão, a decoração e o buffet. Você fica pertinho de quem vai soprar as velinhas.</p>
            <div className={css.row}>{quote}<a href="#salao">Ver espaço ↓</a></div>
            <a className={css.score} href="#avaliacoes">★ 4,8 no Google · 102 avaliações</a>
          </div>{profile}
        </div>
      </section>
      <Space/>
      <section id="festas" className={css.birthday}>
        <small>Aniversários infantis</small>
        <h2>Qual é o tema favorito da vez?</h2>
        <p>Uma feira de frutinhas, um reino de gelo ou um palco de música pop. A festa começa com o que seu pequeno adora e ganha forma nos balões, na mesa do bolo e nos detalhes da decoração.</p>
        <Gallery bio={false}/>
      </section>
      <aside className={css.occasions}>
        <Icon name="rings" size={32}/>
        <div><h2>Tem mais motivos para comemorar?</h2><p>O salão também recebe chás de bebê, festas de 15 anos, aniversários adultos e jantares de noivado.</p></div>
      </aside>
      <Reviews items={reviews} place={place}/>
      <section className={css.booking}>
        <div>
          <small>Planeje sua festa</small>
          <h2>Quando vai ser o <em>parabéns?</em></h2>
          <p>Já tem um dia em mente? Consulte a data ou fale com a equipe para escolher o melhor dia.</p>
          <div className={css.row}>{quote}<a className={css.question} href={question}><WhatsAppIcon/>Tirar uma dúvida</a></div>
        </div>
        <div className={css.cake} aria-hidden="true"/>
      </section>
      <section className={css.location} id="visita">
        <div className={css.wrap}>
          <div><small>Localização</small><h2>Venha conhecer a 3 Encantos</h2>
            <p>As visitas são com hora marcada. Procure a placa da 3 Encantos na fachada amarela.</p>
            <a href={visit}>Agendar uma visita ↗</a>
          </div><Address/>
        </div>
      </section>
      <footer className={css.wrap}>{brand}<div className={css.links}><a href={photos}>Instagram</a><a href="https://www.facebook.com/3encantosfestas/">Facebook</a><Link href="/3-encantos">Todos os links</Link></div></footer>
    </>}
    {initial&&<dialog data-bio={bio} className={css.inquiry} ref={dialog} aria-labelledby="title" onClose={e=>{if(e.target===e.currentTarget)setInitial("")}}>
      <button className={css.close} aria-label="Fechar" onClick={()=>dialog.current?.close()}>×</button>
      <h2 id="title">{bio?(initial==="Outro evento"?"Outra comemoração":initial):"Planeje sua festa"}</h2>

      <Inquiry initial={initial} bio={bio}/>
    </dialog>}
  </main>
}
