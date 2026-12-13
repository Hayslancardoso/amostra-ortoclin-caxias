/* Ortoclin Odontologia · amostra de site
   "Backend" simulado: tudo fica salvo só neste navegador (localStorage).
   Nada é enviado para servidor, e-mail, WhatsApp ou para a clínica. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const Q = new URLSearchParams(location.search);
const DEMO = Q.get('demo') === '1';
const PAGE = document.body.dataset.page || '';
if (DEMO) document.documentElement.classList.add('static');
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 });
const hm = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const rnd = a => a[Math.floor(Math.random() * a.length)];
const LS = {
  get(k, d) { try { const v = localStorage.getItem('oc_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('oc_' + k, JSON.stringify(v)); } catch (e) { /* modo privado */ } },
  del(k) { try { localStorage.removeItem('oc_' + k); } catch (e) { /* */ } }
};
const fnv = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };

/* ---------- Ícones ---------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone: '<path d="M5 4h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 6 6l1.4-2.3L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  chat: '<path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5z"/><path d="M9 10.5h6M9 13.5h4"/>',
  ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  user: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4"/>',
  send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18M10.6 6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.9 3.6M6.4 7.4A16 16 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4.2-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
  tooth: '<path d="M7.5 3.5c-2.5 0-4 2-4 4.6 0 3 1.3 4.4 1.8 7.2.5 2.8 1 5.2 2.6 5.2 1.8 0 1.6-5 4.1-5s2.3 5 4.1 5c1.6 0 2.1-2.4 2.6-5.2.5-2.8 1.8-4.2 1.8-7.2 0-2.6-1.5-4.6-4-4.6-1.9 0-2.8 1-4.5 1s-2.6-1-4.5-1z"/>',
  spark: '<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  down: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  star: '<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="currentColor" stroke="none"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.4"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M3 20.5h18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>'
};
const ic = (n, c = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="${c}" aria-hidden="true">${P[n] || ''}</svg>`;
const STARS = n => `<span class="stars" aria-label="${n} de 5 estrelas">${ic('star').repeat(n)}</span>`;
const GLOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
/* Arco cobre: o "crescente" da logo vira assinatura visual do site */
const arc = (cls = '', col = '#B4683F', w = 0.9) => `<svg class="arcsvg ${cls}" viewBox="0 0 100 200" aria-hidden="true"><path d="M10 4 C 76 28 98 114 36 196" pathLength="1" stroke="${col}" stroke-width="${w}"/><path d="M3 30 C 50 56 66 122 22 184" pathLength="1" stroke="${col}" stroke-width="${w * .55}" opacity=".6"/></svg>`;

/* ---------- Dados reais da empresa (fontes públicas) ---------- */
const CL = {
  end: 'Av. Júlio de Castilhos, 1035 · Centro',
  cidade: 'Caxias do Sul · RS · 95020-425',
  endFull: 'Av. Júlio de Castilhos, 1035 - Centro, Caxias do Sul - RS, 95020-425',
  tel: '(54) 99692-5592',
  ig: 'https://www.instagram.com/ortoclin.oficial/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Ortoclin+Av.+J%C3%BAlio+de+Castilhos+1035+Caxias+do+Sul'
};
/* Horário de funcionamento (Google Maps), em minutos. 0 = domingo */
const HOURS = [null, [[510, 705], [810, 1140]], [[510, 705], [810, 1140]], [[510, 705], [810, 1140]], [[510, 705], [810, 1140]], [[510, 705], [810, 1080]], [[510, 720]]];
const HOL = new Set(['12-25', '01-01']);
const WD = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const WDS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/* ---------- Dados fictícios ---------- */
const CATS = { implantes: 'Implantes e prótese', ortodontia: 'Ortodontia', estetica: 'Estética', clinico: 'Clínico geral' };
const SERV = [
  { id: 'avaliacao', nome: 'Avaliação inicial', cat: 'clinico', dur: 45, preco: 150, img: 'consulta', desc: 'Primeira conversa, exame clínico e radiografia para montar o seu plano de tratamento.' },
  { id: 'implante', nome: 'Implante dentário', cat: 'implantes', dur: 90, preco: 3200, un: 'dente', img: 'implante-modelo', desc: 'Reposição de um dente com pino de titânio e coroa, planejada a partir de tomografia.' },
  { id: 'protocolo', nome: 'Protocolo sobre implantes', cat: 'implantes', dur: 120, preco: 18900, un: 'arcada', max: 2, img: 'implante-3d', desc: 'Prótese fixa para a arcada inteira, apoiada em implantes. Devolve firmeza e mastigação.' },
  { id: 'protese', nome: 'Prótese fixa', cat: 'implantes', dur: 60, preco: 1400, un: 'elemento', img: 'raio-x', desc: 'Coroas e pontes fixas para recuperar dentes desgastados, fraturados ou perdidos.' },
  { id: 'aparelho', nome: 'Aparelho ortodôntico', cat: 'ortodontia', dur: 60, preco: 2400, img: 'aparelho', desc: 'Correção da posição dos dentes e da mordida, com acompanhamento mensal.' },
  { id: 'manutencao', nome: 'Manutenção de aparelho', cat: 'ortodontia', dur: 30, preco: 180, img: 'login', desc: 'Consulta mensal de ajuste para manter o tratamento no ritmo certo.' },
  { id: 'facetas', nome: 'Facetas e lentes', cat: 'estetica', dur: 90, preco: 1600, un: 'dente', img: 'facetas', desc: 'Lâminas finas que corrigem cor, forma e pequenos espaços entre os dentes.' },
  { id: 'clareamento', nome: 'Clareamento dental', cat: 'estetica', dur: 60, preco: 900, img: 'resultado', desc: 'Dentes mais claros com acompanhamento profissional e moldeira sob medida.' },
  { id: 'endodontia', nome: 'Tratamento de canal', cat: 'clinico', dur: 75, preco: 950, un: 'dente', img: 'endodontia', desc: 'Endodontia para salvar o dente e acabar com a dor, com anestesia e muito cuidado.' },
  { id: 'clinico', nome: 'Limpeza e clínico geral', cat: 'clinico', dur: 45, preco: 250, img: 'clinico', desc: 'Limpeza, restaurações e prevenção para a família toda.' }
];
const sv = id => SERV.find(s => s.id === id);
const PROFS = [
  { id: 'hb', nome: 'Dra. Helena Bertolin', esp: 'Implantes e prótese', ini: 'HB', cats: ['implantes', 'clinico'], bio: 'Planeja cada implante a partir da tomografia e acompanha o paciente até a coroa final.' },
  { id: 'cv', nome: 'Dra. Camila Vanin', esp: 'Ortodontia', ini: 'CV', cats: ['ortodontia', 'clinico'], bio: 'Aparelhos fixos e manutenção mensal, com atenção ao conforto de cada consulta.' },
  { id: 'jt', nome: 'Dra. Júlia Toniolo', esp: 'Estética do sorriso', ini: 'JT', cats: ['estetica', 'clinico'], bio: 'Facetas, lentes e clareamento com foco em resultado natural.' },
  { id: 'rm', nome: 'Dr. Rafael Meneguzzi', esp: 'Canal e clínico geral', ini: 'RM', cats: ['clinico'], bio: 'Endodontia, urgências e prevenção para todas as idades.' }
];
const pf = id => PROFS.find(p => p.id === id);
const TESTI = [
  { n: 'Cláudia R.', t: 'implantes', tt: 'Implante unitário', s: 5, q: 'Eu tinha pavor de dentista. Explicaram cada etapa com calma e, quando vi, já estava mordendo maçã de novo.' },
  { n: 'Jorge M.', t: 'implantes', tt: 'Protocolo superior', s: 5, q: 'Depois de anos com dentadura, voltei a sorrir em foto. O cuidado no pós-operatório fez toda a diferença.' },
  { n: 'Fernanda L.', t: 'ortodontia', tt: 'Aparelho ortodôntico', s: 5, q: 'As manutenções são pontuais e sempre recebo lembrete. Em um ano e meio, meu sorriso mudou completamente.' },
  { n: 'Patrícia S.', t: 'estetica', tt: 'Facetas', s: 5, q: 'Queria algo natural, nada de dente artificial. Ficou exatamente o que eu imaginei no planejamento.' },
  { n: 'Rodrigo T.', t: 'clinico', tt: 'Tratamento de canal', s: 5, q: 'Cheguei com dor e saí aliviado no mesmo dia. Atendimento rápido, humano e sem enrolação.' },
  { n: 'Simone A.', t: 'estetica', tt: 'Clareamento', s: 5, q: 'Recepção maravilhosa, ambiente lindo e o clareamento superou o que eu esperava.' },
  { n: 'Eduardo P.', t: 'implantes', tt: 'Prótese fixa', s: 4, q: 'Tratamento longo, mas muito bem planejado. Sempre soube quanto ia pagar e quanto tempo faltava.' },
  { n: 'Marta G.', t: 'clinico', tt: 'Limpeza e prevenção', s: 5, q: 'Levo a família inteira. As crianças gostam e eu fico tranquila com as orientações que recebemos.' }
];
const NAMES = ['Bruna T.', 'Vitor C.', 'Renata M.', 'Henrique B.', 'Carla D.', 'Igor F.', 'Tatiane S.', 'Leandro P.', 'Aline C.', 'Roberto S.'];

