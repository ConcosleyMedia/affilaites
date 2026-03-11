"use client";
// @ts-nocheck
import { useState, useEffect, useRef } from "react";

// ===== i18n =====
const LANGS = {
  en: { flag: "🇺🇸", label: "English" },
  es: { flag: "🇪🇸", label: "Español" },
  pt: { flag: "🇧🇷", label: "Português" },
  fr: { flag: "🇫🇷", label: "Français" },
  de: { flag: "🇩🇪", label: "Deutsch" },
  hi: { flag: "🇮🇳", label: "हिन्दी" },
  ar: { flag: "🇸🇦", label: "العربية" },
};

const T = {
  en: {
    nav_apply: "Apply Now",
    badge: "🤝 Creator Partnership Program",
    h1_1: "Monetize your audience.",
    h1_2: "Set it up once. Get paid forever.",
    sub: "One link in your bio. Passive income every month. Zero ongoing effort.",
    cta1: "Become a Partner",
    cta2: "Calculate Earnings ↓",
    stat1: "Active Partners",
    stat2: "Paid Out Total",
    stat3: "Quiz Completions",
    commission: "Earn 50% commission on every subscription.",
    how_tag: "How it works",
    how_h: "Three steps. Zero effort after setup.",
    how1_t: "We build your page",
    how1_d: "Custom branded quiz landing page with your name, colors, and logo. Your audience thinks it's your product.",
    how2_t: "You drop the link",
    how2_d: "Add your unique link to your bio. Post content like \"I just took this IQ test...\" and watch the clicks roll in.",
    how3_t: "You get paid monthly",
    how3_d: "50% of every subscription, paid out monthly via Whop. Track clicks, trials, and earnings in your dashboard.",
    partners_tag: "Partner Earnings",
    partners_h: "Real creators. Real payouts.",
    partners_sub: "From study tips to psychology content — every niche converts.",
    filter_all: "All",
    mo_earnings: "/month earnings",
    clicks_wk: "clicks/week",
    calc_tag: "Your Earnings",
    calc_h: "What could you make?",
    calc_title: "Earnings Calculator",
    calc_sub: "How many views do you get per day?",
    calc_label: "Daily views",
    calc_hint: "Not sure? Check your analytics dashboard. Most 10-50K accounts get 3K-20K views/day.",
    calc_funnel: "Monthly funnel",
    calc_views: "Views",
    calc_clicks: "Clicks",
    calc_trials: "Trials",
    calc_subs: "Paid subs",
    calc_payout: "Your estimated monthly payout",
    calc_fine: "50% commission · paid monthly · $9.99/wk subscriber avg",
    get_tag: "What you get",
    get_h: "We treat our partners like clients.",
    get1_t: "Custom Branded Page", get1_d: "Your name, your colors, your logo. Your audience sees your brand, not ours.",
    get2_t: "Real-Time Dashboard", get2_d: "Track clicks, conversions, earnings, and subscriber retention — all live.",
    get3_t: "Monthly Payouts", get3_d: "Get paid every month, automatically, via Whop. No invoicing, no chasing payments.",
    get4_t: "A/B Tested Funnel", get4_d: "Our quiz funnel is optimized for conversion. You just send the traffic.",
    get5_t: "Dedicated Support", get5_d: "Slack channel with our team. We help you optimize content and earnings.",
    get6_t: "Recurring Revenue", get6_d: "Subscribers pay weekly. You earn 50% of every renewal — not just the first charge. Payouts stack month over month.",
    start_tag: "Getting Started",
    start_h: "Change nothing about your content.",
    start_sub: "Keep posting what you already post. Keep your style, your niche, your voice. All you need to do is add your link — here's where:",
    s1_t: "Add the link to your bio", s1_d: "This is the only required step. Drop your unique quiz link in your bio or link-in-bio tool. That's it — you're earning.",
    s2_t: "Add a call-to-action at the end of your videos", s2_d: "A quick \"Link in bio to test your IQ\" at the end of your normal content. Takes 2 seconds, doesn't change the video.",
    s3_t: "Mention it in your captions", s3_d: "One line at the bottom of your caption: \"Think you're smarter than average? Link in bio.\" Copy-paste the same line every time.",
    s4_t: "Pin a comment on your posts", s4_d: "Pin a comment with the hook on your top-performing posts. People read pinned comments — this drives clicks without changing your content at all.",
    opt_badge: "Optional — for higher earnings",
    opt_h: "Want to earn more? Here's what top partners do.",
    opt_sub: "None of this is required. But partners who do these things consistently earn 3-5x more.",
    o1_t: "Reply to comments with your link", o1_d: "When someone asks \"where's the test?\" — that comment reply drives more clicks than the original post.",
    o2_t: "Use stories & polls", o2_d: "\"Guess my IQ\" polls drive massive engagement. Ephemeral content creates urgency to click.",
    o3_t: "Post quiz content 2-3x/week", o3_d: "Partners who post dedicated quiz content regularly see compounding returns month over month.",
    o4_t: "Hook with curiosity, not explanation", o4_d: "\"Most people score lower than they think\" outperforms \"Take this IQ test.\" Tease, don't explain.",
    trust_tag: "Payments & Trust",
    trust_h: "Built on Whop. Fully legit.",
    trust_sub: "All payments, subscriptions, and affiliate payouts run through Whop — a verified payment platform used by thousands of creators and businesses.",
    t1_t: "Verified Payments", t1_d: "All transactions processed through Whop with PCI-DSS compliant payment processing. Credit card, PayPal, Apple Pay, Google Pay supported.",
    t2_t: "Dispute Protection", t2_d: "Whop's built-in dispute resolution handles chargebacks and refund requests. You're never liable for customer billing issues.",
    t3_t: "Easy Cancellation & Refunds", t3_d: "Subscribers can cancel anytime through a self-service portal. Refund requests are handled automatically — no friction, no complaints.",
    t4_t: "Transparent Tracking", t4_d: "Every click, trial signup, conversion, and payout is tracked in your Whop dashboard. Full visibility into your earnings at all times.",
    faq_h: "Common questions",
    faq1_q: "What exactly is the product my audience signs up for?", faq1_a: "A branded IQ quiz funnel — your audience takes a free 25-question IQ test, then pays $1 for a 7-day trial to unlock their score and brain training tools. After the trial, it's $9.99/week. You earn 50% of every payment.",
    faq2_q: "Do I need to handle any customer support?", faq2_a: "No. We handle all support, refunds, cancellations, and billing. You just drive traffic.",
    faq3_q: "How customized is 'my' branded page?", faq3_a: "Your name, logo, color scheme, custom headline copy, and your personal branding throughout. Your audience sees YOUR brand, not ours. We build it for you in 24-48 hours.",
    faq4_q: "When and how do I get paid?", faq4_a: "Monthly, automatically, through Whop. You can withdraw to your bank, PayPal, or crypto. No invoicing, no chasing anyone for money.",
    faq5_q: "What if my audience isn't in the IQ/education niche?", faq5_a: "The quiz works across all niches. Self-improvement, entertainment, lifestyle, even meme pages — everyone's curious about their IQ. Our top earners include a food account and a fashion page.",
    faq6_q: "Is there a minimum follower count?", faq6_a: "No hard minimum. We've seen 8K accounts outperform 200K accounts with the right content. It's about engagement and content style, not raw follower count.",
    apply_h: "Ready to start earning?",
    apply_sub: "DM us on TikTok or Instagram. We'll have your custom branded page built within 48 hours.",
    apply_tt: "DM us on TikTok",
    apply_ig: "DM us on Instagram",
    apply_demo: "Try the Quiz Demo →",
    apply_fine: "No exclusivity. No content requirements. No minimum posts. Just a link and a commission.",
    popup_title: "Let's get you set up",
    popup_sub: "DM us from the account you want to monetize — so we can check out your content and build your custom page.",
    popup_tt: "DM us on TikTok",
    popup_ig: "DM us on Instagram",
    popup_email: "Email us directly",
    popup_or: "or",
    footer: "© 2026 NichePay. Payments powered by Whop.",
  },
  es: {
    nav_apply: "Aplica Ahora",
    badge: "🤝 Programa de Partners para Creadores",
    h1_1: "Monetiza tu audiencia.",
    h1_2: "Configúralo una vez. Cobra para siempre.",
    sub: "Un enlace en tu bio. Ingresos pasivos cada mes. Cero esfuerzo.",
    cta1: "Ser Partner",
    cta2: "Calcula tus Ganancias ↓",
    stat1: "Partners Activos",
    stat2: "Total Pagado",
    stat3: "Tests Completados",
    commission: "Gana 50% de comisión en cada suscripción.",
    how_tag: "Cómo funciona",
    how_h: "Tres pasos. Cero esfuerzo después.",
    how1_t: "Creamos tu página", how1_d: "Página personalizada con tu nombre, colores y logo. Tu audiencia piensa que es tu producto.",
    how2_t: "Pones el enlace", how2_d: "Agrega tu enlace único en tu bio. Publica contenido como \"Acabo de hacer este test de IQ...\" y mira los clics.",
    how3_t: "Cobras mensualmente", how3_d: "50% de cada suscripción, pagado mensualmente vía Whop. Rastrea clics, pruebas y ganancias en tu panel.",
    partners_tag: "Ganancias de Partners",
    partners_h: "Creadores reales. Pagos reales.",
    partners_sub: "Desde tips de estudio hasta contenido de psicología — todo nicho convierte.",
    filter_all: "Todos",
    mo_earnings: "/mes ganancias",
    clicks_wk: "clics/semana",
    calc_tag: "Tus Ganancias",
    calc_h: "¿Cuánto podrías ganar?",
    calc_title: "Calculadora de Ganancias",
    calc_sub: "¿Cuántas vistas recibes por día?",
    calc_label: "Vistas diarias",
    calc_hint: "¿No estás seguro? Revisa tu panel de analíticas. La mayoría de cuentas de 10-50K reciben 3K-20K vistas/día.",
    calc_funnel: "Embudo mensual",
    calc_views: "Vistas",
    calc_clicks: "Clics",
    calc_trials: "Pruebas",
    calc_subs: "Suscriptores",
    calc_payout: "Tu pago mensual estimado",
    calc_fine: "50% comisión · pago mensual · $9.99/sem promedio",
    get_tag: "Qué recibes",
    get_h: "Tratamos a nuestros partners como clientes.",
    get1_t: "Página Personalizada", get1_d: "Tu nombre, tus colores, tu logo. Tu audiencia ve tu marca, no la nuestra.",
    get2_t: "Panel en Tiempo Real", get2_d: "Rastrea clics, conversiones, ganancias y retención de suscriptores — todo en vivo.",
    get3_t: "Pagos Mensuales", get3_d: "Cobra cada mes, automáticamente, vía Whop. Sin facturas, sin perseguir pagos.",
    get4_t: "Embudo Optimizado", get4_d: "Nuestro embudo está optimizado para conversión. Tú solo envías el tráfico.",
    get5_t: "Soporte Dedicado", get5_d: "Canal de Slack con nuestro equipo. Te ayudamos a optimizar contenido y ganancias.",
    get6_t: "Ingresos Recurrentes", get6_d: "Los suscriptores pagan semanalmente. Ganas 50% de cada renovación. Los pagos se acumulan mes a mes.",
    start_tag: "Cómo Empezar",
    start_h: "No cambies nada de tu contenido.",
    start_sub: "Sigue publicando lo que ya publicas. Tu estilo, tu nicho, tu voz. Solo agrega tu enlace:",
    s1_t: "Agrega el enlace a tu bio", s1_d: "Este es el único paso necesario. Pon tu enlace en tu bio o herramienta de link-in-bio. Eso es todo.",
    s2_t: "Agrega un CTA al final de tus videos", s2_d: "Un rápido \"Link en bio para tu test de IQ\" al final de tu contenido normal. 2 segundos, no cambia el video.",
    s3_t: "Menciónalo en tus captions", s3_d: "Una línea al final: \"¿Crees que eres más inteligente que el promedio? Link en bio.\" Copia y pega cada vez.",
    s4_t: "Fija un comentario en tus posts", s4_d: "Fija un comentario con el gancho en tus publicaciones top. La gente lee comentarios fijados.",
    opt_badge: "Opcional — para mayores ganancias",
    opt_h: "¿Quieres ganar más? Esto hacen los top partners.",
    opt_sub: "Nada de esto es obligatorio. Pero los que lo hacen ganan 3-5x más.",
    o1_t: "Responde comentarios con tu enlace", o1_d: "Cuando alguien pregunta \"¿dónde está el test?\" — esa respuesta genera más clics que el post original.",
    o2_t: "Usa stories y encuestas", o2_d: "Encuestas de \"Adivina mi IQ\" generan engagement masivo. El contenido efímero crea urgencia.",
    o3_t: "Publica contenido del quiz 2-3x/semana", o3_d: "Los partners que publican contenido del quiz regularmente ven retornos compuestos mes a mes.",
    o4_t: "Engancha con curiosidad", o4_d: "\"La mayoría saca menos de lo que creen\" funciona mejor que \"Haz este test de IQ.\" Provoca, no expliques.",
    trust_tag: "Pagos y Confianza",
    trust_h: "Construido en Whop. 100% legítimo.",
    trust_sub: "Todos los pagos y comisiones pasan por Whop — una plataforma verificada usada por miles de creadores y negocios.",
    t1_t: "Pagos Verificados", t1_d: "Transacciones procesadas por Whop con procesamiento PCI-DSS. Tarjeta, PayPal, Apple Pay, Google Pay.",
    t2_t: "Protección contra Disputas", t2_d: "Whop maneja contracargos y reembolsos. Nunca eres responsable de problemas de facturación.",
    t3_t: "Cancelación Fácil", t3_d: "Los suscriptores pueden cancelar cuando quieran. Los reembolsos se manejan automáticamente.",
    t4_t: "Seguimiento Transparente", t4_d: "Cada clic, registro, conversión y pago rastreado en tu panel de Whop. Visibilidad total.",
    faq_h: "Preguntas frecuentes",
    faq1_q: "¿Qué producto compra mi audiencia?", faq1_a: "Un embudo de quiz de IQ personalizado — tu audiencia toma un test gratuito de 25 preguntas, luego paga $1 por una prueba de 7 días. Después, $9.99/semana. Ganas 50% de cada pago.",
    faq2_q: "¿Necesito dar soporte al cliente?", faq2_a: "No. Nosotros manejamos todo el soporte, reembolsos, cancelaciones y facturación. Tú solo envías tráfico.",
    faq3_q: "¿Qué tan personalizada es mi página?", faq3_a: "Tu nombre, logo, colores y texto personalizado. Tu audiencia ve TU marca. La construimos en 24-48 horas.",
    faq4_q: "¿Cuándo y cómo me pagan?", faq4_a: "Mensualmente, automáticamente, por Whop. Puedes retirar a tu banco, PayPal o crypto.",
    faq5_q: "¿Qué si mi audiencia no es de educación?", faq5_a: "El quiz funciona en todos los nichos. Superación personal, entretenimiento, lifestyle — todos tienen curiosidad por su IQ.",
    faq6_q: "¿Hay un mínimo de seguidores?", faq6_a: "No hay mínimo. Hemos visto cuentas de 8K superar a cuentas de 200K. Es sobre engagement, no seguidores.",
    apply_h: "¿Listo para empezar a ganar?",
    apply_sub: "Envíanos un DM en TikTok o Instagram. Tu página personalizada estará lista en 48 horas.",
    apply_tt: "DM en TikTok",
    apply_ig: "DM en Instagram",
    apply_demo: "Prueba el Quiz Demo →",
    apply_fine: "Sin exclusividad. Sin requisitos de contenido. Sin mínimo de posts. Solo un enlace y una comisión.",
    popup_title: "Vamos a configurarte",
    popup_sub: "Envíanos un DM desde la cuenta que quieres monetizar — así podemos ver tu contenido y crear tu página personalizada.",
    popup_tt: "DM en TikTok",
    popup_ig: "DM en Instagram",
    popup_email: "Envíanos un email",
    popup_or: "o",
    footer: "© 2026 NichePay. Pagos por Whop.",
  },
  pt: {
    nav_apply: "Aplique Agora", badge: "🤝 Programa de Parceiros para Criadores",
    h1_1: "Monetize sua audiência.", h1_2: "Configure uma vez. Receba para sempre.",
    sub: "Um link na sua bio. Renda passiva todo mês. Zero esforço.",
    cta1: "Ser Parceiro", cta2: "Calcule seus Ganhos ↓",
    stat1: "Parceiros Ativos", stat2: "Total Pago", stat3: "Testes Completados",
    commission: "Ganhe 50% de comissão em cada assinatura.",
    how_tag: "Como funciona", how_h: "Três passos. Zero esforço depois.",
    how1_t: "Criamos sua página", how1_d: "Página personalizada com seu nome, cores e logo. Sua audiência pensa que é seu produto.",
    how2_t: "Você coloca o link", how2_d: "Adicione seu link único na bio. Poste conteúdo como \"Fiz esse teste de QI...\" e veja os cliques.",
    how3_t: "Você recebe mensalmente", how3_d: "50% de cada assinatura, pago mensalmente via Whop. Acompanhe tudo no seu painel.",
    partners_tag: "Ganhos dos Parceiros", partners_h: "Criadores reais. Pagamentos reais.",
    partners_sub: "De dicas de estudo a psicologia — todo nicho converte.",
    filter_all: "Todos", mo_earnings: "/mês ganhos", clicks_wk: "cliques/semana",
    calc_tag: "Seus Ganhos", calc_h: "Quanto você poderia ganhar?",
    calc_title: "Calculadora de Ganhos", calc_sub: "Quantas visualizações você recebe por dia?",
    calc_label: "Visualizações diárias", calc_hint: "Não tem certeza? Verifique suas analíticas. A maioria das contas de 10-50K recebe 3K-20K visualizações/dia.",
    calc_funnel: "Funil mensal", calc_views: "Visualizações", calc_clicks: "Cliques", calc_trials: "Testes", calc_subs: "Assinantes",
    calc_payout: "Seu pagamento mensal estimado", calc_fine: "50% comissão · pago mensalmente · $9.99/sem média",
    get_tag: "O que você recebe", get_h: "Tratamos parceiros como clientes.",
    get1_t: "Página Personalizada", get1_d: "Seu nome, suas cores, seu logo. Sua audiência vê sua marca.",
    get2_t: "Painel em Tempo Real", get2_d: "Acompanhe cliques, conversões e ganhos — tudo ao vivo.",
    get3_t: "Pagamentos Mensais", get3_d: "Receba todo mês, automaticamente, via Whop.",
    get4_t: "Funil Otimizado", get4_d: "Nosso funil é otimizado para conversão. Você só envia o tráfego.",
    get5_t: "Suporte Dedicado", get5_d: "Canal Slack com nossa equipe para otimizar seus ganhos.",
    get6_t: "Receita Recorrente", get6_d: "Assinantes pagam semanalmente. Você ganha 50% de cada renovação.",
    start_tag: "Como Começar", start_h: "Não mude nada no seu conteúdo.",
    start_sub: "Continue postando o que já posta. Seu estilo, seu nicho, sua voz. Só adicione seu link:",
    s1_t: "Adicione o link na sua bio", s1_d: "Único passo obrigatório. Coloque seu link na bio. Pronto — você está ganhando.",
    s2_t: "Adicione um CTA no final dos vídeos", s2_d: "Um rápido \"Link na bio pro teste de QI\" no final do seu conteúdo. 2 segundos.",
    s3_t: "Mencione nas legendas", s3_d: "Uma linha no final: \"Acha que é mais inteligente que a média? Link na bio.\"",
    s4_t: "Fixe um comentário nos posts", s4_d: "Fixe um comentário com o gancho nos seus posts top. Gera cliques sem mudar seu conteúdo.",
    opt_badge: "Opcional — para ganhos maiores", opt_h: "Quer ganhar mais? Veja o que os top parceiros fazem.",
    opt_sub: "Nada disso é obrigatório. Mas quem faz ganha 3-5x mais.",
    o1_t: "Responda comentários com seu link", o1_d: "Quando alguém pergunta \"onde é o teste?\" — essa resposta gera mais cliques que o post original.",
    o2_t: "Use stories e enquetes", o2_d: "Enquetes \"Adivinhe meu QI\" geram engajamento massivo.",
    o3_t: "Poste conteúdo do quiz 2-3x/semana", o3_d: "Parceiros que postam regularmente veem retornos compostos.",
    o4_t: "Engaje com curiosidade", o4_d: "\"A maioria tira menos do que pensa\" funciona melhor que \"Faça este teste.\"",
    trust_tag: "Pagamentos e Confiança", trust_h: "Construído no Whop. 100% legítimo.",
    trust_sub: "Todos os pagamentos passam pelo Whop — plataforma verificada usada por milhares de criadores.",
    t1_t: "Pagamentos Verificados", t1_d: "Processamento PCI-DSS via Whop. Cartão, PayPal, Apple Pay, Google Pay.",
    t2_t: "Proteção contra Disputas", t2_d: "Whop lida com chargebacks e reembolsos. Você nunca é responsável.",
    t3_t: "Cancelamento Fácil", t3_d: "Assinantes cancelam quando quiserem. Reembolsos automáticos.",
    t4_t: "Rastreamento Transparente", t4_d: "Cada clique e pagamento rastreado no seu painel Whop.",
    faq_h: "Perguntas frequentes",
    faq1_q: "O que minha audiência compra?", faq1_a: "Um funil de quiz de QI personalizado — teste gratuito, $1 para trial de 7 dias, depois $9.99/semana. Você ganha 50%.",
    faq2_q: "Preciso dar suporte?", faq2_a: "Não. Nós cuidamos de tudo. Você só envia tráfego.",
    faq3_q: "Quão personalizada é a página?", faq3_a: "Seu nome, logo, cores e texto. Construímos em 24-48 horas.",
    faq4_q: "Quando recebo?", faq4_a: "Mensalmente, automaticamente, pelo Whop. Saque para banco, PayPal ou crypto.",
    faq5_q: "E se meu nicho não é educação?", faq5_a: "Funciona em todos os nichos. Todos têm curiosidade sobre QI.",
    faq6_q: "Tem mínimo de seguidores?", faq6_a: "Não. Contas de 8K já superaram contas de 200K. É sobre engajamento.",
    apply_h: "Pronto para começar a ganhar?", apply_sub: "Mande DM no TikTok ou Instagram. Sua página fica pronta em 48 horas.",
    apply_tt: "DM no TikTok", apply_ig: "DM no Instagram", apply_demo: "Teste o Quiz Demo →",
    apply_fine: "Sem exclusividade. Sem requisitos. Sem mínimo de posts. Só um link e uma comissão.",
    popup_title: "Vamos te configurar",
    popup_sub: "Mande DM da conta que você quer monetizar — assim podemos ver seu conteúdo e criar sua página.",
    popup_tt: "DM no TikTok",
    popup_ig: "DM no Instagram",
    popup_email: "Envie um email",
    popup_or: "ou",
    footer: "© 2026 NichePay. Pagamentos por Whop.",
  },
  fr: {
    nav_apply: "Postuler", badge: "🤝 Programme Partenaire Créateurs",
    h1_1: "Monétisez votre audience.", h1_2: "Configurez une fois. Soyez payé pour toujours.",
    sub: "Un lien dans votre bio. Revenus passifs chaque mois. Zéro effort.",
    cta1: "Devenir Partenaire", cta2: "Calculer mes Gains ↓",
    stat1: "Partenaires Actifs", stat2: "Total Versé", stat3: "Tests Complétés",
    commission: "Gagnez 50% de commission sur chaque abonnement.",
    how_tag: "Comment ça marche", how_h: "Trois étapes. Zéro effort ensuite.",
    how1_t: "On crée votre page", how1_d: "Page de quiz personnalisée avec votre nom, couleurs et logo. Votre audience pense que c'est votre produit.",
    how2_t: "Vous ajoutez le lien", how2_d: "Ajoutez votre lien unique dans votre bio. Publiez du contenu et regardez les clics arriver.",
    how3_t: "Vous êtes payé mensuellement", how3_d: "50% de chaque abonnement, versé mensuellement via Whop. Suivez tout dans votre tableau de bord.",
    partners_tag: "Gains des Partenaires", partners_h: "Vrais créateurs. Vrais paiements.",
    partners_sub: "Des tips d'étude à la psychologie — chaque niche convertit.",
    filter_all: "Tous", mo_earnings: "/mois gains", clicks_wk: "clics/semaine",
    calc_tag: "Vos Gains", calc_h: "Combien pourriez-vous gagner ?",
    calc_title: "Calculateur de Gains", calc_sub: "Combien de vues recevez-vous par jour ?",
    calc_label: "Vues quotidiennes", calc_hint: "Pas sûr ? Vérifiez vos analytiques. La plupart des comptes 10-50K reçoivent 3K-20K vues/jour.",
    calc_funnel: "Entonnoir mensuel", calc_views: "Vues", calc_clicks: "Clics", calc_trials: "Essais", calc_subs: "Abonnés",
    calc_payout: "Votre paiement mensuel estimé", calc_fine: "50% commission · paiement mensuel · $9.99/sem moyenne",
    get_tag: "Ce que vous recevez", get_h: "On traite nos partenaires comme des clients.",
    get1_t: "Page Personnalisée", get1_d: "Votre nom, vos couleurs, votre logo. Votre audience voit votre marque.",
    get2_t: "Tableau de Bord Live", get2_d: "Suivez clics, conversions et gains — en temps réel.",
    get3_t: "Paiements Mensuels", get3_d: "Payé chaque mois, automatiquement, via Whop.",
    get4_t: "Entonnoir Optimisé", get4_d: "Notre entonnoir est optimisé pour la conversion. Vous envoyez juste le trafic.",
    get5_t: "Support Dédié", get5_d: "Canal Slack avec notre équipe pour optimiser vos gains.",
    get6_t: "Revenus Récurrents", get6_d: "Les abonnés paient chaque semaine. Vous gagnez 50% de chaque renouvellement.",
    start_tag: "Pour Commencer", start_h: "Ne changez rien à votre contenu.",
    start_sub: "Continuez à publier ce que vous publiez déjà. Ajoutez simplement votre lien :",
    s1_t: "Ajoutez le lien dans votre bio", s1_d: "Seule étape obligatoire. Mettez votre lien dans votre bio. C'est tout.",
    s2_t: "Ajoutez un CTA à la fin de vos vidéos", s2_d: "Un rapide \"Lien en bio pour le test QI\" à la fin de votre contenu. 2 secondes.",
    s3_t: "Mentionnez-le dans vos légendes", s3_d: "Une ligne à la fin : \"Plus intelligent que la moyenne ? Lien en bio.\"",
    s4_t: "Épinglez un commentaire", s4_d: "Épinglez un commentaire avec l'accroche sur vos meilleurs posts.",
    opt_badge: "Optionnel — pour plus de gains", opt_h: "Envie de gagner plus ? Voici ce que font les top partenaires.",
    opt_sub: "Rien de tout cela n'est obligatoire. Mais ceux qui le font gagnent 3-5x plus.",
    o1_t: "Répondez aux commentaires avec votre lien", o1_d: "Quand quelqu'un demande \"où est le test ?\" — cette réponse génère plus de clics.",
    o2_t: "Utilisez les stories et sondages", o2_d: "Les sondages \"Devinez mon QI\" génèrent un engagement massif.",
    o3_t: "Publiez du contenu quiz 2-3x/semaine", o3_d: "Les partenaires réguliers voient des retours composés mois après mois.",
    o4_t: "Accrochez avec la curiosité", o4_d: "\"La plupart obtiennent moins que ce qu'ils pensent\" marche mieux que \"Faites ce test.\"",
    trust_tag: "Paiements et Confiance", trust_h: "Construit sur Whop. 100% légitime.",
    trust_sub: "Tous les paiements passent par Whop — une plateforme vérifiée utilisée par des milliers de créateurs.",
    t1_t: "Paiements Vérifiés", t1_d: "Traitement PCI-DSS via Whop. Carte, PayPal, Apple Pay, Google Pay.",
    t2_t: "Protection Litiges", t2_d: "Whop gère les contestations et remboursements. Vous n'êtes jamais responsable.",
    t3_t: "Annulation Facile", t3_d: "Les abonnés annulent quand ils veulent. Remboursements automatiques.",
    t4_t: "Suivi Transparent", t4_d: "Chaque clic et paiement suivi dans votre tableau de bord Whop.",
    faq_h: "Questions fréquentes",
    faq1_q: "Qu'achète mon audience ?", faq1_a: "Un quiz QI personnalisé — test gratuit, $1 pour 7 jours d'essai, puis $9.99/semaine. Vous gagnez 50%.",
    faq2_q: "Dois-je gérer le support ?", faq2_a: "Non. On gère tout. Vous envoyez juste du trafic.",
    faq3_q: "À quel point la page est personnalisée ?", faq3_a: "Votre nom, logo, couleurs et texte. Prête en 24-48h.",
    faq4_q: "Quand suis-je payé ?", faq4_a: "Mensuellement, automatiquement, par Whop. Retrait vers banque, PayPal ou crypto.",
    faq5_q: "Et si ma niche n'est pas l'éducation ?", faq5_a: "Ça marche dans toutes les niches. Tout le monde est curieux de son QI.",
    faq6_q: "Y a-t-il un minimum d'abonnés ?", faq6_a: "Non. Des comptes de 8K surpassent des comptes de 200K. C'est l'engagement qui compte.",
    apply_h: "Prêt à commencer ?", apply_sub: "Envoyez-nous un DM sur TikTok ou Instagram. Votre page sera prête en 48h.",
    apply_tt: "DM sur TikTok", apply_ig: "DM sur Instagram", apply_demo: "Essayer le Quiz Demo →",
    apply_fine: "Sans exclusivité. Sans exigences de contenu. Sans minimum de posts. Juste un lien et une commission.",
    popup_title: "On vous configure",
    popup_sub: "Envoyez-nous un DM depuis le compte que vous voulez monétiser — pour qu'on puisse voir votre contenu et créer votre page.",
    popup_tt: "DM sur TikTok",
    popup_ig: "DM sur Instagram",
    popup_email: "Envoyez-nous un email",
    popup_or: "ou",
    footer: "© 2026 NichePay. Paiements par Whop.",
  },
  de: {
    nav_apply: "Jetzt bewerben", badge: "🤝 Creator-Partnerprogramm",
    h1_1: "Monetarisiere dein Publikum.", h1_2: "Einmal einrichten. Für immer verdienen.",
    sub: "Ein Link in deiner Bio. Passives Einkommen jeden Monat. Null Aufwand.",
    cta1: "Partner werden", cta2: "Verdienst berechnen ↓",
    stat1: "Aktive Partner", stat2: "Gesamt Ausgezahlt", stat3: "Abgeschlossene Tests",
    commission: "Verdiene 50% Provision auf jedes Abo.",
    how_tag: "So funktioniert's", how_h: "Drei Schritte. Null Aufwand danach.",
    how1_t: "Wir erstellen deine Seite", how1_d: "Individuelle Quiz-Landingpage mit deinem Namen, Farben und Logo.",
    how2_t: "Du setzt den Link", how2_d: "Füge deinen Link in deine Bio ein. Poste Content und sieh die Klicks kommen.",
    how3_t: "Du wirst monatlich bezahlt", how3_d: "50% jedes Abos, monatlich über Whop ausgezahlt. Verfolge alles im Dashboard.",
    partners_tag: "Partner-Verdienste", partners_h: "Echte Creator. Echte Auszahlungen.",
    partners_sub: "Von Lerntipps bis Psychologie — jede Nische konvertiert.",
    filter_all: "Alle", mo_earnings: "/Monat Verdienst", clicks_wk: "Klicks/Woche",
    calc_tag: "Dein Verdienst", calc_h: "Was könntest du verdienen?",
    calc_title: "Verdienstrechner", calc_sub: "Wie viele Aufrufe bekommst du pro Tag?",
    calc_label: "Tägliche Aufrufe", calc_hint: "Nicht sicher? Prüfe deine Analytik. Die meisten 10-50K Accounts bekommen 3K-20K Aufrufe/Tag.",
    calc_funnel: "Monatlicher Funnel", calc_views: "Aufrufe", calc_clicks: "Klicks", calc_trials: "Trials", calc_subs: "Abonnenten",
    calc_payout: "Deine geschätzte monatliche Auszahlung", calc_fine: "50% Provision · monatlich · $9,99/Wo Durchschnitt",
    get_tag: "Was du bekommst", get_h: "Wir behandeln Partner wie Kunden.",
    get1_t: "Individuelle Seite", get1_d: "Dein Name, deine Farben, dein Logo. Dein Publikum sieht deine Marke.",
    get2_t: "Echtzeit-Dashboard", get2_d: "Verfolge Klicks, Conversions und Verdienste — alles live.",
    get3_t: "Monatliche Auszahlungen", get3_d: "Jeden Monat automatisch über Whop bezahlt.",
    get4_t: "Optimierter Funnel", get4_d: "Unser Funnel ist für Conversion optimiert. Du sendest nur Traffic.",
    get5_t: "Persönlicher Support", get5_d: "Slack-Kanal mit unserem Team zur Optimierung deiner Einnahmen.",
    get6_t: "Wiederkehrende Einnahmen", get6_d: "Abonnenten zahlen wöchentlich. Du verdienst 50% bei jeder Verlängerung.",
    start_tag: "Erste Schritte", start_h: "Ändere nichts an deinem Content.",
    start_sub: "Poste weiter was du postest. Dein Stil, deine Nische. Füge einfach deinen Link hinzu:",
    s1_t: "Link in die Bio", s1_d: "Einziger Pflichtschritt. Link in deine Bio. Fertig — du verdienst.",
    s2_t: "CTA am Ende deiner Videos", s2_d: "Ein kurzes \"Link in Bio für den IQ-Test\" am Ende deines Contents.",
    s3_t: "In Beschreibungen erwähnen", s3_d: "Eine Zeile am Ende: \"Schlauer als der Durchschnitt? Link in Bio.\"",
    s4_t: "Kommentar anpinnen", s4_d: "Pinne einen Kommentar mit dem Hook an deine Top-Posts.",
    opt_badge: "Optional — für höhere Einnahmen", opt_h: "Mehr verdienen? Das machen Top-Partner.",
    opt_sub: "Nichts davon ist Pflicht. Aber wer es macht, verdient 3-5x mehr.",
    o1_t: "Auf Kommentare mit Link antworten", o1_d: "Wenn jemand fragt \"wo ist der Test?\" — diese Antwort bringt mehr Klicks.",
    o2_t: "Stories & Umfragen nutzen", o2_d: "\"Rate meinen IQ\" Umfragen erzeugen massives Engagement.",
    o3_t: "Quiz-Content 2-3x/Woche posten", o3_d: "Regelmäßige Partner sehen steigende Renditen Monat für Monat.",
    o4_t: "Mit Neugier ködern", o4_d: "\"Die meisten schneiden schlechter ab als gedacht\" funktioniert besser als \"Mach diesen Test.\"",
    trust_tag: "Zahlungen & Vertrauen", trust_h: "Aufgebaut auf Whop. 100% seriös.",
    trust_sub: "Alle Zahlungen laufen über Whop — eine verifizierte Plattform, die von Tausenden Creatorn genutzt wird.",
    t1_t: "Verifizierte Zahlungen", t1_d: "PCI-DSS-konforme Verarbeitung über Whop. Karte, PayPal, Apple Pay, Google Pay.",
    t2_t: "Streitschutz", t2_d: "Whop übernimmt Chargebacks und Rückerstattungen. Du bist nie haftbar.",
    t3_t: "Einfache Kündigung", t3_d: "Abonnenten kündigen jederzeit selbst. Automatische Rückerstattungen.",
    t4_t: "Transparentes Tracking", t4_d: "Jeder Klick und jede Zahlung im Whop-Dashboard verfolgt.",
    faq_h: "Häufige Fragen",
    faq1_q: "Was kauft mein Publikum?", faq1_a: "Einen personalisierten IQ-Quiz-Funnel — kostenloser Test, $1 Trial, dann $9,99/Woche. Du verdienst 50%.",
    faq2_q: "Muss ich Support machen?", faq2_a: "Nein. Wir kümmern uns um alles. Du sendest nur Traffic.",
    faq3_q: "Wie individuell ist die Seite?", faq3_a: "Dein Name, Logo, Farben und Text. In 24-48h fertig.",
    faq4_q: "Wann werde ich bezahlt?", faq4_a: "Monatlich, automatisch, über Whop. Auszahlung auf Bank, PayPal oder Crypto.",
    faq5_q: "Was wenn meine Nische nicht Bildung ist?", faq5_a: "Funktioniert in jeder Nische. Jeder ist neugierig auf seinen IQ.",
    faq6_q: "Gibt es eine Mindestfollowerzahl?", faq6_a: "Nein. 8K-Accounts übertreffen oft 200K-Accounts. Engagement zählt.",
    apply_h: "Bereit loszulegen?", apply_sub: "Schreib uns eine DM auf TikTok oder Instagram. Deine Seite ist in 48h fertig.",
    apply_tt: "DM auf TikTok", apply_ig: "DM auf Instagram", apply_demo: "Quiz Demo testen →",
    apply_fine: "Keine Exklusivität. Keine Content-Anforderungen. Keine Mindestposts. Nur ein Link und eine Provision.",
    popup_title: "Los geht's",
    popup_sub: "Schreib uns eine DM vom Account, den du monetarisieren willst — damit wir deinen Content sehen und deine Seite bauen können.",
    popup_tt: "DM auf TikTok",
    popup_ig: "DM auf Instagram",
    popup_email: "Schreib uns eine E-Mail",
    popup_or: "oder",
    footer: "© 2026 NichePay. Zahlungen über Whop.",
  },
  hi: {
    nav_apply: "अभी अप्लाई करें", badge: "🤝 क्रिएटर पार्टनरशिप प्रोग्राम",
    h1_1: "अपनी ऑडियंस को मॉनेटाइज़ करें।", h1_2: "एक बार सेट करें। हमेशा कमाएं।",
    sub: "अपनी बायो में एक लिंक। हर महीने पैसिव इनकम। ज़ीरो मेहनत।",
    cta1: "पार्टनर बनें", cta2: "कमाई कैलकुलेट करें ↓",
    stat1: "एक्टिव पार्टनर्स", stat2: "कुल भुगतान", stat3: "टेस्ट पूरे हुए",
    commission: "हर सब्सक्रिप्शन पर 50% कमीशन कमाएं।",
    how_tag: "कैसे काम करता है", how_h: "तीन स्टेप्स। सेटअप के बाद ज़ीरो मेहनत।",
    how1_t: "हम आपका पेज बनाते हैं", how1_d: "आपके नाम, रंग और लोगो के साथ कस्टम ब्रांडेड क्विज़ पेज।",
    how2_t: "आप लिंक डालते हैं", how2_d: "अपनी बायो में यूनीक लिंक डालें। कंटेंट पोस्ट करें और क्लिक्स देखें।",
    how3_t: "आपको मंथली पेमेंट मिलता है", how3_d: "हर सब्सक्रिप्शन का 50%, Whop से मंथली भुगतान।",
    partners_tag: "पार्टनर की कमाई", partners_h: "असली क्रिएटर्स। असली पेमेंट्स।",
    partners_sub: "स्टडी टिप्स से साइकोलॉजी तक — हर नीच कन्वर्ट करता है।",
    filter_all: "सभी", mo_earnings: "/महीना कमाई", clicks_wk: "क्लिक्स/हफ्ता",
    calc_tag: "आपकी कमाई", calc_h: "आप कितना कमा सकते हैं?",
    calc_title: "कमाई कैलकुलेटर", calc_sub: "आपको रोज़ कितने व्यूज़ मिलते हैं?",
    calc_label: "डेली व्यूज़", calc_hint: "पता नहीं? अपनी एनालिटिक्स चेक करें। 10-50K अकाउंट्स को आमतौर पर 3K-20K व्यूज़/दिन मिलते हैं।",
    calc_funnel: "मंथली फनल", calc_views: "व्यूज़", calc_clicks: "क्लिक्स", calc_trials: "ट्रायल्स", calc_subs: "सब्सक्राइबर्स",
    calc_payout: "आपका अनुमानित मंथली पेआउट", calc_fine: "50% कमीशन · मंथली भुगतान · $9.99/हफ्ता औसत",
    get_tag: "आपको क्या मिलता है", get_h: "हम पार्टनर्स को क्लाइंट्स की तरह ट्रीट करते हैं।",
    get1_t: "कस्टम ब्रांडेड पेज", get1_d: "आपका नाम, आपके रंग, आपका लोगो।",
    get2_t: "रियल-टाइम डैशबोर्ड", get2_d: "क्लिक्स, कन्वर्शन और कमाई ट्रैक करें।",
    get3_t: "मंथली पेआउट्स", get3_d: "हर महीने Whop से ऑटोमैटिक भुगतान।",
    get4_t: "ऑप्टिमाइज़्ड फनल", get4_d: "कन्वर्शन के लिए ऑप्टिमाइज़्ड। आप बस ट्रैफिक भेजें।",
    get5_t: "डेडिकेटेड सपोर्ट", get5_d: "हमारी टीम के साथ Slack चैनल।",
    get6_t: "रिकरिंग रेवेन्यू", get6_d: "सब्सक्राइबर्स हफ्ते में पे करते हैं। आप हर रिन्यूअल का 50% कमाते हैं।",
    start_tag: "शुरू कैसे करें", start_h: "अपने कंटेंट में कुछ न बदलें।",
    start_sub: "वही पोस्ट करते रहें जो आप करते हैं। बस अपना लिंक जोड़ें:",
    s1_t: "बायो में लिंक डालें", s1_d: "बस यही ज़रूरी है। लिंक डालें। बस — कमाई शुरू।",
    s2_t: "वीडियो के अंत में CTA जोड़ें", s2_d: "\"IQ टेस्ट के लिए बायो में लिंक\" — 2 सेकंड।",
    s3_t: "कैप्शन में मेंशन करें", s3_d: "एक लाइन: \"एवरेज से ज़्यादा स्मार्ट? बायो में लिंक।\"",
    s4_t: "कमेंट पिन करें", s4_d: "अपने टॉप पोस्ट्स पर हुक वाला कमेंट पिन करें।",
    opt_badge: "ऑप्शनल — ज़्यादा कमाई के लिए", opt_h: "ज़्यादा कमाना है? टॉप पार्टनर्स यह करते हैं।",
    opt_sub: "कुछ भी ज़रूरी नहीं। लेकिन जो करते हैं वो 3-5x ज़्यादा कमाते हैं।",
    o1_t: "कमेंट्स में लिंक से रिप्लाई करें", o1_d: "जब कोई पूछे \"टेस्ट कहां है?\" — वो रिप्लाई ज़्यादा क्लिक्स लाता है।",
    o2_t: "स्टोरीज़ और पोल्स यूज़ करें", o2_d: "\"मेरा IQ गेस करो\" पोल्स मैसिव एंगेजमेंट लाते हैं।",
    o3_t: "हफ्ते में 2-3 बार क्विज़ कंटेंट पोस्ट करें", o3_d: "रेगुलर पार्टनर्स को कंपाउंडिंग रिटर्न्स मिलते हैं।",
    o4_t: "क्यूरियोसिटी से हुक करें", o4_d: "\"ज़्यादातर लोग कम स्कोर करते हैं\" बेहतर काम करता है।",
    trust_tag: "पेमेंट्स और ट्रस्ट", trust_h: "Whop पर बना। पूरी तरह लेजिट।",
    trust_sub: "सभी पेमेंट्स Whop से प्रोसेस होते हैं — हज़ारों क्रिएटर्स द्वारा इस्तेमाल किया जाने वाला वेरिफाइड प्लेटफॉर्म।",
    t1_t: "वेरिफाइड पेमेंट्स", t1_d: "Whop से PCI-DSS कंप्लायंट प्रोसेसिंग।",
    t2_t: "डिस्प्यूट प्रोटेक्शन", t2_d: "Whop चार्जबैक्स और रिफंड्स हैंडल करता है।",
    t3_t: "आसान कैंसिलेशन", t3_d: "सब्सक्राइबर्स कभी भी कैंसिल कर सकते हैं।",
    t4_t: "ट्रांसपेरेंट ट्रैकिंग", t4_d: "हर क्लिक और पेमेंट Whop डैशबोर्ड में ट्रैक।",
    faq_h: "आम सवाल",
    faq1_q: "मेरी ऑडियंस क्या खरीदती है?", faq1_a: "एक कस्टम IQ क्विज़ — फ्री टेस्ट, $1 ट्रायल, फिर $9.99/हफ्ता। आप 50% कमाते हैं।",
    faq2_q: "क्या मुझे सपोर्ट देना होगा?", faq2_a: "नहीं। हम सब हैंडल करते हैं।",
    faq3_q: "पेज कितना कस्टम होता है?", faq3_a: "आपका नाम, लोगो, रंग। 24-48 घंटों में तैयार।",
    faq4_q: "पेमेंट कब मिलता है?", faq4_a: "मंथली, ऑटोमैटिक, Whop से।",
    faq5_q: "अगर मेरा नीच एजुकेशन नहीं है?", faq5_a: "हर नीच में काम करता है। सबको अपने IQ की जिज्ञासा होती है।",
    faq6_q: "मिनिमम फॉलोअर्स?", faq6_a: "कोई मिनिमम नहीं। 8K अकाउंट्स ने 200K को बीट किया है।",
    apply_h: "कमाई शुरू करने के लिए तैयार?", apply_sub: "TikTok या Instagram पर DM करें। 48 घंटों में आपका पेज तैयार।",
    apply_tt: "TikTok पर DM करें", apply_ig: "Instagram पर DM करें", apply_demo: "क्विज़ डेमो आज़माएं →",
    apply_fine: "कोई एक्सक्लूसिविटी नहीं। कोई कंटेंट ज़रूरत नहीं। बस एक लिंक और कमीशन।",
    popup_title: "चलिए शुरू करते हैं",
    popup_sub: "जिस अकाउंट को मॉनेटाइज़ करना है उससे DM करें — ताकि हम आपका कंटेंट देख सकें और आपका पेज बना सकें।",
    popup_tt: "TikTok पर DM करें",
    popup_ig: "Instagram पर DM करें",
    popup_email: "हमें ईमेल करें",
    popup_or: "या",
    footer: "© 2026 NichePay. पेमेंट्स Whop द्वारा।",
  },
  ar: {
    nav_apply: "قدّم الآن", badge: "🤝 برنامج شراكة صنّاع المحتوى",
    h1_1: "حقق دخلاً من جمهورك.", h1_2: "اعدّه مرة واحدة. واكسب للأبد.",
    sub: "رابط واحد في البايو. دخل سلبي كل شهر. بدون أي جهد.",
    cta1: "كن شريكاً", cta2: "احسب أرباحك ↓",
    stat1: "شركاء نشطون", stat2: "إجمالي المدفوعات", stat3: "اختبارات مكتملة",
    commission: "اكسب 50% عمولة على كل اشتراك.",
    how_tag: "كيف يعمل", how_h: "ثلاث خطوات. بدون جهد بعدها.",
    how1_t: "نبني صفحتك", how1_d: "صفحة اختبار مخصصة باسمك وألوانك وشعارك.",
    how2_t: "تضع الرابط", how2_d: "أضف رابطك في البايو. انشر محتوى وشاهد النقرات.",
    how3_t: "تحصل على الدفع شهرياً", how3_d: "50% من كل اشتراك، يُدفع شهرياً عبر Whop.",
    partners_tag: "أرباح الشركاء", partners_h: "صنّاع محتوى حقيقيون. مدفوعات حقيقية.",
    partners_sub: "من نصائح الدراسة إلى علم النفس — كل مجال ينجح.",
    filter_all: "الكل", mo_earnings: "/شهر أرباح", clicks_wk: "نقرات/أسبوع",
    calc_tag: "أرباحك", calc_h: "كم يمكنك أن تكسب؟",
    calc_title: "حاسبة الأرباح", calc_sub: "كم مشاهدة تحصل عليها يومياً؟",
    calc_label: "المشاهدات اليومية", calc_hint: "غير متأكد؟ تحقق من تحليلاتك. معظم الحسابات 10-50K تحصل على 3K-20K مشاهدة/يوم.",
    calc_funnel: "القمع الشهري", calc_views: "مشاهدات", calc_clicks: "نقرات", calc_trials: "تجارب", calc_subs: "مشتركون",
    calc_payout: "دفعتك الشهرية المقدرة", calc_fine: "50% عمولة · دفع شهري · $9.99/أسبوع متوسط",
    get_tag: "ما تحصل عليه", get_h: "نعامل شركاءنا كعملاء.",
    get1_t: "صفحة مخصصة", get1_d: "اسمك، ألوانك، شعارك.",
    get2_t: "لوحة تحكم مباشرة", get2_d: "تتبع النقرات والتحويلات والأرباح.",
    get3_t: "مدفوعات شهرية", get3_d: "ادفع كل شهر تلقائياً عبر Whop.",
    get4_t: "قمع محسّن", get4_d: "قمعنا محسّن للتحويل. أنت فقط ترسل الزيارات.",
    get5_t: "دعم مخصص", get5_d: "قناة Slack مع فريقنا.",
    get6_t: "إيرادات متكررة", get6_d: "المشتركون يدفعون أسبوعياً. تكسب 50% من كل تجديد.",
    start_tag: "البداية", start_h: "لا تغيّر شيئاً في محتواك.",
    start_sub: "استمر في نشر ما تنشره. فقط أضف رابطك:",
    s1_t: "أضف الرابط في البايو", s1_d: "الخطوة الوحيدة المطلوبة. ضع الرابط. هذا كل شيء.",
    s2_t: "أضف CTA في نهاية فيديوهاتك", s2_d: "\"رابط في البايو لاختبار IQ\" في نهاية محتواك. ثانيتين.",
    s3_t: "اذكره في الوصف", s3_d: "سطر واحد: \"أذكى من المتوسط؟ رابط في البايو.\"",
    s4_t: "ثبّت تعليقاً", s4_d: "ثبّت تعليقاً بالخطاف على أفضل منشوراتك.",
    opt_badge: "اختياري — لأرباح أعلى", opt_h: "تريد كسب المزيد؟ هذا ما يفعله أفضل الشركاء.",
    opt_sub: "لا شيء من هذا مطلوب. لكن من يفعله يكسب 3-5 أضعاف.",
    o1_t: "رد على التعليقات برابطك", o1_d: "عندما يسأل أحد \"أين الاختبار؟\" — هذا الرد يجلب نقرات أكثر.",
    o2_t: "استخدم الستوريز والاستطلاعات", o2_d: "استطلاعات \"خمّن IQ\" تجلب تفاعل ضخم.",
    o3_t: "انشر محتوى الاختبار 2-3 مرات/أسبوع", o3_d: "الشركاء المنتظمون يرون عوائد متراكمة.",
    o4_t: "اجذب بالفضول", o4_d: "\"معظم الناس يسجلون أقل مما يتوقعون\" أفضل من \"خذ هذا الاختبار.\"",
    trust_tag: "المدفوعات والثقة", trust_h: "مبني على Whop. موثوق 100%.",
    trust_sub: "جميع المدفوعات تمر عبر Whop — منصة موثقة يستخدمها آلاف صنّاع المحتوى.",
    t1_t: "مدفوعات موثقة", t1_d: "معالجة PCI-DSS عبر Whop.",
    t2_t: "حماية النزاعات", t2_d: "Whop يتعامل مع الاسترداد والنزاعات.",
    t3_t: "إلغاء سهل", t3_d: "المشتركون يلغون متى شاؤوا.",
    t4_t: "تتبع شفاف", t4_d: "كل نقرة ودفعة في لوحة تحكم Whop.",
    faq_h: "أسئلة شائعة",
    faq1_q: "ماذا يشتري جمهوري؟", faq1_a: "اختبار IQ مخصص — مجاني، $1 تجربة 7 أيام، ثم $9.99/أسبوع. تكسب 50%.",
    faq2_q: "هل أحتاج لتقديم دعم؟", faq2_a: "لا. نحن نتولى كل شيء.",
    faq3_q: "كم هي الصفحة مخصصة؟", faq3_a: "اسمك، شعارك، ألوانك. جاهزة خلال 24-48 ساعة.",
    faq4_q: "متى أحصل على المال؟", faq4_a: "شهرياً، تلقائياً، عبر Whop.",
    faq5_q: "ماذا لو مجالي ليس التعليم؟", faq5_a: "يعمل في كل المجالات. الجميع فضوليون حول IQ.",
    faq6_q: "هل هناك حد أدنى للمتابعين؟", faq6_a: "لا. حسابات 8K تتفوق على 200K. التفاعل هو المهم.",
    apply_h: "مستعد للبدء؟", apply_sub: "راسلنا على TikTok أو Instagram. صفحتك جاهزة خلال 48 ساعة.",
    apply_tt: "DM على TikTok", apply_ig: "DM على Instagram", apply_demo: "جرّب الاختبار التجريبي →",
    apply_fine: "بدون حصرية. بدون متطلبات محتوى. فقط رابط وعمولة.",
    popup_title: "لنبدأ بإعدادك",
    popup_sub: "راسلنا من الحساب الذي تريد تحقيق الدخل منه — حتى نتمكن من رؤية محتواك وبناء صفحتك.",
    popup_tt: "DM على TikTok",
    popup_ig: "DM على Instagram",
    popup_email: "راسلنا عبر البريد",
    popup_or: "أو",
    footer: "© 2026 NichePay. المدفوعات عبر Whop.",
  },
};

