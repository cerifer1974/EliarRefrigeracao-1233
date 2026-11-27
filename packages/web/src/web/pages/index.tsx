import { useEffect, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight, Crosshair, Handshake, Headphones, MapPin, Menu, Phone, ShieldCheck, Star, X, Zap } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { business, directions, embedMap, reviews, serviceSlots, type Service } from '../content';

const nav = [ ['Sobre', '#sobre'], ['Soluções', '#solucoes'], ['Avaliações', '#avaliacoes'], ['Contato', '#contato'] ];
const pillars = [
  { icon: Headphones, title: 'Atendimento de qualidade', copy: 'O atendimento é um dos aspectos mais lembrados pelos clientes.' },
  { icon: Handshake, title: 'Honestidade e transparência', copy: 'A honestidade aparece nos relatos como parte da confiança no serviço.' },
  { icon: ShieldCheck, title: 'Profissionalismo', copy: 'Os clientes destacam a qualidade e a postura profissional no atendimento.' },
  { icon: Zap, title: 'Agilidade no atendimento', copy: 'A agilidade é um dos pontos elogiados nas avaliações.' },
];

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Eliar Refrigeração — início"><img className="brand-icon" src="/eliar.svg" width={47} height={47} alt="" /><span className="brand-type">Eli<span>ar</span><small>REFRIGERAÇÃO</small></span></a>;
}