/* ---------- Datas e horários ---------- */
const spNow = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
const dk = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const closedDate = d => !HOURS[d.getDay()] || HOL.has(`${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
const fmtDay = d => `${WDS[d.getDay()]}, ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
const fmtLong = d => `${WD[d.getDay()]}, ${d.getDate()} de ${d.toLocaleDateString('pt-BR', { month: 'long' })}`;
function daySlots(d) {
  const per = HOURS[d.getDay()]; if (!per || closedDate(d)) return [];
  const out = []; per.forEach(([a, b], i) => { for (let t = a; t + 45 <= b; t += 45) out.push({ t, per: i }); }); return out;
}
const bookings = () => LS.get('bookings', []);
function isBusy(key, t, prof) {
  if (bookings().some(b => b.data === key && b.min === t && (prof === 'any' || b.prof === prof))) return true;
  return prof === 'any' ? fnv(key + t + 'any') < 0.22 : fnv(key + t + prof) < 0.4;
}
function freeSlots(d, prof = 'any') {
  const key = dk(d), n = spNow(), today = dk(n) === key, nowM = n.getHours() * 60 + n.getMinutes();
  return daySlots(d).map(s => ({ ...s, busy: isBusy(key, s.t, prof) || (today && s.t <= nowM + 60) }));
}
function nextFree(prof = 'any') {
  const n = spNow();
  for (let i = 0; i < 21; i++) { const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + i); const s = freeSlots(d, prof).find(x => !x.busy); if (s) return { d, t: s.t }; }
  return null;
}
function openStatus() {
  const n = spNow(), m = n.getHours() * 60 + n.getMinutes();
  const per = closedDate(n) ? [] : (HOURS[n.getDay()] || []);
  const cur = per.find(([a, b]) => m >= a && m < b);
  if (cur) return { open: true, txt: `Aberto agora · até ${hm(cur[1])}` };
  for (let i = 0; i < 8; i++) {
    const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + i);
    if (closedDate(d)) continue;
    const nx = HOURS[d.getDay()].find(([a]) => i > 0 || a > m);
    if (nx) return { open: false, txt: `Fechado agora · abre ${i === 0 ? 'hoje' : i === 1 ? 'amanhã' : WD[d.getDay()]} às ${hm(nx[0])}` };
  }
  return { open: false, txt: 'Fechado agora' };
}
const relTime = iso => { const m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000)); if (m < 1) return 'agora'; if (m < 60) return `há ${m} min`; if (m < 1440) return `há ${Math.round(m / 60)} h`; return `há ${Math.round(m / 1440)} d`; };
const initials = n => String(n || '').trim().split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'OC';