const CREATORS = [
  { name: "MindsetMilo", niche: "Self-Improvement", followers: "34K", platform: "TikTok", monthlyEarnings: 820, weeklyClicks: 310, avatar: "🧠", accent: "#10b981" },
  { name: "StudyWithNia", niche: "Study Tips", followers: "22K", platform: "Instagram", monthlyEarnings: 480, weeklyClicks: 175, avatar: "📚", accent: "#a78bfa" },
  { name: "FactsUnlocked", niche: "Did You Know", followers: "48K", platform: "TikTok", monthlyEarnings: 1340, weeklyClicks: 520, avatar: "🔓", accent: "#f59e0b" },
  { name: "BrainGainz", niche: "Education", followers: "17K", platform: "YouTube", monthlyEarnings: 290, weeklyClicks: 95, avatar: "💡", accent: "#ef4444" },
  { name: "SophThinks", niche: "Psychology", followers: "41K", platform: "TikTok", monthlyEarnings: 1080, weeklyClicks: 440, avatar: "🔬", accent: "#06b6d4" },
  { name: "LevelUpLeo", niche: "Productivity", followers: "29K", platform: "Instagram", monthlyEarnings: 610, weeklyClicks: 230, avatar: "🚀", accent: "#ec4899" },
];

// ===== REPLACE THESE WITH YOUR ACTUAL HANDLES =====
const TIKTOK_URL = "https://www.tiktok.com/@YOUR_HANDLE";
const INSTAGRAM_URL = "https://www.instagram.com/YOUR_HANDLE";
const EMAIL_ADDRESS = "partners@nichepay.org";
const DEMO_URL = "https://brainscores.org";

