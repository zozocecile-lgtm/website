"use strict";
{
  const loadSig = () => { try { const f = new FontFace('Mrs Saint Delafield', 'url(signature.woff2)'); f.load().then(ff => document.fonts.add(ff)).catch(() => {}); } catch (e) {} };
  const lateSig = () => setTimeout(loadSig, 1200);
  if (document.readyState === 'complete') lateSig(); else addEventListener('load', lateSig);

  const EN = {"Aller au contenu": "Skip to content", "À propos": "About", "Tarifs": "Prices", "Réalisations": "Work", "Réserver": "Book", "Nail artist à Lambesc": "Nail artist in Lambesc", "RÉSERVER SUR INSTAGRAM": "BOOK ON INSTAGRAM", "Voir les tarifs": "See prices", "Défiler": "Scroll", "Hey, ici Majestic Claws.": "Hey, Majestic Claws here.", "Tarifs.": "Prices.", "Nail artist à Lambesc, spécialisée dans le <mark>nail art en 3D et chrome</mark>.": "Nail artist in Lambesc, specialising in <mark>3D and chrome nail art</mark>.", "Je travaille uniquement en Gel X.": "I work exclusively with Gel X.", "Tarifs, réservation, acompte : les réponses aux questions qu'on me pose le plus.": "Prices, booking, deposit: answers to the questions I get asked most.", "Tu viens avec une idée ou une photo, on fait ton set ensemble.": "Bring an idea or a photo, and we'll do your set together.", "Je reçois uniquement sur rendez-vous, entre Aix-en-Provence et Salon-de-Provence. Et pour celles qui veulent leur set à la maison, je fais aussi des press-on à poser chez toi.": "By appointment only, between Aix-en-Provence and Salon-de-Provence. And if you'd rather do it at home, I also make press-ons you can apply yourself.", "Quatre niveaux de pose, un prix fixe pour chacun.": "Four levels, one fixed price for each.", "Pose simple": "Simple set", "Nail art niv 1": "Nail art level 1", "Nail art niv 2": "Nail art level 2", "Réserver cette pose": "Book this set", "Dépose": "Removal", "Étudiant": "Students", "+10 € avec une pose, 15 € seule. Je ne réalise pas de dépose extérieure.": "+€10 with a new set, €15 on its own. I don't remove sets done elsewhere.", "-10 € sur les prestations de plus de 40 €, sur présentation d'une carte étudiante ou d'un certificat de scolarité.": "-€10 on services over €40, with a student card or a school enrolment certificate.", "20 € en pose simple, 30 € en nail art niv 1, 40 € en nail art niv 2, hors frais de port. <a class=\"tlink\" href=\"https://ig.me/m/majesticclaws\" target=\"_blank\" rel=\"noopener noreferrer\">Commander</a>": "€20 simple set, €30 nail art level 1, €40 nail art level 2, shipping not included. <a class=\"tlink\" href=\"https://ig.me/m/majesticclaws\" target=\"_blank\" rel=\"noopener noreferrer\">Order</a>", "Réalisations.": "Work.", "Chrome, 3D, french, nail art sur chaque ongle : un aperçu de ce qui sort de la table.": "Chrome, 3D, French tips, nail art on every nail: a glimpse of what comes off the table.", "Toutes les réalisations sont publiées sur Instagram.": "All my work is posted on Instagram.", "Combien coûte une pose d'ongles chez Majestic Claws ?": "How much does a nail set cost at Majestic Claws?", "La pose simple est à 30 €, le nail art niveau 1 à 40 €, le nail art niveau 2 à 50 € et le freestyle à 60 €. La dépose seule coûte 15 € et une dépose suivie d'une pose ajoute 10 € au prix de la pose.": "A simple set is €30, nail art level 1 €40, nail art level 2 €50 and freestyle €60. Removal on its own is €15, and removal followed by a new set adds €10 to the price of the set.", "Où se trouve Majestic Claws ?": "Where is Majestic Claws?", "À Lambesc (13410), entre Aix-en-Provence et Salon-de-Provence, facile d'accès depuis Rognes, Saint-Cannat, Pélissanne ou La Roque-d'Anthéron. Je reçois uniquement sur rendez-vous et l'adresse exacte est envoyée la veille du rendez-vous.": "In Lambesc (13410), between Aix-en-Provence and Salon-de-Provence, easy to reach from Rognes, Saint-Cannat, Pélissanne or La Roque-d'Anthéron. By appointment only; the exact address is sent the day before your appointment.", "Comment réserver un rendez-vous ?": "How do I book an appointment?", "Sur l'agenda en ligne, ou par message privé sur Instagram (@majesticclaws) avec la pose souhaitée, le créneau, ton prénom et s'il y a une dépose. Le rendez-vous est validé à réception de l'acompte de 15 €.": "On the online calendar, or by private message on Instagram (@majesticclaws) with the set you want, the time slot, your first name and whether you need a removal. Your appointment is confirmed once the €15 deposit is received.", "Que se passe-t-il si j'annule mon rendez-vous ?": "What happens if I cancel my appointment?", "Si tu annules ou reportes ton rendez-vous moins de 48 heures à l'avance, l'acompte est définitivement conservé. En cas de force majeure (accident de voiture, hospitalisation d'urgence), un justificatif officiel te sera demandé pour obtenir le remboursement ou le report de ton acompte. Si l'annulation est de mon fait à moins de 48 heures, ton acompte t'est immédiatement et intégralement remboursé.": "If you cancel or reschedule less than 48 hours in advance, the deposit is kept for good. In case of force majeure (car accident, emergency hospitalisation), official proof will be required to get your deposit refunded or carried over. If I cancel less than 48 hours before, your deposit is refunded immediately and in full.", "Y a-t-il un tarif étudiant ?": "Is there a student rate?", "Oui : -10 € sur les prestations de plus de 40 €, sur présentation d'une carte étudiante ou d'un certificat de scolarité.": "Yes: -€10 on services over €40, with a student card or a school enrolment certificate.", "Peux-tu retirer une pose faite dans un autre salon ?": "Can you remove a set done at another salon?", "Non, je ne réalise pas de dépose extérieure.": "No, I don't remove sets done elsewhere.", "Quels moyens de paiement sont acceptés ?": "Which payment methods are accepted?", "Le paiement se fait en espèces ou par Wero.": "Payment is in cash or by Wero.", "Combien coûtent les press-on ?": "How much are press-ons?", "20 € en pose simple, 30 € en nail art niveau 1 et 40 € en nail art niveau 2. Les prix sont indiqués hors frais de port.": "€20 for a simple set, €30 for nail art level 1 and €40 for nail art level 2. Prices do not include shipping.", "Puis-je venir accompagnée ou avec un mineur ?": "Can I bring someone or come with a minor?", "Non. Je n'accepte pas les accompagnateurs, et je n'accepte pas les mineurs.": "No. I don't accept companions, and I don't accept minors.", "Réserve<br>TON CRÉNEAU.": "Book<br>YOUR SLOT.", "Deux façons de réserver à Lambesc, sur rendez-vous.": "Two ways to book in Lambesc, by appointment only.", "Sur l'agenda": "Online calendar", "Choisis directement ton créneau parmi les disponibilités.": "Pick your slot directly from the available times.", "RÉSERVER SUR L'AGENDA": "BOOK ON THE CALENDAR", "Par message Instagram": "Instagram message", "Envoie-moi la pose souhaitée, le créneau, ton prénom, et s'il y a une dépose.": "Send me the set you want, the time slot, your first name, and whether you need a removal.", "Nail artist à Lambesc (13410), Bouches-du-Rhône": "Nail artist in Lambesc (13410), Bouches-du-Rhône, France", "Sur rendez-vous uniquement, adresse envoyée la veille": "By appointment only, address sent the day before", "Questions fréquentes": "FAQ", "Mentions légales": "Legal notice", "Instagram : @majesticclaws": "Instagram: @majesticclaws", "Envoyer un DM": "Send a DM", "Paiement : espèces ou Wero": "Payment: cash or Wero", "© 2026 Majestic Claws. Anti Basic Nail Club. Visuels : gravures et canivets anciens du domaine public.": "© 2026 Majestic Claws. Anti Basic Nail Club. Visuals: antique public domain engravings and paper lace cards.", "<b>Dès 30 €</b>Acompte 15 €": "<b>From €30</b>€15 deposit", "RÉSERVER": "BOOK", "RÉSERVER MON CRÉNEAU": "BOOK MY SLOT"};
  const norm = s => s.replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  const nodes = [];
  document.querySelectorAll('body *:not(script):not(style):not(svg *)').forEach(el => {
    const key = norm(el.innerHTML);
    if (EN[key] !== undefined) nodes.push([el, el.innerHTML, EN[key]]);
  });
  const btns = document.querySelectorAll('.lang button');
  const setLang = lang => {
    nodes.forEach(([el, fr, en]) => { el.innerHTML = lang === 'en' ? en : fr; });
    document.documentElement.lang = lang;
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('mc-lang', lang); } catch (e) {}
  };
  btns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem('mc-lang'); } catch (e) {}
  if (saved === 'en') setLang('en');
  const top = document.getElementById('top');
  const mbar = document.getElementById('mbar');
  const heroObserver = new IntersectionObserver(([e]) => {
    top.classList.toggle('solid', !e.isIntersecting);
    mbar.classList.toggle('show', !e.isIntersecting);
  }, { rootMargin: '-80px 0px 0px 0px' });
  heroObserver.observe(document.getElementById('accueil'));


  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? (document.documentElement.lang === 'en' ? 'Close menu' : 'Fermer le menu') : (document.documentElement.lang === 'en' ? 'Open menu' : 'Ouvrir le menu'));
    document.body.classList.toggle('menu-open', open);
    if (open) menu.querySelector('a').focus();
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  const ring = document.getElementById('ring');
  if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; ring.classList.add('on'); });
    document.addEventListener('mouseleave', () => ring.classList.remove('on'));
    let running = false;
    const loop = () => { x += (tx - x) * .2; y += (ty - y) * .2; ring.style.transform = `translate(${x}px, ${y}px)`; if (Math.abs(tx - x) + Math.abs(ty - y) > .5) requestAnimationFrame(loop); else running = false; };
    addEventListener('mousemove', () => { if (!running) { running = true; requestAnimationFrame(loop); } });
    document.querySelectorAll('a, button, summary, select, input, label').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

}