/* ---------- Google Agenda e .ics ---------- */
const gfmt = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
function evDates(key, min, dur) { const s = fromKey(key); s.setMinutes(min); const e = new Date(s.getTime() + dur * 60000); return [s, e]; }
function gcalUrl({ title, key, min, dur, details }) {
  const [s, e] = evDates(key, min, dur);
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent(title)
    + '&dates=' + gfmt(s) + '/' + gfmt(e)
    + '&details=' + encodeURIComponent(details)
    + '&location=' + encodeURIComponent('Ortoclin Odontologia, ' + CL.endFull)
    + '&ctz=America/Sao_Paulo';
}
function downloadIcs(events, name = 'ortoclin-consulta.ics') {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ortoclin//Amostra//PT-BR', 'CALSCALE:GREGORIAN'];
  events.forEach((ev, i) => {
    const [s, e] = evDates(ev.key, ev.min, ev.dur);
    lines.push('BEGIN:VEVENT', `UID:${stamp}-${i}@ortoclin-demo`, `DTSTAMP:${stamp}`, `DTSTART;TZID=America/Sao_Paulo:${gfmt(s)}`, `DTEND;TZID=America/Sao_Paulo:${gfmt(e)}`,
      `SUMMARY:${ev.title}`, `DESCRIPTION:${ev.details.replace(/\n/g, '\\n')}`, `LOCATION:Ortoclin Odontologia\\, ${CL.endFull.replace(/,/g, '\\,')}`, 'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
const bookingEvent = b => ({ title: `Ortoclin · ${sv(b.serv)?.nome || 'Consulta'}`, key: b.data, min: b.min, dur: sv(b.serv)?.dur || 45, details: `Consulta com ${pf(b.prof)?.nome || 'equipe Ortoclin'}.\nChegue 10 minutos antes.\nAgendamento de demonstração (dados fictícios).` });

/* ---------- Sessão (login local) ---------- */
const auth = {
  user() { return LS.get('session', null) || (DEMO ? { nome: 'Mariana Souza', email: 'mariana.souza@exemplo.com' } : null); },
  logout() { LS.del('session'); location.href = 'login.html'; }
};
const NEXT_OK = /^(index|servicos|implantes|orcamento|depoimentos|agenda|sobre|contato|painel)\.html$/;

/* ---------- Notificações do painel (simuladas) ---------- */
const NKIND = { booking: ['cal', 'Agendamento'], contact: ['mail', 'Contato'], quote: ['file', 'Orçamento'], confirm: ['check', 'Confirmação'], review: ['star', 'Avaliação'], gcal: ['link', 'Google Agenda'], cancel: ['x', 'Cancelamento'] };
function notifs() {
  let n = LS.get('notifs', null);
  if (!n) {
    const t = m => new Date(Date.now() - m * 60000).toISOString();
    n = [
      { k: 'booking', ti: 'Novo agendamento pelo site', tx: 'Aline C. marcou Avaliação inicial pela agenda online.', at: t(6), nw: 1 },
      { k: 'contact', ti: 'Nova mensagem no formulário', tx: 'Roberto S. pediu informações sobre protocolo.', at: t(24), nw: 1 },
      { k: 'quote', ti: 'Orçamento salvo no simulador', tx: 'Implante dentário · 2 dentes · 12× de R$ 533.', at: t(52) },
      { k: 'confirm', ti: 'Consulta confirmada', tx: 'Marcos A. confirmou a manutenção de aparelho pelo lembrete.', at: t(95) },
      { k: 'review', ti: 'Nova avaliação 5 estrelas', tx: '“Recepção maravilhosa e equipe muito atenciosa.”', at: t(180) },
      { k: 'gcal', ti: 'Agenda do dia sincronizada', tx: 'Consultas de hoje enviadas para o Google Agenda da recepção.', at: t(300) }
    ];
    LS.set('notifs', n);
  }
  return n;
}
function addNotif(k, ti, tx) { const n = notifs(); n.unshift({ k, ti, tx, at: new Date().toISOString(), nw: 1 }); LS.set('notifs', n.slice(0, 40)); }

/* ---------- Avisos (toasts) e modais ---------- */
function toast(title, text = '', type = '') {
  let box = $('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const t = document.createElement('div'); t.className = 'toast ' + type;
  t.innerHTML = `<span class="ic">${ic(type === 'err' ? 'info' : type === 'ok' ? 'check' : 'bell')}</span><div><b>${esc(title)}</b>${text ? `<span>${esc(text)}</span>` : ''}</div>`;
  box.append(t); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 4200);
}
function modal(html, wide = false) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="modal__box ${wide ? 'modal__box--wide' : ''}" role="dialog" aria-modal="true"><button class="modal__x" aria-label="Fechar">${ic('x')}</button>${html}</div>`;
  document.body.append(m); requestAnimationFrame(() => m.classList.add('is-open'));
  const onk = e => { if (e.key === 'Escape') close(); };
  const close = () => { m.classList.remove('is-open'); document.removeEventListener('keydown', onk); setTimeout(() => m.remove(), 320); };
  document.addEventListener('keydown', onk);
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('.modal__x')) close(); });
  return { el: m, close };
}

/* ---------- Conversa simulada (no lugar do WhatsApp real) ---------- */
const QUICK = ['Quero agendar avaliação', 'Valores de implante', 'Horários', 'Endereço'];
function botReply(t) {
  t = t.toLowerCase();
  if (/agend|marcar|consulta|avalia/.test(t)) return 'Claro! Você escolhe dia e horário direto na <a class="link" href="agenda.html?demo=1">agenda online</a>. Leva menos de um minuto.';
  if (/implant|valor|pre[cç]o|quanto|custa|or[cç]amento/.test(t)) return 'Cada caso é planejado na avaliação, com tomografia. Para ter uma ideia, use o <a class="link" href="orcamento.html">simulador de investimento</a> (valores fictícios nesta demonstração).';
  if (/hor[aá]|abre|fecha|s[aá]bado|funciona/.test(t)) return 'Segunda a quinta: 8h30 às 11h45 e 13h30 às 19h. Sexta: até 18h. Sábado: 8h30 às 12h.';
  if (/ender|onde|local|fica|chegar/.test(t)) return `Estamos na ${CL.end}, ${CL.cidade.replace(/ · /g, ', ')}. <a class="link" href="${CL.maps}" target="_blank" rel="noopener">Ver no mapa</a>`;
  return 'Obrigada pela mensagem! Numa conversa real, a recepção responderia por aqui. Quer agendar uma avaliação?';
}
function openChat() {
  const { el } = modal(`<div class="chat__head"><img src="img/apple-touch-icon.png" alt=""><div><b>Ortoclin · Recepção</b><small><i></i>conversa simulada</small></div></div>
    <div class="chat__body" id="cbody"></div>
    <div class="quick">${QUICK.map(q => `<button type="button">${q}</button>`).join('')}</div>
    <form class="chat__form" id="cform"><input placeholder="Escreva sua mensagem" aria-label="Mensagem" maxlength="300"><button aria-label="Enviar">${ic('send')}</button></form>
    <p class="chat__note">Demonstração: nenhuma mensagem sai deste navegador nem chega à clínica.</p>`);
  const body = $('#cbody', el), now = () => hm(spNow().getHours() * 60 + spNow().getMinutes());
  const add = (html, me) => { const b = document.createElement('div'); b.className = 'bub ' + (me ? 'bub--out' : 'bub--in'); b.innerHTML = html + `<small>${now()}</small>`; body.append(b); body.scrollTop = body.scrollHeight; };
  const bot = t => { const ty = document.createElement('div'); ty.className = 'bub bub--in typing'; ty.innerHTML = '<i></i><i></i><i></i>'; body.append(ty); body.scrollTop = body.scrollHeight; setTimeout(() => { ty.remove(); add(botReply(t)); }, 900); };
  add('Olá! Aqui é a recepção da Ortoclin. Como podemos ajudar?');
  const send = t => { t = t.trim(); if (!t) return; add(esc(t), true); bot(t); };
  $$('.quick button', el).forEach(b => b.addEventListener('click', () => send(b.textContent)));
  $('#cform', el).addEventListener('submit', e => { e.preventDefault(); const i = $('input', e.target); send(i.value); i.value = ''; });
  setTimeout(() => $('#cform input', el)?.focus(), 350);
}

/* ---------- Cabeçalho, menu, rodapé ---------- */
const LINKS = [['servicos.html', 'Tratamentos', 'servicos'], ['implantes.html', 'Implantes', 'implantes'], ['orcamento.html', 'Simulador', 'orcamento'], ['depoimentos.html', 'Depoimentos', 'depoimentos'], ['sobre.html', 'A clínica', 'sobre'], ['contato.html', 'Contato', 'contato'], ['painel.html', 'Painel', 'painel']];
const demoHref = h => (DEMO || PAGE === 'home') && h !== 'index.html' ? h + (h.includes('?') ? '&' : '?') + 'demo=1' : h;
function renderNav() {
  const host = $('#nav'); if (!host) return;
  const u = auth.user() || { nome: '', email: '' };
  host.outerHTML = `<header class="nav" id="topnav">
    <a class="nav__logo" href="index.html" aria-label="Ortoclin Odontologia, página inicial"><img class="lg-n" src="img/logo-navy.png" alt="Ortoclin Odontologia" width="164" height="40"><img class="lg-c" src="img/logo-creme.png" alt="" width="164" height="40"></a>
    <nav class="nav__links" aria-label="Principal">${LINKS.map(([h, l, k]) => `<a href="${demoHref(h)}" class="${k === PAGE ? 'is-on' : ''}">${l}</a>`).join('')}</nav>
    <div class="nav__acts">
      <a class="btn btn--navy btn--sm" href="${demoHref('agenda.html')}">${ic('cal')}Agendar</a>
      <div class="userbox"><button class="av" id="avbtn" aria-haspopup="true" aria-expanded="false" aria-label="Minha conta">${esc(initials(u.nome))}</button>
        <div class="drop" id="drop"><div class="drop__who"><b>${esc(u.nome)}</b><small>${esc(u.email)}</small></div>
          <a href="${demoHref('painel.html?v=paciente')}">${ic('user')}Minha área</a><a href="${demoHref('painel.html')}">${ic('chart')}Painel da clínica</a><a href="${demoHref('agenda.html')}">${ic('cal')}Novo agendamento</a><button type="button" data-logout>${ic('out')}Sair</button></div></div>
      <button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false">${ic('menu')}</button>
    </div></header>
    <div class="mnav" id="mnav" aria-hidden="true"><img class="mnav__logo" src="img/logo-creme.png" alt="Ortoclin"><button class="mnav__close" id="mclose" aria-label="Fechar menu">${ic('x')}</button>
      ${[['index.html', 'Início', 'home'], ...LINKS].map(([h, l, k], i) => `<a class="mlink ${k === PAGE ? 'is-on' : ''}" href="${demoHref(h)}">${l}<small>${pad(i + 1)}</small></a>`).join('')}
      <div class="mnav__foot"><a class="btn btn--cream" href="${demoHref('agenda.html')}">${ic('cal')}Agendar avaliação</a><button class="btn btn--ghost" type="button" data-logout style="border-color:var(--line-d)">${ic('out')}Sair</button></div>
    </div>`;
  const nav = $('#topnav'), onS = () => nav.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onS, { passive: true }); onS();
  const drop = $('#drop'), avb = $('#avbtn');
  avb.addEventListener('click', e => { e.stopPropagation(); const o = drop.classList.toggle('is-open'); avb.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!e.target.closest('.userbox')) { drop.classList.remove('is-open'); avb.setAttribute('aria-expanded', 'false'); } });
  const mnav = $('#mnav'), bg = $('#burger');
  const setM = o => { mnav.classList.toggle('is-open', o); mnav.setAttribute('aria-hidden', !o); bg.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  bg.addEventListener('click', () => setM(true)); $('#mclose').addEventListener('click', () => setM(false));
  $$('[data-logout]').forEach(b => b.addEventListener('click', () => { toast('Sessão encerrada'); setTimeout(auth.logout, 350); }));
}
function hoursHtml() {
  const t = spNow().getDay();
  const rows = [['Seg a qui', '08:30–11:45 · 13:30–19:00', [1, 2, 3, 4]], ['Sexta', '08:30–11:45 · 13:30–18:00', [5]], ['Sábado', '08:30–12:00', [6]], ['Domingo', 'Fechado', [0]]];
  return `<div class="hours">${rows.map(([d, h, ds]) => `<div class="${ds.includes(t) ? 'is-today' : ''}"><span>${d}</span><span>${h}</span></div>`).join('')}</div>`;
}
function renderFoot() {
  const host = $('#foot'); if (!host) return;
  const os = openStatus();
  host.outerHTML = `<footer class="foot"><div class="wrap">
    <div class="foot__grid">
      <div class="foot__brand"><img src="img/logo-creme.png" alt="Ortoclin Odontologia" width="188" height="46"><p>Mais de 19 anos transformando sorrisos no Centro de Caxias do Sul. Implantes, aparelhos, facetas e prótese fixa com atendimento individualizado.</p>
        <a class="link" href="${CL.ig}" target="_blank" rel="noopener">${ic('ig')}@ortoclin.oficial</a></div>
      <div><h5>Navegue</h5><ul>${[['index.html', 'Início'], ...LINKS.slice(0, 6)].map(([h, l]) => `<li><a href="${demoHref(h)}">${l}</a></li>`).join('')}<li><a href="${demoHref('agenda.html')}">Agenda online</a></li></ul></div>
      <div><h5>Visite</h5><ul><li>${CL.end}</li><li>${CL.cidade}</li><li style="margin-top:8px">${CL.tel}</li><li><a class="link" href="${CL.maps}" target="_blank" rel="noopener">${ic('pin')}Ver no Google Maps</a></li></ul></div>
      <div><h5>Horários</h5><span class="open-badge ${os.open ? '' : 'is-closed'}"><i></i>${os.txt}</span>${hoursHtml()}</div>
    </div>
    <div class="foot__big" aria-hidden="true">Ortoclin</div>
    <div class="foot__bottom"><span>© 2026 Ortoclin Odontologia · Site demonstrativo · dados fictícios</span><span>Fotos: Unsplash · <a href="img/CREDITOS.txt">créditos</a></span></div>
  </div></footer>
  <button class="fab" id="fab" aria-label="Conversar com a recepção (simulado)">${ic('chat')}</button>`;
  $('#fab').addEventListener('click', openChat);
}

/* ---------- Animações ---------- */
function reveal() {
  $$('[data-arc]').forEach(el => { el.outerHTML = arc(el.dataset.arc, el.dataset.col || '#B4683F', +(el.dataset.w || 0.9)); });
  const els = $$('[data-reveal], .arcsvg, .journey, .hero__media');
  if (DEMO || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(e => io.observe(e));
}
function bindCommon() {
  $$('[data-chat]:not([data-b])').forEach(b => { b.dataset.b = 1; b.addEventListener('click', e => { e.preventDefault(); openChat(); }); });
  $$('.range:not([data-b])').forEach(r => { r.dataset.b = 1; const f = () => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); r.addEventListener('input', f); f(); });
}
function validate(form, rules) {
  let ok = true;
  Object.entries(rules).forEach(([name, fn]) => {
    const inp = form.elements[name]; if (!inp) return;
    const f = inp.closest('.field'), msg = fn(inp.value.trim());
    f?.classList.toggle('has-err', !!msg); f?.classList.toggle('is-ok', !msg);
    const er = f?.querySelector('.err'); if (er && msg) er.textContent = msg;
    if (msg && ok) { inp.focus(); ok = false; }
  });
  return ok;
}
const R = {
  nome: v => v.length < 3 ? 'Informe seu nome completo.' : (!/[a-zà-ú]/i.test(v) ? 'Use letras no nome.' : ''),
  email: v => !v ? 'Informe seu e-mail.' : (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Esse e-mail não parece válido.' : ''),
  senha: v => !v ? 'Crie uma senha.' : (v.length < 6 ? 'A senha precisa ter pelo menos 6 caracteres.' : ''),
  tel: v => v && v.replace(/\D/g, '').length < 10 ? 'Telefone com DDD, por favor.' : '',
  msg: v => v.length < 10 ? 'Conte um pouco mais (mínimo 10 caracteres).' : ''
};

/* =========================================================
   Páginas
   ========================================================= */
const PAGES = {};

/* ---- Login ---- */
PAGES.login = () => {
  const form = $('#loginForm'), next = Q.get('next');
  const go = () => { location.href = next && NEXT_OK.test(next) ? next : 'index.html'; };
  if (LS.get('session', null) && !DEMO) { $('#already').classList.add('is-on'); $('#alreadyName').textContent = LS.get('session').nome.split(' ')[0]; }
  $('#pwToggle').addEventListener('click', () => { const i = form.elements.senha, show = i.type === 'password'; i.type = show ? 'text' : 'password'; $('#pwToggle').innerHTML = ic(show ? 'eyeOff' : 'eye'); $('#pwToggle').setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha'); });
  $('#pwToggle').innerHTML = ic('eye');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(form, { nome: R.nome, email: R.email, senha: R.senha })) { toast('Confira os campos', 'Nome, e-mail e senha são obrigatórios.', 'err'); return; }
    const nome = form.elements.nome.value.trim(), email = form.elements.email.value.trim().toLowerCase(), h = String(fnv('oc:' + form.elements.senha.value));
    const users = LS.get('users', {});
    if (users[email] && users[email].h !== h) { const f = form.elements.senha.closest('.field'); f.classList.add('has-err'); f.querySelector('.err').textContent = 'Senha diferente da usada neste navegador para esse e-mail.'; form.elements.senha.focus(); return; }
    users[email] = { nome, h, criado: users[email]?.criado || new Date().toISOString() }; LS.set('users', users);
    LS.set('session', { nome, email, desde: new Date().toISOString() });
    const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.innerHTML = 'Entrando…';
    toast(`Bem-vinda(o), ${nome.split(' ')[0]}!`, 'Login feito só neste navegador.', 'ok');
    setTimeout(go, 800);
  });
  $$('input', form).forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('has-err')));
  $('#demoFill').addEventListener('click', () => { form.elements.nome.value = 'Mariana Souza'; form.elements.email.value = 'mariana.souza@exemplo.com'; form.elements.senha.value = 'demo123'; LS.set('users', { ...LS.get('users', {}), 'mariana.souza@exemplo.com': { nome: 'Mariana Souza', h: String(fnv('oc:demo123')) } }); form.requestSubmit(); });
  $('#forgot').addEventListener('click', () => toast('Recuperação simulada', 'Na demonstração nenhum e-mail é enviado. Crie a conta de novo com outra senha.'));
  $('#goIn')?.addEventListener('click', go);
};

/* ---- Início ---- */
PAGES.home = () => {
  const nf = nextFree(); if (nf) $('#nextFree').textContent = `${fmtDay(nf.d)} · ${hm(nf.t)}`;
  // pré-visualização da foto ao passar o mouse na lista de tratamentos
  const peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = '<img alt="">'; document.body.append(peek);
  $$('.trow[data-img]').forEach(r => {
    r.addEventListener('mouseenter', () => { $('img', peek).src = `img/${r.dataset.img}.webp`; peek.classList.add('is-on'); });
    r.addEventListener('mouseleave', () => peek.classList.remove('is-on'));
    r.addEventListener('mousemove', e => { peek.style.left = (e.clientX + 170) + 'px'; peek.style.top = e.clientY + 'px'; });
  });
  // depoimentos
  const tr = $('#tst'); tr.innerHTML = TESTI.slice(0, 6).map(t => tCard(t)).join('');
  $('#tPrev').addEventListener('click', () => tr.scrollBy({ left: -430, behavior: 'smooth' }));
  $('#tNext').addEventListener('click', () => tr.scrollBy({ left: 430, behavior: 'smooth' }));
  // mini simulador
  const st = { t: 'implante' }, r = $('#simQty');
  const calc = () => { const s = sv(st.t), q = +r.value, tot = s.preco * q; $('#simQtyOut').textContent = q; $('#simUn').textContent = q > 1 ? s.un + 's' : s.un; $('#simTot').textContent = brl(tot); $('#simPar').textContent = `ou 12× de ${brl(Math.ceil(tot / 12))}`; $('#simGo').href = `orcamento.html?demo=1&t=${st.t}&q=${q}`; };
  $$('#simSeg button').forEach(b => b.addEventListener('click', () => { $$('#simSeg button').forEach(x => x.classList.toggle('is-on', x === b)); st.t = b.dataset.t; calc(); }));
  r.addEventListener('input', calc); calc();
};
const tCard = (t, mine) => `<article class="tcard ${mine ? 'mine' : ''}" data-t="${t.t}">${STARS(t.s)}<q>${esc(t.q)}</q><footer><span class="av ${mine ? 'av--copper' : ''}">${esc(initials(t.n))}</span><div><b>${esc(t.n)}</b><small>${esc(t.tt)}${mine ? ' · aguardando moderação (só você vê)' : ''}</small></div></footer></article>`;

/* ---- Tratamentos ---- */
PAGES.servicos = () => {
  const g = $('#sgrid');
  g.innerHTML = SERV.map(s => `<article class="scard" data-cat="${s.cat}" data-q="${esc((s.nome + ' ' + s.desc).toLowerCase())}" id="${s.id}" data-reveal>
    <div class="scard__img"><img src="img/${s.img}.webp" alt="${esc(s.nome)}" loading="lazy"><span class="tag tag--cream">${CATS[s.cat]}</span></div>
    <div class="scard__b"><h3 class="h3">${s.nome}</h3><p>${s.desc}</p>
      <div class="scard__meta"><span>Duração<b>${s.dur} min</b></span><span style="text-align:right">A partir de<b>${brl(s.preco)}${s.un ? ' / ' + s.un : ''}</b></span></div>
      <div class="scard__acts"><a class="btn btn--navy btn--sm" href="agenda.html?serv=${s.id}">${ic('cal')}Agendar</a>${s.id === 'avaliacao' ? `<a class="btn btn--ghost btn--sm" href="implantes.html">Como funciona</a>` : SIMS.includes(s.id) ? `<a class="btn btn--ghost btn--sm" href="orcamento.html?t=${s.id}">Simular</a>` : `<button class="btn btn--ghost btn--sm" type="button" data-chat>Tirar dúvida</button>`}</div></div></article>`).join('') + `<aside class="shelp dark" id="shelp"><div><span class="eyebrow">Na dúvida</span><h3 class="h3">Não sabe qual tratamento é o seu?</h3><p>Comece pela avaliação: exame clínico, radiografia e um plano por escrito, sem compromisso de fechar.</p></div><div class="shelp__acts"><a class="btn btn--cream" href="agenda.html?serv=avaliacao">${ic('cal')}Agendar avaliação</a><button class="btn btn--ghost" type="button" data-chat>Tirar dúvida no chat</button></div></aside>`;
  let cat = 'all';
  const apply = () => { const q = $('#sq').value.trim().toLowerCase(); let n = 0; $$('.scard', g).forEach(c => { const ok = (cat === 'all' || c.dataset.cat === cat) && (!q || c.dataset.q.includes(q)); c.classList.toggle('is-hidden', !ok); if (ok) n++; }); $('#sempty').hidden = n > 0; $('#shelp').hidden = n === 0; $('#scount').textContent = `${n} ${n === 1 ? 'tratamento' : 'tratamentos'}`; };
  $$('#schips .chip').forEach(b => b.addEventListener('click', () => { cat = b.dataset.cat; $$('#schips .chip').forEach(x => x.classList.toggle('is-on', x === b)); apply(); }));
  $('#sq').addEventListener('input', apply); apply();
};

/* ---- Implantes: jornada interativa ---- */
const STEPS = [
  { t: 'Avaliação', s: 'Conversa e exame', img: 'consulta', time: '1 consulta · 45 min', d: 'Ouvimos o que incomoda você, examinamos a boca e pedimos os exames certos. Você sai sabendo as opções e os próximos passos.', li: ['Exame clínico completo', 'Radiografia panorâmica', 'Opções explicadas sem pressa'] },
  { t: 'Tomografia', s: 'Exame em 3D', img: 'raio-x', time: '1 exame · 15 min', d: 'A tomografia mostra a altura e a espessura do osso. É ela que diz onde e como o implante pode entrar com segurança.', li: ['Imagem 3D do osso', 'Avalia se precisa de enxerto', 'Base para o planejamento'] },
  { t: 'Planejamento', s: 'Plano digital', img: 'implante-3d', time: '3 a 7 dias', d: 'Com os exames, montamos o plano: posição de cada implante, tipo de prótese, prazos e investimento, tudo por escrito.', li: ['Posição ideal do implante', 'Cronograma por etapa', 'Orçamento detalhado'] },
  { t: 'Cirurgia', s: 'Instalação do implante', img: 'implante-modelo', time: '1 sessão · 1 a 2 h', d: 'Com anestesia local, o pino de titânio é colocado no osso. Na maioria dos casos, a volta à rotina é no dia seguinte.', li: ['Anestesia local', 'Orientações de pós-operatório', 'Retorno de controle em 7 dias'] },
  { t: 'Osseointegração', s: 'O osso abraça o implante', img: 'clinico', time: '3 a 6 meses', d: 'O osso cresce em volta do implante e o deixa firme. Quando indicado, você usa um dente provisório nesse período.', li: ['Provisório quando indicado', 'Consultas de acompanhamento', 'Cuidados simples em casa'] },
  { t: 'Coroa definitiva', s: 'Sorriso pronto', img: 'resultado', time: '2 a 3 consultas', d: 'Moldamos e instalamos a coroa definitiva, com cor e formato pensados para parecer o seu próprio dente.', li: ['Cor igual à dos dentes vizinhos', 'Ajuste fino da mordida', 'Plano de manutenção anual'] }
];
PAGES.implantes = () => {
  const nav = $('#snav'), stage = $('#stage'); let cur = 0;
  nav.innerHTML = STEPS.map((s, i) => `<button class="snav" data-i="${i}" type="button"><span>${pad(i + 1)}</span><div><b>${s.t}</b><small>${s.s}</small></div></button>`).join('');
  const show = i => {
    cur = i; const s = STEPS[i];
    $$('.snav', nav).forEach((b, j) => { b.classList.toggle('is-on', j === i); b.classList.toggle('is-done', j < i); b.setAttribute('aria-current', j === i ? 'step' : 'false'); });
    stage.innerHTML = `<div class="stage__img"><img src="img/${s.img}.webp" alt="${esc(s.t)}" class="swap"><span class="tag tag--cream">Etapa ${i + 1} de 6</span></div>
      <div class="stage__b swap"><div class="stage__prog"><i style="width:${(i + 1) / 6 * 100}%"></i></div><span class="eyebrow">${s.s}</span><h3 class="h2" style="font-size:clamp(34px,3.4vw,50px)">${s.t}</h3><p class="muted">${s.d}</p>
      <ul>${s.li.map(l => `<li>${ic('check')}<span>${l}</span></li>`).join('')}</ul>
      <div class="stage__meta"><span>${ic('clock', '').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px;margin-right:4px"')}Tempo: <b>${s.time}</b></span></div>
      <div class="stage__nav"><button class="btn btn--ghost btn--sm" type="button" id="sPrev" ${i === 0 ? 'disabled' : ''}>${ic('arrowL')}Anterior</button>${i < 5 ? `<button class="btn btn--navy btn--sm" type="button" id="sNext">Próxima etapa${ic('arrow', 'go')}</button>` : `<a class="btn btn--copper btn--sm" href="agenda.html?serv=avaliacao">Começar pela avaliação${ic('arrow', 'go')}</a>`}</div></div>`;
    $('#sPrev')?.addEventListener('click', () => show(cur - 1)); $('#sNext')?.addEventListener('click', () => show(cur + 1));
  };
  nav.addEventListener('click', e => { const b = e.target.closest('.snav'); if (b) show(+b.dataset.i); });
  show(0);
};

/* ---- Simulador de investimento ---- */
const SIMS = ['implante', 'protocolo', 'protese', 'facetas', 'aparelho', 'clareamento', 'endodontia'];
const PAYS = [{ k: 'avista', l: 'À vista', n: 1, desc: 0.05 }, { k: '6x', l: '6×', n: 6, desc: 0 }, { k: '10x', l: '10×', n: 10, desc: 0 }, { k: '12x', l: '12×', n: 12, desc: 0 }];
PAGES.orcamento = () => {
  const st = { t: SIMS.includes(Q.get('t')) ? Q.get('t') : 'implante', q: Math.max(1, +Q.get('q') || 1), pay: '12x' };
  $('#tpick').innerHTML = SIMS.map(id => { const s = sv(id); return `<label><input type="radio" name="trat" value="${id}" ${id === st.t ? 'checked' : ''}><b>${s.nome}</b><small>${brl(s.preco)}${s.un ? ' / ' + s.un : ' (tratamento)'}</small></label>`; }).join('');
  $('#paySeg').innerHTML = PAYS.map(p => `<button type="button" data-k="${p.k}" class="${p.k === st.pay ? 'is-on' : ''}">${p.l}${p.desc ? ' −5%' : ''}</button>`).join('');
  const calc = () => {
    const s = sv(st.t), max = s.max || (s.un ? 16 : 1); st.q = Math.min(Math.max(1, st.q), max);
    $('#qtyBlock').style.display = s.un ? '' : 'none'; $('#qtyFixed').style.display = s.un ? 'none' : '';
    $('#qOut').textContent = st.q; $('#qUn').textContent = s.un ? (st.q > 1 ? s.un + 's' : s.un) : '';
    $('#qMinus').disabled = st.q <= 1; $('#qPlus').disabled = st.q >= max;
    const p = PAYS.find(x => x.k === st.pay), base = s.preco * (s.un ? st.q : 1), off = Math.round(base * p.desc), tot = base - off;
    $('#rRows').innerHTML = [['Tratamento', s.nome], s.un ? ['Quantidade', `${st.q} ${st.q > 1 ? s.un + 's' : s.un}`] : null, ['Valor de referência', brl(base)], off ? ['Desconto à vista', '− ' + brl(off)] : null, ['Pagamento', p.n > 1 ? `${p.n}× sem juros` : 'À vista']].filter(Boolean).map(([a, b]) => `<div class="receipt__row"><span>${a}</span><b>${b}</b></div>`).join('');
    $('#rTot').textContent = brl(tot); $('#rPar').textContent = p.n > 1 ? `${p.n}× de ${brl(Math.ceil(tot / p.n))}` : 'pagamento único';
    $('#rAgenda').href = `agenda.html?serv=avaliacao`;
    st.tot = tot; st.par = p.n > 1 ? `${p.n}× de ${brl(Math.ceil(tot / p.n))}` : 'à vista';
  };
  $('#tpick').addEventListener('change', e => { st.t = e.target.value; st.q = 1; calc(); });
  $('#qMinus').addEventListener('click', () => { st.q--; calc(); }); $('#qPlus').addEventListener('click', () => { st.q++; calc(); });
  $('#paySeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.pay = b.dataset.k; $$('#paySeg button').forEach(x => x.classList.toggle('is-on', x === b)); calc(); });
  $('#rSave').addEventListener('click', () => {
    const s = sv(st.t), u = auth.user(), qs = LS.get('quotes', []);
    qs.unshift({ t: st.t, q: s.un ? st.q : 1, tot: st.tot, par: st.par, at: new Date().toISOString() }); LS.set('quotes', qs.slice(0, 10));
    addNotif('quote', 'Orçamento salvo no simulador', `${u?.nome?.split(' ')[0] || 'Paciente'} · ${s.nome}${s.un ? ` · ${st.q} ${st.q > 1 ? s.un + 's' : s.un}` : ''} · ${st.par}.`);
    toast('Orçamento salvo na sua área', 'Também aparece como aviso no painel da clínica (simulado).', 'ok');
  });
  calc();
};

/* ---- Depoimentos ---- */
PAGES.depoimentos = () => {
  const g = $('#tgrid'); let cat = 'all', stars = 5;
  const draw = () => { const mine = LS.get('reviews', []); g.innerHTML = mine.map(t => tCard(t, true)).join('') + TESTI.map(t => tCard(t)).join(''); filt(); };
  const filt = () => $$('.tcard', g).forEach(c => c.classList.toggle('is-hidden', cat !== 'all' && c.dataset.t !== cat));
  $$('#tchips .chip').forEach(b => b.addEventListener('click', () => { cat = b.dataset.cat; $$('#tchips .chip').forEach(x => x.classList.toggle('is-on', x === b)); filt(); }));
  const sp = $('#starpick'); sp.innerHTML = [1, 2, 3, 4, 5].map(i => `<button type="button" data-s="${i}" aria-label="${i} estrela${i > 1 ? 's' : ''}" class="is-on">${ic('star')}</button>`).join('');
  sp.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; stars = +b.dataset.s; $$('button', sp).forEach(x => x.classList.toggle('is-on', +x.dataset.s <= stars)); });
  const f = $('#rform'), u = auth.user(); if (u) f.elements.nome.value = u.nome;
  f.addEventListener('submit', e => {
    e.preventDefault(); if (!validate(f, { nome: R.nome, msg: R.msg })) return;
    const t = f.elements.trat.value, nm = f.elements.nome.value.trim().split(/\s+/), n = nm[0] + (nm[1] ? ' ' + nm[1][0] + '.' : '');
    const mine = LS.get('reviews', []); mine.unshift({ n, t, tt: f.elements.trat.selectedOptions[0].textContent, s: stars, q: f.elements.msg.value.trim() }); LS.set('reviews', mine.slice(0, 5));
    addNotif('review', `Nova avaliação ${stars} estrela${stars > 1 ? 's' : ''}`, `${n}: “${f.elements.msg.value.trim().slice(0, 70)}”`);
    f.elements.msg.value = ''; f.elements.msg.closest('.field').classList.remove('is-ok'); cat = 'all'; $$('#tchips .chip').forEach((x, i) => x.classList.toggle('is-on', i === 0)); draw();
    toast('Obrigada pelo depoimento!', 'Ele fica só neste navegador (demonstração).', 'ok'); g.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  draw();
};

/* ---- A clínica ---- */
PAGES.sobre = () => {
  $('#team').innerHTML = PROFS.map((p, i) => `<article class="member" data-reveal style="--d:${i * .08}s"><div class="member__pic"><b>${p.ini}</b>${arc('', '#DDA47F', 1.1)}</div><small>${p.esp}</small><h4>${p.nome}</h4><p>${p.bio}</p></article>`).join('');
};

/* ---- Contato ---- */
PAGES.contato = () => {
  const f = $('#cform2'), u = auth.user(); if (u) { f.elements.nome.value = u.nome; f.elements.email.value = u.email; }
  f.addEventListener('submit', e => {
    e.preventDefault(); if (!validate(f, { nome: R.nome, email: R.email, tel: R.tel, msg: R.msg })) { toast('Confira os campos destacados', '', 'err'); return; }
    const as = f.elements.assunto.value, cs = LS.get('contacts', []);
    cs.unshift({ nome: f.elements.nome.value.trim(), as, at: new Date().toISOString() }); LS.set('contacts', cs.slice(0, 10));
    addNotif('contact', 'Nova mensagem no formulário', `${f.elements.nome.value.trim().split(' ')[0]} · ${as}.`);
    f.elements.msg.value = ''; $$('.field', f).forEach(x => x.classList.remove('is-ok'));
    toast('Mensagem registrada (simulação)', 'Nada foi enviado à clínica. No site real, a recepção responderia.', 'ok');
  });
};

/* ---- Agenda ---- */
PAGES.agenda = () => {
  const n0 = spNow(), today = new Date(n0.getFullYear(), n0.getMonth(), n0.getDate()), maxD = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 75);
  const st = { serv: sv(Q.get('serv')) ? Q.get('serv') : null, prof: 'any', date: null, min: null, vm: new Date(today.getFullYear(), today.getMonth(), 1), done: null };
  if (DEMO) { st.serv = st.serv || 'implante'; const nf = nextFree('any'); if (nf) { st.date = dk(nf.d); st.min = nf.t; st.vm = new Date(nf.d.getFullYear(), nf.d.getMonth(), 1); } }
  const u = auth.user() || {};
  const box = $('#asteps');
  box.innerHTML = `
    <div class="astep" id="s1"><div class="astep__h"><span>1</span><h3>Qual tratamento?</h3></div><div class="pick" id="pServ"></div></div>
    <div class="astep" id="s2"><div class="astep__h"><span>2</span><h3>Com quem?</h3></div><div class="pick profs" id="pProf"></div></div>
    <div class="astep" id="s3"><div class="astep__h"><span>3</span><h3>Escolha o dia</h3></div>
      <div class="cal"><div class="cal__head"><b id="calM"></b><div class="cal__nav"><button type="button" id="calP" aria-label="Mês anterior">${ic('arrowL')}</button><button type="button" id="calN" aria-label="Próximo mês">${ic('arrow')}</button></div></div>
      <div class="cal__grid" id="calG"></div></div></div>
    <div class="astep" id="s4"><div class="astep__h"><span>4</span><h3>Escolha o horário</h3></div><div id="slots"></div></div>
    <div class="astep" id="s5"><div class="astep__h"><span>5</span><h3>Seus dados</h3></div>
      <form id="aform" novalidate><div class="row2"><div class="field"><label for="an">Nome completo</label><input class="inp" id="an" name="nome" autocomplete="name" value="${esc(u.nome || '')}"><span class="err"></span></div>
      <div class="field"><label for="ae">E-mail</label><input class="inp" id="ae" name="email" type="email" autocomplete="email" value="${esc(u.email || '')}"><span class="err"></span></div></div>
      <div class="field"><label for="at">WhatsApp (opcional)</label><input class="inp" id="at" name="tel" inputmode="tel" placeholder="(54) 9 0000-0000"><span class="err"></span></div>
      <div class="field"><label for="ao">Algo que devemos saber? (opcional)</label><textarea class="inp" id="ao" name="obs" rows="3" placeholder="Ex.: tenho medo de anestesia, uso aparelho móvel…"></textarea></div></form></div>`;
  const pServ = $('#pServ'), pProf = $('#pProf');
  pServ.innerHTML = SERV.map(s => `<label><input type="radio" name="serv" value="${s.id}" ${s.id === st.serv ? 'checked' : ''}><b>${s.nome}</b><small>${s.dur} min · a partir de ${brl(s.preco)}</small></label>`).join('');
  const drawProfs = () => {
    const s = sv(st.serv), list = s ? PROFS.filter(p => p.cats.includes(s.cat)) : PROFS;
    if (st.prof !== 'any' && !list.some(p => p.id === st.prof)) st.prof = 'any';
    pProf.innerHTML = `<label><input type="radio" name="prof" value="any" ${st.prof === 'any' ? 'checked' : ''}><span class="av av--copper">${ic('spark').replace('<svg', '<svg style="width:18px;height:18px"')}</span><span><b>Sem preferência</b><small>Mais horários livres</small></span></label>`
      + list.map(p => `<label><input type="radio" name="prof" value="${p.id}" ${st.prof === p.id ? 'checked' : ''}><span class="av">${p.ini}</span><span><b>${p.nome}</b><small>${p.esp}</small></span></label>`).join('');
  };
  const drawCal = () => {
    const y = st.vm.getFullYear(), m = st.vm.getMonth(), days = new Date(y, m + 1, 0).getDate(), lead = st.vm.getDay();
    { const m = st.vm.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); $('#calM').textContent = m.charAt(0).toUpperCase() + m.slice(1); }
    $('#calP').disabled = y === today.getFullYear() && m === today.getMonth();
    $('#calN').disabled = y === maxD.getFullYear() && m === maxD.getMonth();
    let h = WDS.map(d => `<div class="cal__dow">${d}</div>`).join('') + '<span class="day day--pad"></span>'.repeat(lead);
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d), key = dk(date), past = date < today || date > maxD, cl = closedDate(date);
      const free = past || cl ? 0 : freeSlots(date, st.prof).filter(s => !s.busy).length;
      const lab = past ? '' : cl ? (HOURS[date.getDay()] ? 'feriado' : '') : free ? `${free}<span class="dl"> livres</span>` : key === dk(today) ? 'encerrado' : 'lotado';
      h += `<button type="button" class="day ${key === dk(today) ? 'is-today' : ''} ${key === st.date ? 'is-sel' : ''}" data-k="${key}" ${past || cl || !free ? 'disabled' : ''} aria-label="${fmtLong(date)}${lab ? ', ' + lab.replace(/<[^>]+>/g, '') : ''}">${d}<small>${lab}</small></button>`;
    }
    $('#calG').innerHTML = h;
  };
  const drawSlots = () => {
    const el = $('#slots');
    if (!st.date) { el.innerHTML = '<p class="muted">Escolha um dia no calendário para ver os horários.</p>'; return; }
    const list = freeSlots(fromKey(st.date), st.prof);
    if (st.min != null && list.find(s => s.t === st.min)?.busy) st.min = null;
    el.innerHTML = [0, 1].map(p => { const g = list.filter(s => s.per === p); return g.length ? `<p class="slots__lbl">${p ? 'Tarde' : 'Manhã'}</p><div class="slots">${g.map(s => `<button type="button" class="slot ${s.t === st.min ? 'is-sel' : ''}" data-t="${s.t}" ${s.busy ? 'disabled aria-label="' + hm(s.t) + ' ocupado"' : ''}>${hm(s.t)}</button>`).join('')}</div>` : ''; }).join('');
  };
  const lock = () => { $('#s3').classList.toggle('is-locked', !st.serv); $('#s4').classList.toggle('is-locked', !st.date); $('#s5').classList.toggle('is-locked', st.min == null); };
  const assignProf = () => { if (st.prof !== 'any') return st.prof; const s = sv(st.serv), list = PROFS.filter(p => p.cats.includes(s.cat)); return list.find(p => !isBusy(st.date, st.min, p.id))?.id || list[0].id; };
  const drawSum = () => {
    const sum = $('#summary');
    if (st.done) {
      const b = st.done, s = sv(b.serv), p = pf(b.prof), d = fromKey(b.data);
      sum.innerHTML = `<div class="receipt dark done" data-reveal="fade">${arc('', '#DDA47F', 1)}<div class="done__ic">${ic('check')}</div><h3>Agendamento confirmado</h3>
        <p class="muted" style="margin-top:8px">${s.nome} com ${p.nome}<br>${fmtLong(d)} às ${hm(b.min)}</p>
        <div class="done__acts"><a class="gbtn" id="gcalLink" href="${gcalUrl(bookingEvent(b))}" target="_blank" rel="noopener">${GLOGO}Adicionar ao Google Agenda</a>
        <button class="btn btn--ghost" type="button" id="icsBtn">${ic('down')}Baixar arquivo .ics</button>
        <a class="btn btn--cream" href="${demoHref('painel.html?v=paciente')}">Ver na minha área${ic('arrow', 'go')}</a>
        <button class="link" type="button" id="again" style="justify-self:center;color:var(--cream);margin-top:6px">Fazer outro agendamento</button></div>
        <p class="note">Simulação: a clínica não recebe este pedido e nenhum horário real é reservado.</p></div>`;
      $('#icsBtn').addEventListener('click', () => { downloadIcs([bookingEvent(b)]); toast('Arquivo .ics gerado', 'Abra para adicionar em qualquer agenda.', 'ok'); });
      $('#again').addEventListener('click', () => { st.done = null; st.min = null; draw(); scrollTo({ top: 0, behavior: 'smooth' }); });
      $$('.arcsvg', sum).forEach(a => a.classList.add('is-in'));
      return;
    }
    const s = sv(st.serv), p = st.prof === 'any' ? null : pf(st.prof), d = st.date ? fromKey(st.date) : null, ready = s && d && st.min != null;
    const row = (a, b) => `<div class="receipt__row"><span>${a}</span><b>${b || '<span style="opacity:.45">a escolher</span>'}</b></div>`;
    sum.innerHTML = `<div class="receipt dark">${arc('', '#DDA47F', 1)}<span class="eyebrow">Resumo</span><h3 style="margin-top:10px">Sua consulta</h3>
      <div class="receipt__rows">${row('Tratamento', s?.nome)}${row('Profissional', s ? (p ? p.nome : 'Sem preferência') : '')}${row('Data', d ? fmtDay(d) : '')}${row('Horário', st.min != null ? hm(st.min) : '')}${row('Duração', s ? s.dur + ' min' : '')}</div>
      <small class="muted">${s ? 'Valor de referência' : ''}</small><div class="receipt__total" style="font-size:44px">${s ? 'a partir de ' + brl(s.preco) : '—'}</div>
      <button class="btn btn--copper btn--block" type="button" id="confirm" ${ready ? '' : 'disabled'}>${ic('check')}Confirmar agendamento</button>
      <p class="note">${ready ? 'Confira seus dados ao lado antes de confirmar.' : 'Complete as etapas para confirmar.'} Valores e disponibilidade fictícios.</p></div>`;
    $$('.arcsvg', sum).forEach(a => a.classList.add('is-in'));
    $('#confirm')?.addEventListener('click', confirm);
  };
  const confirm = () => {
    const f = $('#aform');
    if (!validate(f, { nome: R.nome, email: R.email, tel: R.tel })) { toast('Faltam seus dados', 'Preencha nome e e-mail na etapa 5.', 'err'); $('#s5').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const b = { id: Date.now().toString(36), serv: st.serv, prof: assignProf(), data: st.date, min: st.min, nome: f.elements.nome.value.trim(), email: f.elements.email.value.trim(), tel: f.elements.tel.value.trim(), obs: f.elements.obs.value.trim(), criado: new Date().toISOString() };
    const all = bookings(); all.push(b); LS.set('bookings', all);
    addNotif('booking', 'Novo agendamento pelo site', `${b.nome.split(' ')[0]} marcou ${sv(b.serv).nome} para ${fmtDay(fromKey(b.data))} às ${hm(b.min)}.`);
    st.done = b; drawSum(); toast('Agendamento confirmado!', 'Adicione ao Google Agenda para não esquecer.', 'ok');
    if (innerWidth < 1000) $('#summary').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const draw = () => { drawProfs(); drawCal(); drawSlots(); lock(); drawSum(); };
  pServ.addEventListener('change', e => { st.serv = e.target.value; drawProfs(); drawCal(); drawSlots(); lock(); drawSum(); if (innerWidth < 1000) $('#s2').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  pProf.addEventListener('change', e => { st.prof = e.target.value; drawCal(); drawSlots(); lock(); drawSum(); });
  $('#calP').addEventListener('click', () => { st.vm = new Date(st.vm.getFullYear(), st.vm.getMonth() - 1, 1); drawCal(); });
  $('#calN').addEventListener('click', () => { st.vm = new Date(st.vm.getFullYear(), st.vm.getMonth() + 1, 1); drawCal(); });
  $('#calG').addEventListener('click', e => { const b = e.target.closest('.day'); if (!b || b.disabled) return; st.date = b.dataset.k; st.min = null; drawCal(); drawSlots(); lock(); drawSum(); });
  $('#slots').addEventListener('click', e => { const b = e.target.closest('.slot'); if (!b || b.disabled) return; st.min = +b.dataset.t; drawSlots(); lock(); drawSum(); });
  $('#aform').addEventListener('input', e => e.target.closest('.field')?.classList.remove('has-err'));
  draw();
};

/* ---- Painel (dono e paciente) ---- */
const TODAY_SEED = [[510, 'Cláudia R.', 'avaliacao', 'hb', 'ok'], [555, 'Marcos A.', 'manutencao', 'cv', 'ok'], [600, 'Luana P.', 'implante', 'hb', 'wait'], [645, 'Gabriel F.', 'clinico', 'rm', 'ok'], [810, 'Sônia L.', 'facetas', 'jt', 'ok'], [900, 'Diego B.', 'endodontia', 'rm', 'wait'], [990, 'Aline C.', 'avaliacao', 'hb', 'new'], [1080, 'Paulo Z.', 'manutencao', 'cv', 'ok']];
const STLAB = { ok: 'Confirmado', wait: 'Aguardando', new: 'Novo · site', done: 'Atendido' };
PAGES.painel = () => {
  const v = Q.get('v') === 'paciente' ? 'paciente' : 'dono', u = auth.user() || { nome: 'Paciente', email: '' };
  $$('#ptabs a').forEach(a => a.classList.toggle('is-on', a.dataset.v === v));
  $('#pEye').textContent = v === 'dono' ? 'Painel · visão do dono' : 'Painel · área do paciente';
  const hr = spNow().getHours(), hi = hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite';
  $('#pTitle').innerHTML = v === 'dono' ? `${hi}, <em>equipe Ortoclin</em>` : `${hi}, <em>${esc(u.nome.split(' ')[0])}</em>`;
  $('#pLead').textContent = v === 'dono' ? 'Agenda do dia, avisos do site e integração com o Google Agenda. Dados fictícios para demonstração.' : 'Suas consultas, seu plano de tratamento e documentos em um só lugar. Dados fictícios para demonstração.';
  (v === 'dono' ? painelDono : painelPaciente)(u);
};
function dayAgenda() {
  const n = spNow(); let d = new Date(n.getFullYear(), n.getMonth(), n.getDate()), i = 0;
  while (closedDate(d) && i < 7) { d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); i++; }
  const key = dk(d), slots = daySlots(d).map(s => s.t), isToday = key === dk(n), nowM = n.getHours() * 60 + n.getMinutes();
  let list = TODAY_SEED.filter(r => slots.includes(r[0])).map(([t, nome, serv, prof, s]) => ({ t, nome, serv, prof, s }));
  bookings().filter(b => b.data === key).forEach(b => { list = list.filter(x => x.t !== b.min); list.push({ t: b.min, nome: b.nome.split(' ')[0] + ' (você)', serv: b.serv, prof: b.prof, s: 'new' }); });
  list.sort((a, b) => a.t - b.t).forEach(r => { if (isToday && r.t + 45 <= nowM) r.s = 'done'; });
  return { d, key, list, isToday };
}
function painelDono() {
  const ag = dayAgenda(), g = LS.get('gcal', { on: false, opts: [1, 1, 0] });
  const host = $('#pview');
  host.innerHTML = `
    <div class="kpis">
      <div class="kpi" data-reveal><small>Consultas ${ag.isToday ? 'hoje' : 'no próximo dia'}</small><b>${ag.list.length}</b><em>${(() => { const c = s => ag.list.filter(r => r.s === s).length, d = c('done'), o = c('ok'); return d === ag.list.length ? `${d} já atendidas` : `${o} confirmadas${d ? ` · ${d} atendidas` : ''}`; })()}</em></div>
      <div class="kpi" data-reveal style="--d:.06s"><small>Novos pacientes no mês</small><b>23</b><em>+18% vs. mês anterior</em></div>
      <div class="kpi" data-reveal style="--d:.12s"><small>Taxa de comparecimento</small><b>94%</b><em>com lembrete automático</em></div>
      <div class="kpi" data-reveal style="--d:.18s"><small>Orçamentos em aberto</small><b>R$ 48 mil</b><em>12 aguardando retorno</em></div>
    </div>
    <div class="dash"><div>
      <div class="card" data-reveal><div class="card__h"><div><h3>Agenda ${ag.isToday ? 'de hoje' : 'de ' + WD[ag.d.getDay()]}</h3><small>${fmtLong(ag.d)}</small></div><button class="btn btn--ghost btn--sm" type="button" id="expIcs">${ic('down')}Exportar dia (.ics)</button></div>
        <div>${ag.list.map(r => `<div class="tl__row"><time>${hm(r.t)}</time><div><b>${esc(r.nome)}</b><small>${sv(r.serv).nome} · ${pf(r.prof).nome}</small></div><div style="display:flex;gap:8px;align-items:center"><span class="status ${r.s}">${STLAB[r.s]}</span><a class="iconbtn" href="${gcalUrl({ title: `${sv(r.serv).nome} · ${r.nome}`, key: ag.key, min: r.t, dur: sv(r.serv).dur, details: `Paciente fictício: ${r.nome}\nProfissional: ${pf(r.prof).nome}` })}" target="_blank" rel="noopener" title="Abrir no Google Agenda" aria-label="Abrir ${esc(r.nome)} no Google Agenda">${ic('cal')}</a></div></div>`).join('')}</div></div>
      <div class="gcal" data-reveal id="gcal"></div>
      <div class="card" data-reveal><div class="card__h"><h3>Mais procurados no site</h3><small>últimos 30 dias</small></div>
        <div class="bars">${[['Implantes', 38], ['Aparelhos', 24], ['Facetas', 16], ['Clínico geral', 14], ['Clareamento', 8]].map(([a, p]) => `<div class="bar"><span>${a}</span><div><i style="width:${p / 38 * 100}%"></i></div><span>${p}%</span></div>`).join('')}</div></div>
    </div><div>
      <div class="card" data-reveal><div class="card__h"><h3>Notificações</h3><div style="display:flex;gap:8px;align-items:center"><span class="bell">${ic('bell')}<i id="nCount">0</i></span><button class="btn btn--ghost btn--sm" type="button" id="nRead">Marcar como lidas</button></div></div>
        <div class="notifs" id="nList"></div><button class="btn btn--ghost btn--sm btn--block" type="button" id="nSim" style="margin-top:12px">${ic('plus')}Simular novo aviso</button></div>
      <div class="card" data-reveal><div class="card__h"><h3>Contatos recentes</h3><small>formulário e conversa</small></div>
        <table class="leads"><thead><tr><th>Nome</th><th>Interesse</th><th>Status</th></tr></thead><tbody>${[...LS.get('contacts', []).slice(0, 2).map(c => [c.nome.split(' ')[0] + ' (você)', c.as, 'new']), ['Roberto S.', 'Protocolo', 'new'], ['Tatiane S.', 'Facetas', 'wait'], ['Igor F.', 'Implante', 'ok'], ['Carla D.', 'Aparelho', 'ok']].slice(0, 5).map(([a, b, s]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td><span class="status ${s}">${{ new: 'Novo', wait: 'Retornar', ok: 'Agendou' }[s]}</span></td></tr>`).join('')}</tbody></table></div>
    </div></div>`;
  $('#expIcs').addEventListener('click', () => { downloadIcs(ag.list.map(r => ({ title: `${sv(r.serv).nome} · ${r.nome}`, key: ag.key, min: r.t, dur: sv(r.serv).dur, details: `Paciente fictício: ${r.nome}` })), `ortoclin-agenda-${ag.key}.ics`); toast('Agenda do dia exportada', `${ag.list.length} eventos no arquivo .ics.`, 'ok'); });
  const drawG = () => {
    const g = LS.get('gcal', { on: false, opts: [1, 1, 0] }), pn = notifs().slice(0, 3), t = spNow();
    $('#gcal').innerHTML = `${arc('gcal__arc', '#DDA47F', .8)}<div style="position:relative"><span class="gstat ${g.on ? 'is-on' : ''}"><i></i>${g.on ? 'Conectado (demonstração)' : 'Não conectado'}</span>
      <h3>${g.on ? 'Google Agenda sincronizado' : 'Conecte o Google Agenda da clínica'}</h3>
      <p>${g.on ? 'Cada agendamento feito no site vira evento na agenda da recepção, com lembrete para o paciente.' : 'Os agendamentos do site entram direto na agenda da recepção e no celular do dono, sem digitar nada.'}</p>
      <div class="toggles">${['Criar evento a cada novo agendamento', 'Lembrete ao paciente 24 h antes', 'Bloquear horários ocupados da agenda pessoal'].map((l, i) => `<div class="tog"><span>${l}</span><button class="switch ${g.on && g.opts[i] ? 'is-on' : ''}" type="button" data-i="${i}" ${g.on ? '' : 'disabled'} aria-label="${l}" aria-pressed="${!!(g.on && g.opts[i])}"></button></div>`).join('')}</div>
      ${g.on ? `<button class="btn btn--ghost btn--sm" type="button" id="gOff">Desconectar</button>` : `<button class="gbtn" type="button" id="gOn" style="display:inline-flex">${GLOGO}Conectar Google Agenda</button>`}</div>
      <div class="phone" aria-hidden="true"><div class="phone__time">${pad(t.getHours())}:${pad(t.getMinutes())}</div><div class="phone__date">${fmtLong(t)}</div>
      ${pn.map(x => `<div class="pn"><header>${g.on && x.k === 'booking' ? GLOGO.replace('<svg', '<svg style="width:13px;height:13px"') + 'Google Agenda' : '<img src="img/favicon.png" alt="" style="width:14px;height:14px;border-radius:4px">Ortoclin Painel'}<em>${relTime(x.at)}</em></header><b>${esc(x.ti)}</b>${esc(x.tx)}</div>`).join('')}</div>`;
    $$('#gcal .arcsvg').forEach(a => a.classList.add('is-in'));
    $('#gOn')?.addEventListener('click', oauth);
    $('#gOff')?.addEventListener('click', () => { LS.set('gcal', { on: false, opts: g.opts }); drawG(); toast('Google Agenda desconectado'); });
    $$('#gcal .switch').forEach(s => s.addEventListener('click', () => { const gg = LS.get('gcal', g); gg.opts[+s.dataset.i] = gg.opts[+s.dataset.i] ? 0 : 1; LS.set('gcal', gg); drawG(); }));
  };
  const oauth = () => {
    const { el, close } = modal(`<div class="modal__pad" style="text-align:center"><div style="width:52px;margin:0 auto 14px">${GLOGO}</div><h3 class="h3">Fazer login com o Google</h3><p class="muted" style="margin:8px 0 18px">O <b>Painel Ortoclin</b> quer acessar sua Conta do Google</p>
      <div style="text-align:left;border:1px solid var(--line);border-radius:16px;padding:16px;display:grid;gap:12px;font-size:14.5px">${['Ver e editar eventos em todas as suas agendas', 'Criar lembretes para os pacientes'].map(l => `<div style="display:flex;gap:10px">${ic('check').replace('<svg', '<svg style="width:18px;height:18px;color:#1a73e8;flex:none"')}<span>${l}</span></div>`).join('')}</div>
      <p class="note" style="margin:14px 0 20px">Demonstração: nenhuma conta Google é acessada e nada sai deste navegador.</p>
      <div style="display:flex;gap:10px;justify-content:center"><button class="btn btn--ghost" type="button" data-x>Cancelar</button><button class="btn btn--navy" type="button" id="gAllow">Permitir</button></div></div>`);
    $('[data-x]', el).addEventListener('click', close);
    $('#gAllow', el).addEventListener('click', () => { const b = $('#gAllow', el); b.disabled = true; b.textContent = 'Conectando…'; setTimeout(() => { LS.set('gcal', { on: true, opts: [1, 1, 0], at: new Date().toISOString() }); addNotif('gcal', 'Google Agenda conectado', `${ag.list.length} consultas sincronizadas com a agenda da recepção.`); close(); drawG(); drawN(); toast('Google Agenda conectado', 'Integração simulada para demonstração.', 'ok'); }, 900); });
  };
  const drawN = () => {
    const n = notifs(); $('#nCount').textContent = n.filter(x => x.nw).length; $('#nCount').style.display = n.some(x => x.nw) ? '' : 'none';
    $('#nList').innerHTML = n.slice(0, 12).map(x => `<div class="notif ${x.nw ? 'is-new' : ''}"><span class="ic">${ic(NKIND[x.k]?.[0] || 'bell')}</span><div><b>${esc(x.ti)}</b><p>${esc(x.tx)}</p><time>${relTime(x.at)} · ${NKIND[x.k]?.[1] || 'Aviso'}</time></div></div>`).join('');
  };
  const live = () => {
    const pool = [
      () => ['booking', 'Novo agendamento pelo site', `${rnd(NAMES)} marcou ${rnd(['Avaliação inicial', 'Clareamento dental', 'Implante dentário', 'Manutenção de aparelho'])} pela agenda online.`],
      () => ['contact', 'Nova mensagem no formulário', `${rnd(NAMES)} perguntou sobre ${rnd(['facetas', 'implantes', 'aparelho', 'clareamento', 'protocolo'])}.`],
      () => ['confirm', 'Consulta confirmada', `${rnd(NAMES)} confirmou presença pelo lembrete automático.`],
      () => ['quote', 'Orçamento salvo no simulador', `${rnd(['Implante dentário · 1 dente', 'Facetas · 6 dentes', 'Protocolo · 1 arcada', 'Prótese fixa · 3 elementos'])}.`]
    ];
    const [k, ti, tx] = rnd(pool)(); addNotif(k, ti, tx); drawN(); drawG(); toast(ti, tx);
  };
  $('#nRead').addEventListener('click', () => { LS.set('notifs', notifs().map(x => ({ ...x, nw: 0 }))); drawN(); toast('Tudo lido'); });
  $('#nSim').addEventListener('click', live);
  drawG(); drawN();
  if (!DEMO) setInterval(live, 25000);
}
function painelPaciente(u) {
  const n = spNow(), mine = bookings().filter(b => fromKey(b.data) >= new Date(n.getFullYear(), n.getMonth(), n.getDate())).sort((a, b) => (a.data + pad(a.min)).localeCompare(b.data + pad(b.min)));
  let next = mine[0], fict = false;
  if (!next) { const nf = nextFree('hb'); let d = nf ? nf.d : n; for (let i = 0; i < 3 || closedDate(d); i++) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); const t = daySlots(d)[1]?.t || 555; next = { serv: 'implante', prof: 'hb', data: dk(d), min: t }; fict = true; }
  const s = sv(next.serv), p = pf(next.prof), d = fromKey(next.data), qs = LS.get('quotes', []);
  const coroa = new Date(n.getFullYear(), n.getMonth() + 2, 1);
  const hist = [...bookings().filter(b => !mine.includes(b)).map(b => [b.data, sv(b.serv).nome, 'Agendado pelo site']), [dk(new Date(n.getFullYear(), n.getMonth() - 3, 9)), 'Cirurgia do implante (dente 36)', 'Dra. Helena Bertolin'], [dk(new Date(n.getFullYear(), n.getMonth() - 4, 2)), 'Tomografia e planejamento', 'Dra. Helena Bertolin'], [dk(new Date(n.getFullYear(), n.getMonth() - 4, 18 > 28 ? 1 : 18)), 'Avaliação inicial', 'Dra. Helena Bertolin']];
  const care = LS.get('care', [1, 0, 0]);
  $('#pview').innerHTML = `
    <div class="dash" style="margin-top:30px"><div>
      <div class="next" data-reveal>${arc('', '#DDA47F', 1)}<span class="eyebrow">Sua próxima consulta${fict ? ' · exemplo' : ''}</span><h3>${s.nome}</h3><p>${fmtLong(d)} às ${hm(next.min)} · ${p.nome}</p><p style="font-size:14px;margin-top:6px">${CL.end}</p>
        <div class="next__acts"><a class="gbtn" href="${gcalUrl(bookingEvent(next))}" target="_blank" rel="noopener">${GLOGO}Adicionar ao Google Agenda</a><button class="btn btn--ghost btn--sm" type="button" id="nIcs">${ic('down')}.ics</button><a class="btn btn--ghost btn--sm" href="agenda.html?serv=${next.serv}">Remarcar</a>${fict ? '' : `<button class="btn btn--ghost btn--sm" type="button" id="nCancel">Cancelar</button>`}</div></div>
      <div class="card" data-reveal><div class="card__h"><div><h3>Plano de tratamento</h3><small>Implante unitário · dente 36 (exemplo)</small></div><span class="status wait">Etapa 5 de 6</span></div>
        <div class="plan">${STEPS.map((x, i) => `<div class="${i < 4 ? 'is-done' : i === 4 ? 'is-now' : ''}"><i></i>${x.t}</div>`).join('')}</div>
        <p class="muted" style="margin-top:16px;font-size:15px">Agora é a fase de <b style="color:var(--ink)">osseointegração</b>: o osso está se unindo ao implante. Próxima etapa prevista: coroa definitiva em ${coroa.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}.</p></div>
      <div class="card" data-reveal><div class="card__h"><h3>Histórico</h3><small>${hist.length} registros</small></div>
        ${hist.map(([k, a, b]) => `<div class="tl__row" style="grid-template-columns:86px 1fr"><time>${fmtDay(fromKey(k)).split(', ')[1]}/${String(fromKey(k).getFullYear()).slice(2)}</time><div><b>${esc(a)}</b><small>${esc(b)}</small></div></div>`).join('')}</div>
    </div><div>
      <div class="card" data-reveal><div class="card__h"><h3>Cuidados desta semana</h3><small>marque o que já fez</small></div>
        ${['Escovar com escova macia ao redor do implante', 'Usar fio dental ou escova interdental à noite', 'Evitar alimentos muito duros do lado do implante'].map((l, i) => `<div class="tog" style="color:var(--ink);padding:10px 0;border-bottom:1px solid var(--line)"><span>${l}</span><button class="switch ${care[i] ? 'is-on' : ''}" type="button" data-c="${i}" aria-pressed="${!!care[i]}" aria-label="${l}" style="background:${care[i] ? '' : 'var(--sand2)'}"></button></div>`).join('')}</div>
      <div class="card" data-reveal><div class="card__h"><h3>Documentos</h3><small>arquivos de exemplo</small></div>
        ${['Plano de tratamento.pdf', 'Tomografia · laudo.pdf', 'Orientações pós-cirurgia.pdf', 'Recibo · parcela 3 de 12.pdf'].map(dn => `<div class="doc"><span><i>${ic('file')}</i>${dn}</span><button class="iconbtn" type="button" data-doc="${dn}" aria-label="Baixar ${dn}">${ic('down')}</button></div>`).join('')}</div>
      ${qs.length ? `<div class="card" data-reveal><div class="card__h"><h3>Orçamentos salvos</h3><a class="link" href="orcamento.html">Novo</a></div>${qs.slice(0, 3).map(q => `<div class="doc"><span><i>${ic('chart')}</i><span style="display:block">${sv(q.t).nome}<small style="display:block;color:var(--mut);font-weight:500">${brl(q.tot)} · ${q.par}</small></span></span></div>`).join('')}</div>` : ''}
      <div class="card" data-reveal style="background:var(--sand)"><div class="card__h"><h3>Precisa falar com a clínica?</h3></div><p class="muted" style="font-size:15px;margin-bottom:14px">A recepção responde dúvidas sobre o tratamento e remarcações.</p><button class="btn btn--navy btn--sm" type="button" data-chat>${ic('chat')}Abrir conversa (simulada)</button></div>
    </div></div>`;
  $('#nIcs').addEventListener('click', () => { downloadIcs([bookingEvent(next)]); toast('Arquivo .ics gerado', '', 'ok'); });
  $('#nCancel')?.addEventListener('click', () => { LS.set('bookings', bookings().filter(b => b.id !== next.id)); addNotif('cancel', 'Consulta cancelada pelo paciente', `${u.nome.split(' ')[0]} cancelou ${s.nome} de ${fmtDay(d)}.`); toast('Consulta cancelada (simulação)', 'O horário volta a ficar livre na agenda.'); PAGES.painel(); reveal(); bindCommon(); });
  $$('[data-c]').forEach(b => b.addEventListener('click', () => { const c = LS.get('care', [1, 0, 0]); c[+b.dataset.c] = c[+b.dataset.c] ? 0 : 1; LS.set('care', c); b.classList.toggle('is-on'); b.style.background = c[+b.dataset.c] ? '' : 'var(--sand2)'; b.setAttribute('aria-pressed', !!c[+b.dataset.c]); if (c.every(Boolean)) toast('Muito bem!', 'Todos os cuidados da semana em dia.', 'ok'); }));
  $$('[data-doc]').forEach(b => b.addEventListener('click', () => toast('Documento de exemplo', `“${b.dataset.doc}” não existe de verdade nesta demonstração.`)));
}

/* ---------- Início ---------- */
function boot() {
  renderNav(); renderFoot();
  try { PAGES[PAGE]?.(); } catch (e) { console.error(e); }
  reveal(); bindCommon();
  $$('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