function AnimatedNumber({ target, duration = 1200, prefix = "", suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        const start = performance.now();
        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{prefix}{value.toLocaleString()}{suffix}</span>;
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "16px 0" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", padding: 0, color: "#fff" }}>
        <span style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 600 }}>{q}</span>
        <span style={{ fontSize: 20, color: "rgba(255,255,255,0.3)", transform: open ? "rotate(45deg)" : "none", transition: "transform 0.2s", flexShrink: 0, marginLeft: 16 }}>+</span>
      </button>
      {open && <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", marginTop: 10, paddingRight: 32 }}>{a}</p>}
    </div>
  );
}

function LangSwitcher({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)} style={{
        background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: "#fff",
        fontSize: 13, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 6,
      }}>
        {LANGS[lang].flag} {LANGS[lang].label} <span style={{ fontSize: 10, opacity: 0.5 }}>▼</span>
      </button>
      {open && (
        <div style={{
          position: "absolute", top: "100%", right: 0, marginTop: 4,
          background: "#151519", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 10, overflow: "hidden", zIndex: 200, minWidth: 160,
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}>
          {Object.entries(LANGS).map(([code, { flag, label }]) => (
            <button key={code} onClick={() => { setLang(code); setOpen(false); }} style={{
              display: "flex", alignItems: "center", gap: 8, width: "100%",
              padding: "10px 14px", border: "none", cursor: "pointer",
              background: lang === code ? "rgba(16,185,129,0.1)" : "transparent",
              color: lang === code ? "#10b981" : "rgba(255,255,255,0.6)",
              fontSize: 13, fontFamily: "'DM Sans', sans-serif", textAlign: "left",
            }}>
              {flag} {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function EarningsCalculator({ t }) {
  const [dailyViews, setDailyViews] = useState(5000);
  const monthlyViews = dailyViews * 30;
  const monthlyClicks = Math.round(monthlyViews * 0.01);
  const monthlyTrials = Math.round(monthlyClicks * 0.025);
  const monthlySubs = Math.round(monthlyTrials * 0.20);
  const monthlyRevenue = Math.round(monthlySubs * 9.99 * 3.2 * 0.5);
  const ticks = [1000, 10000, 50000, 100000, 500000];

  return (
    <div style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #111118 100%)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: "32px 28px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, #10b981, #06b6d4, #8b5cf6)" }} />
      <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", margin: "0 0 4px 0" }}>{t.calc_title}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", margin: "0 0 28px 0" }}>{t.calc_sub}</p>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{t.calc_label}</span>
          <span style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 22, fontWeight: 700, color: "#10b981" }}>{dailyViews.toLocaleString()}</span>
        </div>
        <input type="range" min={1000} max={500000} step={1000} value={dailyViews} onChange={(e) => setDailyViews(Number(e.target.value))}
          style={{ width: "100%", height: 6, borderRadius: 3, background: `linear-gradient(to right, #10b981 ${((dailyViews - 1000) / 499000) * 100}%, rgba(255,255,255,0.08) ${((dailyViews - 1000) / 499000) * 100}%)`, WebkitAppearance: "none", appearance: "none", cursor: "pointer", outline: "none" }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          {ticks.map((v) => <span key={v} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.25)" }}>{v >= 1000 ? (v / 1000) + "K" : v}</span>)}
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 8, lineHeight: 1.5 }}>{t.calc_hint}</p>
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>{t.calc_funnel}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          {[{ label: t.calc_views, value: monthlyViews.toLocaleString(), color: "rgba(255,255,255,0.6)" }, { label: t.calc_clicks, value: monthlyClicks.toLocaleString(), color: "#a78bfa" }, { label: t.calc_trials, value: monthlyTrials.toLocaleString(), color: "#06b6d4" }, { label: t.calc_subs, value: monthlySubs.toLocaleString(), color: "#10b981" }].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, flex: 1, minWidth: 90 }}>
              {i > 0 && <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 14 }}>→</span>}
              <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "12px 10px", textAlign: "center", flex: 1, border: "1px solid rgba(255,255,255,0.04)" }}>
                <div style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 18, fontWeight: 700, color: item.color }}>{item.value}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 3 }}>{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(6,182,212,0.08) 100%)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 14, padding: "20px 16px", textAlign: "center" }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.45)", fontWeight: 500, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 6 }}>{t.calc_payout}</div>
        <div style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 44, fontWeight: 800, color: "#10b981", textShadow: "0 0 40px rgba(16,185,129,0.3)" }}>${monthlyRevenue.toLocaleString()}</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 4 }}>{t.calc_fine}</div>
      </div>
    </div>
  );
}