function GoogleMark({ size = 21 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48"><path fill="#4285F4" d="M46.98 24.55c0-1.57-.14-3.09-.4-4.55H24v8.62h12.93a11.04 11.04 0 0 1-4.79 7.23v6h7.75c4.54-4.18 7.09-10.34 7.09-17.3Z"/><path fill="#34A853" d="M24 48c6.48 0 11.92-2.15 15.89-6.15l-7.75-6A14.32 14.32 0 0 1 10.8 28.9H2.8v6.17A24 24 0 0 0 24 48Z"/><path fill="#FBBC05" d="M10.8 28.9A14.41 14.41 0 0 1 10 24c0-1.71.29-3.36.8-4.9v-6.17H2.8A24 24 0 0 0 0 24c0 3.87.93 7.63 2.8 11.07l8-6.17Z"/><path fill="#EA4335" d="M24 9.5c3.51 0 6.65 1.21 9.13 3.59l6.86-6.86A23.06 23.06 0 0 0 24 0 24 24 0 0 0 2.8 12.93l8 6.17A14.32 14.32 0 0 1 24 9.5Z"/></svg>;
}

function Stars({ size = 14 }: { size?: number }) {
  return <span className="stars" aria-label="5 de 5 estrelas">{[0,1,2,3,4].map((n) => <Star key={n} size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</span>;
}

function Tag({ children }: { children: ReactNode }) {
  return <div className="tag"><span aria-hidden="true" />{children}</div>;
}

function External({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  return <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Call({ children, variant = 'primary' }: { children: ReactNode; variant?: 'primary' | 'nav' | 'dark' }) {
  return <a className={`button button--${variant}`} href={business.phoneUrl}><Phone size={17} aria-hidden="true" />{children}<ArrowUpRight className="btn-arrow" size={19} aria-hidden="true" /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('nav-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [open]);
  return <header className="site-head"><div className="wrap head-inner"><Brand />
    <nav aria-label="Navegação principal" className="desktop-nav">{nav.map(([text, href]) => <a key={href} href={href}>{text}</a>)}</nav>
    <div className="head-action"><Call variant="nav">Fale com a Eliar</Call></div>
    <button className="nav-toggle" id="nav-toggle" onClick={() => setOpen(!open)} type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</button>
  </div><nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel" hidden={!open}>{nav.map(([text, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{text}<ChevronRight size={16} /></a>)}<Call variant="nav">Fale com a Eliar</Call></nav></header>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <figure className="hero-visual">
      <img src="/images/hero.webp" srcSet="/images/hero-small.webp 640w, /images/hero.webp 1024w" sizes="(max-width: 760px) 100vw, 58vw" alt="Caminhão-baú refrigerado com a unidade de refrigeração acima da cabine" fetchPriority="high" />
      <div className="photo-grade" />
      <span className="frame-top" aria-hidden="true" /><span className="frame-bottom" aria-hidden="true" />
      <figcaption><span><Crosshair size={17} /> EM FOCO <i /> TRANSPORTE</span><span>IMAGEM ILUSTRATIVA</span></figcaption>
    </figure>
    <div className="wrap hero-inner"><div className="hero-copy">
      <div className="hero-kicker"><span /> REFRIGERAÇÃO VEICULAR <i /> CAMPINAS — SP</div>
      <h1 id="hero-title">Refrigeração para <em>o transporte.</em></h1>
      <p>A Eliar atua com refrigeração para transporte em Campinas. Nas avaliações do Google, os clientes destacam o atendimento, a honestidade e a agilidade.</p>
      <div className="hero-buttons flex flex-wrap items-center"><Call>Fale com a Eliar</Call><a className="button button--ghost" href="#sobre">Conheça a empresa<ArrowDown size={16} /></a></div>
      <a className="hero-proof" href="#avaliacoes"><Stars /><span><strong>{business.rating} no Google</strong><i />{business.count} avaliações</span></a>
    </div></div>
  </section>;
}

function TrustBar() {
  return <div className="trust-bar"><div className="wrap trust-inner">
    <div className="trust-google"><span className="google-icon"><GoogleMark size={24} /></span><div><strong>Avaliações do Google</strong><small>O que dizem sobre a Eliar</small></div></div>
    <div className="trust-score"><strong>{business.rating}</strong><div><Stars size={16} /><small>Com base em {business.count} avaliações</small></div></div>
    <External href={business.google} className="text-link">Ver no Google<ArrowUpRight size={17} /></External>
  </div></div>;
}

function Reviews() {
  return <section id="avaliacoes" className="reviews section"><div className="wrap"><div className="section-intro reveal"><div><Tag>01 / REPUTAÇÃO</Tag><h2>A confiança dos clientes é o nosso melhor reconhecimento.</h2></div><External href={business.google} className="button button--outline">Ver avaliações no Google<ArrowUpRight size={18} /></External></div>
    <div className="review-grid grid md:grid-cols-3">{reviews.map((review, n) => <article className="review-card reveal" key={review} style={{ transitionDelay: `${n * 65}ms` }}><div className="review-top"><Stars size={16} /><span aria-hidden="true">“</span></div><blockquote>“{review}”</blockquote><div className="review-source"><GoogleMark size={16} /> Avaliação do Google</div></article>)}</div>
  </div></section>;
}

function About() {
  return <section className="about section" id="sobre"><div className="wrap about-grid">
    <figure className="about-image reveal"><img src="/images/empresa.webp" alt="Detalhe da unidade de refrigeração montada na frente de um baú frigorífico" loading="lazy" /><figcaption><Crosshair size={18} /> UNIDADE DE REFRIGERAÇÃO <span>Imagem ilustrativa</span></figcaption></figure>
    <div className="about-copy reveal"><Tag>02 / SOBRE A ELIAR</Tag><h2>Uma empresa que coloca a confiança no centro do serviço.</h2><p>Em Campinas, São Paulo, a Eliar atua com refrigeração veicular para o transporte de cargas.</p><p>Nos relatos de quem já contratou a empresa, atendimento, honestidade e qualidade profissional aparecem lado a lado. É dessa experiência que vem a confiança dos clientes.</p><a href="#contato" className="text-link"><MapPin size={19} /> Veja onde estamos <ArrowRight size={17} /></a></div>
  </div></section>;
}

function Solutions() {
  const confirmed = serviceSlots.filter((s): s is Service => s !== null);
  return <section id="solucoes" className="solutions section"><div className="wrap"><div className="solutions-feature reveal"><div className="solutions-copy"><Tag>03 / SOLUÇÕES</Tag><h2>Refrigeração para o seu veículo de carga.</h2><p>Informe o tipo de veículo e o que você precisa para transportar sua carga. A Eliar pode explicar quais opções de atendimento se aplicam ao seu caso.</p><a className="text-link" href={business.phoneUrl}>Converse com a Eliar<ArrowUpRight size={18} /></a></div><div className="solutions-image"><img src="/images/solucoes.webp" alt="Interior de um baú frigorífico com unidade de refrigeração acima da parede frontal" loading="lazy" /><span className="image-label">IMAGEM ILUSTRATIVA</span></div></div>
  {confirmed.length > 0 && <div className="confirmed-grid">{confirmed.map((service) => <article className="review-card" key={service.title}><img src={service.image} alt={service.alt} loading="lazy" /><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>}</div></section>;
}

function Pillars() {
  return <section className="pillars section"><div className="wrap"><div className="section-intro reveal"><div><Tag>04 / O QUE OS CLIENTES VALORIZAM</Tag><h2>Mais do que um serviço, uma relação de confiança.</h2></div><p>Quatro pontos que se destacam nas avaliações de quem já contou com a Eliar.</p></div>
  <div className="pillar-grid">{pillars.map(({icon: Icon, title, copy}, n) => <article key={title} className="pillar reveal" style={{ transitionDelay: `${n * 55}ms` }}><div className="pillar-top"><span><Icon size={23} strokeWidth={1.65} /></span><small>0{n + 1}</small></div><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>;
}

function Commercial() {
  return <section className="commercial" aria-labelledby="commercial-title"><div className="commercial-image"><img src="/images/atendimento.webp" alt="Caminhão-baú branco estacionado em uma área de carga" loading="lazy" /><span className="image-label">IMAGEM ILUSTRATIVA</span></div><div className="wrap commercial-inner reveal"><Tag>05 / ATENDIMENTO</Tag><h2 id="commercial-title">Precisa de atendimento em refrigeração veicular?</h2><p>Fale com a Eliar sobre o seu veículo e as necessidades de refrigeração da sua carga.</p><Call>Solicitar atendimento</Call></div></section>;
}

function Location() {
  const [showMap, setShowMap] = useState(false);
  return <section id="contato" className="contact section"><div className="wrap contact-grid"><div className="contact-copy reveal"><Tag>06 / CONTATO E LOCALIZAÇÃO</Tag><h2>Estamos em Campinas. Vamos conversar?</h2><div className="contact-list">
    <a href={business.phoneUrl}><span><Phone size={20} /></span><div><small>TELEFONE</small><strong>{business.phone}</strong></div><ArrowUpRight size={18} /></a>
    <External href={directions}><span><MapPin size={21} /></span><div><small>ENDEREÇO</small><strong>{business.street}</strong><p>{business.district} · CEP {business.postalCode}</p></div><ArrowUpRight size={18} /></External>
    <External href={business.google}><span><GoogleMark size={19} /></span><div><small>PERFIL DA EMPRESA</small><strong>Ver no Google Maps</strong></div><ArrowUpRight size={18} /></External>
  </div></div><div className="map-panel reveal"><div className="map-window">{showMap ? <iframe title="Mapa da localização da Eliar em Campinas" src={embedMap} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : <div className="map-placeholder"><MapPin size={37} strokeWidth={1.6} /><strong>Parque Industrial, Campinas</strong><button className="button button--outline" type="button" onClick={() => setShowMap(true)}>Carregar mapa do Google<ArrowRight size={16} /></button></div>}</div><div className="map-footer"><span><MapPin size={17} /> Campinas — SP</span><External href={directions} className="text-link">Traçar rota<ArrowUpRight size={17} /></External></div></div></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid"><div><Brand /><p>{business.name}</p></div><div className="footer-address"><p>{business.street}<br />{business.district} · CEP {business.postalCode}</p><a href={business.phoneUrl}>{business.phone}</a></div><div className="footer-social"><External href={business.google}><MapPin size={17} /> Google Maps <ArrowUpRight size={14} /></External></div></div><div className="footer-note"><span>Demonstração comercial · Site não oficial</span><span>Projeto por <strong>Cliqx Agência</strong></span></div></div></footer>;
}

export default function Index() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('shown');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.11 });
    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top > window.innerHeight) node.classList.add('wait-reveal');
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);
  return <div id="inicio" className="page"><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header /><main id="conteudo"><Hero /><TrustBar /><Reviews /><About /><Solutions /><Pillars /><Commercial /><Location /></main><Footer /><External href={business.whatsappUrl} className="floating-wa" label="Tentar contato pelo WhatsApp (abre em nova janela)"><FaWhatsapp size={24} /></External></div>;
}