function ContactPopup({ open, onClose, t }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 999,
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, animation: "fadeUp 0.2s ease-out",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: "#111116", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 20, padding: "32px 28px", maxWidth: 400, width: "100%",
        position: "relative",
      }}>
        <button onClick={onClose} style={{
          position: "absolute", top: 14, right: 16, background: "none",
          border: "none", color: "rgba(255,255,255,0.3)", fontSize: 20,
          cursor: "pointer", lineHeight: 1,
        }}>×</button>

        <h3 style={{
          fontFamily: "'Instrument Sans', sans-serif", fontSize: 22,
          fontWeight: 800, color: "#fff", marginBottom: 8,
        }}>{t.popup_title}</h3>
        <p style={{
          fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6,
          marginBottom: 28,
        }}>{t.popup_sub}</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 700,
            color: "#07070b", background: "#10b981", padding: "14px 24px",
            borderRadius: 11, textDecoration: "none", textAlign: "center",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            <span style={{ fontSize: 18 }}>♪</span> {t.popup_tt}
          </a>

          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 700,
            color: "#07070b", background: "#a78bfa", padding: "14px 24px",
            borderRadius: 11, textDecoration: "none", textAlign: "center",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            <span style={{ fontSize: 18 }}>📷</span> {t.popup_ig}
          </a>

          <div style={{
            display: "flex", alignItems: "center", gap: 12, margin: "4px 0",
          }}>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontWeight: 500 }}>{t.popup_or}</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
          </div>

          <a href={`mailto:${EMAIL_ADDRESS}?subject=Partner%20Application&body=Hey%20NichePay%20team%2C%0A%0AI'd%20like%20to%20become%20a%20partner.%0A%0AMy%20account%3A%20%0APlatform%3A%20%0AFollower%20count%3A%20%0ANiche%3A%20`} style={{
            fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 600,
            color: "#fff", background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "14px 24px", borderRadius: 11, textDecoration: "none",
            textAlign: "center", display: "flex", alignItems: "center",
            justifyContent: "center", gap: 8,
          }}>
            <span style={{ fontSize: 16 }}>✉️</span> {t.popup_email}
          </a>

          <p style={{
            fontSize: 11, color: "rgba(255,255,255,0.2)", textAlign: "center", marginTop: 4,
          }}>{EMAIL_ADDRESS}</p>
        </div>
      </div>
    </div>
  );
}

export default function AffiliateLanding() {
  const [lang, setLang] = useState("en");
  const [activeTab, setActiveTab] = useState("all");
  const [hoveredCreator, setHoveredCreator] = useState<string | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const t = T[lang];
  const filtered = activeTab === "all" ? CREATORS : CREATORS.filter((c) => c.platform.toLowerCase() === activeTab);
  const isRTL = lang === "ar";

  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ minHeight: "100vh", background: "#07070b", color: "#fff", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <ContactPopup open={showPopup} onClose={() => setShowPopup(false)} t={t} />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700&family=Instrument+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #fff; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.4); }
        input[type="range"]::-moz-range-thumb { width: 20px; height: 20px; border-radius: 50%; background: #fff; cursor: pointer; border: none; box-shadow: 0 2px 8px rgba(0,0,0,0.4); }
        ::selection { background: rgba(16,185,129,0.3); }
        @keyframes pulseGlow { 0%,100% { box-shadow: 0 0 20px rgba(16,185,129,0.15); } 50% { box-shadow: 0 0 40px rgba(16,185,129,0.35); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* NAV */}
      <nav style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.04)", position: "sticky", top: 0, zIndex: 100, background: "rgba(7,7,11,0.85)", backdropFilter: "blur(20px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: "linear-gradient(135deg, #10b981, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, fontFamily: "'Instrument Sans', sans-serif" }}>N</div>
          <span style={{ fontFamily: "'Instrument Sans', sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: -0.5 }}>NichePay</span>
          <span style={{ fontSize: 10, fontWeight: 600, background: "rgba(16,185,129,0.15)", color: "#10b981", padding: "2px 7px", borderRadius: 20 }}>PARTNERS</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LangSwitcher lang={lang} setLang={setLang} />
          <a href="#apply" style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 600, color: "#07070b", background: "#10b981", padding: "8px 18px", borderRadius: 9, textDecoration: "none", cursor: "pointer" }} onClick={(e) => { e.preventDefault(); setShowPopup(true); }}>{t.cta1}</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "60px 20px 48px", textAlign: "center", position: "relative", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ position: "absolute", top: -100, left: "50%", transform: "translateX(-50%)", width: 500, height: 350, background: "radial-gradient(ellipse, rgba(16,185,129,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ display: "inline-block", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 100, padding: "6px 16px", marginBottom: 24, fontSize: 12, color: "rgba(255,255,255,0.6)", fontWeight: 500, animation: "fadeUp 0.6s ease-out" }}>{t.badge}</div>
        <h1 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "clamp(32px, 5vw, 58px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, marginBottom: 20, animation: "fadeUp 0.6s ease-out 0.1s both" }}>
          {t.h1_1}<br /><span style={{ background: "linear-gradient(135deg, #10b981, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{t.h1_2}</span>
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", maxWidth: 520, margin: "0 auto 32px", animation: "fadeUp 0.6s ease-out 0.2s both" }}>{t.sub}</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 0.6s ease-out 0.3s both" }}>
          <a href="#" style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 700, color: "#07070b", background: "#10b981", padding: "14px 32px", borderRadius: 11, textDecoration: "none", animation: "pulseGlow 3s infinite", cursor: "pointer" }} onClick={(e) => { e.preventDefault(); setShowPopup(true); }}>{t.cta1}</a>
          <a href="#calculator" style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#fff", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", padding: "14px 32px", borderRadius: 11, textDecoration: "none" }}>{t.cta2}</a>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 40, flexWrap: "wrap", animation: "fadeUp 0.6s ease-out 0.4s both" }}>
          {[{ value: <AnimatedNumber target={47} />, label: t.stat1 }, { value: <AnimatedNumber target={84} prefix="$" suffix="K" />, label: t.stat2 }, { value: <AnimatedNumber target={310000} />, label: t.stat3 }].map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, color: "#fff" }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 3, fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "clamp(16px, 2.5vw, 22px)", fontWeight: 700, color: "rgba(255,255,255,0.85)", marginTop: 24, letterSpacing: -0.5, animation: "fadeUp 0.6s ease-out 0.5s both" }}>
          {t.commission.split("50%")[0]}<span style={{ background: "linear-gradient(135deg, #10b981, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>50%</span>{t.commission.split("50%")[1]}
        </p>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "48px 20px", maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10, textAlign: "center" }}>{t.how_tag}</h2>
        <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, textAlign: "center", letterSpacing: -1, marginBottom: 36 }}>{t.how_h}</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {[{ step: "01", icon: "🎨", title: t.how1_t, desc: t.how1_d }, { step: "02", icon: "🔗", title: t.how2_t, desc: t.how2_d }, { step: "03", icon: "💰", title: t.how3_t, desc: t.how3_d }].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 14, padding: "28px 22px", position: "relative", overflow: "hidden", transition: "border-color 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; }}>
              <div style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 40, fontWeight: 800, color: "rgba(255,255,255,0.03)", position: "absolute", top: 10, right: 16 }}>{item.step}</div>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
              <h4 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{item.title}</h4>
              <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.45)" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CREATOR SHOWCASE */}
      <section style={{ padding: "48px 20px", maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#06b6d4", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10, textAlign: "center" }}>{t.partners_tag}</h2>
        <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, textAlign: "center", letterSpacing: -1, marginBottom: 12 }}>{t.partners_h}</h3>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", textAlign: "center", marginBottom: 28, maxWidth: 480, margin: "0 auto 28px" }}>{t.partners_sub}</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 24 }}>
          {["all", "tiktok", "instagram", "youtube"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, padding: "6px 14px", borderRadius: 7, border: "none", cursor: "pointer", background: activeTab === tab ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)", color: activeTab === tab ? "#10b981" : "rgba(255,255,255,0.4)" }}>
              {tab === "all" ? t.filter_all : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
          {filtered.map((c) => (
            <div key={c.name} onMouseEnter={() => setHoveredCreator(c.name)} onMouseLeave={() => setHoveredCreator(null)}
              style={{ background: hoveredCreator === c.name ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)", border: `1px solid ${hoveredCreator === c.name ? c.accent + "33" : "rgba(255,255,255,0.05)"}`, borderRadius: 14, padding: "20px 18px", transition: "all 0.3s ease" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: `${c.accent}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{c.avatar}</div>
                <div>
                  <div style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 700 }}>@{c.name}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 1 }}>{c.niche} · {c.followers} on {c.platform}</div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <div>
                  <div style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 22, fontWeight: 800, color: c.accent }}>${c.monthlyEarnings.toLocaleString()}</div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 1 }}>{t.mo_earnings}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>{c.weeklyClicks.toLocaleString()}</div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 1 }}>{t.clicks_wk}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 28 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowPopup(true); }} style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 700, color: "#07070b", background: "#10b981", padding: "12px 28px", borderRadius: 10, textDecoration: "none", cursor: "pointer" }}>{t.cta1}</a>
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="calculator" style={{ padding: "48px 20px", maxWidth: 560, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#f59e0b", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10, textAlign: "center" }}>{t.calc_tag}</h2>
        <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, textAlign: "center", letterSpacing: -1, marginBottom: 32 }}>{t.calc_h}</h3>
        <EarningsCalculator t={t} />
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowPopup(true); }} style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 700, color: "#07070b", background: "#10b981", padding: "12px 28px", borderRadius: 10, textDecoration: "none", cursor: "pointer" }}>{t.cta1}</a>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section style={{ padding: "48px 20px", maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#a78bfa", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10, textAlign: "center" }}>{t.get_tag}</h2>
        <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, textAlign: "center", letterSpacing: -1, marginBottom: 32 }}>{t.get_h}</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
          {[{ icon: "🎨", title: t.get1_t, desc: t.get1_d }, { icon: "📊", title: t.get2_t, desc: t.get2_d }, { icon: "💸", title: t.get3_t, desc: t.get3_d }, { icon: "🧪", title: t.get4_t, desc: t.get4_d }, { icon: "🤝", title: t.get5_t, desc: t.get5_d }, { icon: "📈", title: t.get6_t, desc: t.get6_d }].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12, padding: "24px 18px" }}>
              <div style={{ fontSize: 26, marginBottom: 12 }}>{item.icon}</div>
              <h4 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{item.title}</h4>
              <p style={{ fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.4)" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GETTING STARTED */}
      <section style={{ padding: "48px 20px", maxWidth: 800, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#ec4899", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10, textAlign: "center" }}>{t.start_tag}</h2>
        <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, textAlign: "center", letterSpacing: -1, marginBottom: 12 }}>{t.start_h}</h3>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textAlign: "center", marginBottom: 32, maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.7 }}>{t.start_sub}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[{ icon: "📌", title: t.s1_t, desc: t.s1_d }, { icon: "🎬", title: t.s2_t, desc: t.s2_d }, { icon: "✍️", title: t.s3_t, desc: t.s3_d }, { icon: "💬", title: t.s4_t, desc: t.s4_d }].map((tip, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12, padding: "18px 20px" }}>
              <div style={{ fontSize: 22, flexShrink: 0, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.03)", borderRadius: 9 }}>{tip.icon}</div>
              <div>
                <h4 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{tip.title}</h4>
                <p style={{ fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.4)" }}>{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowPopup(true); }} style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 700, color: "#07070b", background: "#10b981", padding: "12px 28px", borderRadius: 10, textDecoration: "none", cursor: "pointer" }}>{t.cta1}</a>
        </div>
      </section>

      {/* OPTIONAL BOOST */}
      <section style={{ padding: "0 20px 48px", maxWidth: 800, margin: "0 auto" }}>
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 18, padding: "28px 24px" }}>
          <div style={{ display: "inline-block", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 7, padding: "3px 10px", fontSize: 11, fontWeight: 600, color: "#10b981", marginBottom: 14, textTransform: "uppercase", letterSpacing: 1 }}>{t.opt_badge}</div>
          <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6 }}>{t.opt_h}</h3>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 20, lineHeight: 1.6 }}>{t.opt_sub}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 10 }}>
            {[{ icon: "💬", title: t.o1_t, desc: t.o1_d }, { icon: "📊", title: t.o2_t, desc: t.o2_d }, { icon: "🔁", title: t.o3_t, desc: t.o3_d }, { icon: "🎣", title: t.o4_t, desc: t.o4_d }].map((tip, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: 10, padding: "16px 14px" }}>
                <div style={{ fontSize: 20, marginBottom: 8 }}>{tip.icon}</div>
                <h4 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{tip.title}</h4>
                <p style={{ fontSize: 11, lineHeight: 1.6, color: "rgba(255,255,255,0.35)" }}>{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section style={{ padding: "0 20px 48px", maxWidth: 800, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#06b6d4", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10, textAlign: "center" }}>{t.trust_tag}</h2>
        <h3 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, textAlign: "center", letterSpacing: -1, marginBottom: 12 }}>{t.trust_h}</h3>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", textAlign: "center", marginBottom: 28, maxWidth: 500, margin: "0 auto 28px", lineHeight: 1.7 }}>{t.trust_sub}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          {[{ icon: "🔒", title: t.t1_t, desc: t.t1_d }, { icon: "🛡️", title: t.t2_t, desc: t.t2_d }, { icon: "↩️", title: t.t3_t, desc: t.t3_d }, { icon: "📋", title: t.t4_t, desc: t.t4_d }].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12, padding: "20px 16px" }}>
              <div style={{ fontSize: 24, marginBottom: 10 }}>{item.icon}</div>
              <h4 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{item.title}</h4>
              <p style={{ fontSize: 11, lineHeight: 1.6, color: "rgba(255,255,255,0.4)" }}>{item.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowPopup(true); }} style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 700, color: "#07070b", background: "#10b981", padding: "12px 28px", borderRadius: 10, textDecoration: "none", cursor: "pointer" }}>{t.cta1}</a>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "48px 20px", maxWidth: 700, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 28, fontWeight: 800, textAlign: "center", letterSpacing: -1, marginBottom: 28 }}>{t.faq_h}</h2>
        {[{ q: t.faq1_q, a: t.faq1_a }, { q: t.faq2_q, a: t.faq2_a }, { q: t.faq3_q, a: t.faq3_a }, { q: t.faq4_q, a: t.faq4_a }, { q: t.faq5_q, a: t.faq5_a }, { q: t.faq6_q, a: t.faq6_a }].map((item, i) => <FAQItem key={i} q={item.q} a={item.a} />)}
      </section>

      {/* CTA / APPLY */}
      <section id="apply" style={{ padding: "48px 20px 56px", textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
        <div style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(6,182,212,0.06) 100%)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: 20, padding: "36px 24px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -60, right: -60, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)" }} />
          <h2 style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: -1.5, marginBottom: 12 }}>{t.apply_h}</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, marginBottom: 28, maxWidth: 420, margin: "0 auto 28px" }}>{t.apply_sub}</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 12 }}>
            <a href="#" onClick={(e) => { e.preventDefault(); setShowPopup(true); }} style={{
              fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, fontWeight: 700, color: "#07070b",
              background: "#10b981", padding: "14px 36px", borderRadius: 11, textDecoration: "none", cursor: "pointer",
            }}>{t.cta1}</a>
          </div>
          <a href={DEMO_URL} style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>{t.apply_demo}</a>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 16 }}>{t.apply_fine}</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "20px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>{t.footer}</div>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Support"].map((link) => (
            <a key={link} href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", textDecoration: "none" }}>{link}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}