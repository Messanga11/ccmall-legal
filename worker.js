// ccmall-legal — Worker légal pour l'app Facebook ccmall (App ID 879883638055036)
// Routes: / (index), /privacy, /terms, /data-deletion, POST /fb-delete (callback de suppression)
const APP = 'ccmall (App ID 879883638055036)';
const EMAIL = 'contact.cmmall@gmail.com';
const BASE = 'https://ccmall-legal.ndazoomessanga.workers.dev';
const DATE = '18 décembre 2026';

function page(title, body) {
  return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>' + title + ' — ccmall</title>'
    + '<style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:0;background:#f6f7fb;color:#1c2333}'
    + 'main{max-width:760px;margin:0 auto;padding:32px 20px 64px}h1{font-size:1.6em}h2{font-size:1.15em;margin-top:1.6em}'
    + '.card{background:#fff;border:1px solid #e3e6ef;border-radius:12px;padding:28px 26px;line-height:1.65}'
    + 'nav{display:flex;gap:14px;flex-wrap:wrap;padding:14px 20px;background:#1b1f3a}nav a{color:#dfe3ff;text-decoration:none;font-size:.95em}'
    + 'footer{margin-top:28px;font-size:.85em;color:#6b7280}code{background:#eef1f8;padding:1px 5px;border-radius:4px}</style></head><body>'
    + '<nav><strong style="color:#fff">ccmall</strong><a href="' + BASE + '/privacy">Confidentialité</a>'
    + '<a href="' + BASE + '/terms">Conditions</a><a href="' + BASE + '/data-deletion">Suppression des données</a></nav>'
    + '<main><div class="card">' + body + '<footer>' + APP + ' · Dernière mise à jour : ' + DATE
    + ' · Contact : ' + EMAIL + '</footer></div></main></body></html>';
}

const INDEX = page('Documents légaux', '<h1>Documents légaux — ccmall</h1>'
  + '<p>Politique de confidentialité, conditions d\'utilisation et procédure de suppression des données pour l\'application ' + APP + '.</p>'
  + '<ul><li><a href="/privacy">Politique de confidentialité</a></li>'
  + '<li><a href="/terms">Conditions d\'utilisation (CGU)</a></li>'
  + '<li><a href="/data-deletion">Suppression des données utilisateur</a></li></ul>');

const PRIVACY = page('Politique de confidentialité', '<h1>Politique de confidentialité</h1><p><em>En vigueur depuis le ' + DATE + '</em></p>'
  + '<h2>1. Qui nous sommes</h2><p>ccmall est une application de commerce en ligne. Cette politique décrit comment nous traitons vos données personnelles lorsque vous utilisez l\'application ' + APP + ', notamment via la Connexion Facebook.</p>'
  + '<h2>2. Données que nous collectons</h2><ul>'
  + '<li><strong>Via la Connexion Facebook</strong> (avec votre accord) : votre nom, votre photo de profil et votre adresse e-mail (autorisations <code>public_profile</code> et <code>email</code>).</li>'
  + '<li><strong>Données de compte et de commande</strong> : identifiants de compte, articles commandés, historique de commandes, préférences.</li>'
  + '<li><strong>Données techniques</strong> : journaux de connexion, type d\'appareil et de navigateur, identifiants de session temporaires.</li></ul>'
  + '<p>Nous ne collectons aucun numéro de carte bancaire : les paiements, s\'il y en a, sont traités par des prestataires de paiement agréés.</p>'
  + '<h2>3. Comment nous utilisons vos données</h2><ul>'
  + '<li>Créer et gérer votre compte et vos commandes ;</li>'
  + '<li>Vous identifier de façon fiable (Connexion Facebook) ;</li>'
  + '<li>Répondre à vos demandes d\'assistance ;</li>'
  + '<li>Assurer la sécurité du service (prévention des fraudes et des abus) ;</li>'
  + '<li>Améliorer l\'application sur la base de statistiques agrégées.</li></ul>'
  + '<p>Nous ne vendons pas vos données personnelles et ne les utilisons pas à des fins publicitaires tiers.</p>'
  + '<h2>4. Partage des données</h2><p>Nous ne partageons vos données qu\'avec : notre hébergeur (Cloudflare, Inc.) pour l\'exécution technique du service ; les prestataires de paiement, le cas échéant ; les autorités compétentes si la loi l\'exige. Les données reçues de Facebook ne sont ni revendues ni transférées à des fins publicitaires.</p>'
  + '<h2>5. Conservation</h2><p>Nous conservons vos données aussi longtemps que votre compte est actif, puis pendant la durée nécessaire à nos obligations légales et comptables. À la demande de suppression, les données personnelles sont supprimées dans un délai maximal de 30 jours, hors données que la loi nous oblige à conserver.</p>'
  + '<h2>6. Vos droits et choix</h2><p>Vous pouvez demander l\'accès, la rectification ou la suppression de vos données, ou retirer votre consentement à tout moment : '
  + '<ul><li>en supprimant l\'application « ccmall » depuis Facebook (Paramètres → Applications et sites Web) ;</li>'
  + '<li>en nous écrivant à ' + EMAIL + ' (objet : « Suppression » ou « Données personnelles »).</li></ul>'
  + '<p>La procédure détaillée est décrite sur la page <a href="/data-deletion">Suppression des données</a>.</p>'
  + '<h2>7. Sécurité</h2><p>Les communications sont chiffrées (HTTPS). L\'accès aux données est limité aux personnes autorisées. Aucune donnée sensible de paiement n\'est stockée sur nos systèmes.</p>'
  + '<h2>8. Enfants</h2><p>Le service n\'est pas destiné aux moins de 13 ans. Si vous pensez qu\'un enfant nous a transmis des données, contactez-nous : nous les supprimerons.</p>'
  + '<h2>9. Modifications</h2><p>En cas de modification substantielle de cette politique, nous informerons les utilisateurs par un avis dans l\'application et mettrons à jour la date ci-dessus.</p>'
  + '<h2>10. Contact</h2><p>Questions, demandes d\'accès ou de suppression : <strong>' + EMAIL + '</strong>.</p>');

const TERMS = page('Conditions d\'utilisation', '<h1>Conditions d\'utilisation (CGU)</h1><p><em>En vigueur depuis le ' + DATE + '</em></p>'
  + '<h2>1. Objet</h2><p>Les présentes conditions régissent l\'utilisation de l\'application ' + APP + ' (ci-après « le Service »), une boutique en ligne permettant de découvrir des produits et de passer des commandes.</p>'
  + '<h2>2. Compte</h2><p>Vous pouvez créer un compte via la Connexion Facebook ou par e-mail. Vous vous engagez à fournir des informations exactes, à garder vos identifiants confidentiels et à ne pas céder votre compte.</p>'
  + '<h2>3. Utilisation acceptable</h2><p>Il est interdit d\'utiliser le Service pour : commettre des fraudes ou usurper une identité ; contourner les mesures de sécurité ; harceler ou porter atteinte aux droits d\'autrui ; automatiser l\'accès au Service de manière abusive ; enfreindre toute loi applicable.</p>'
  + '<h2>4. Commandes et paiements</h2><p>Les prix sont indiqués lors de la commande. Les paiements sont traités par des prestataires agréés ; nous ne stockons aucune donnée de carte bancaire. Les conditions de livraison et de retour sont celles communiquées au moment de l\'achat. Les commandes frauduleuses peuvent être annulées.</p>'
  + '<h2>5. Propriété intellectuelle</h2><p>Les contenus, logos et éléments du Service sont protégés. Toute reproduction non autorisée est interdite.</p>'
  + '<h2>6. Disponibilité et avertissements</h2><p>Le Service est fourni « en l\'état » et « selon disponibilité ». Nous nous efforçons d\'assurer sa continuité mais ne garantissons pas un fonctionnement sans interruption ni erreur.</p>'
  + '<h2>7. Limitation de responsabilité</h2><p>Dans la mesure permise par la loi, notre responsabilité est limitée aux dommages directs, à l\'exclusion des dommages indirects (perte de profits, de données), et ne saurait excéder les montants versés par l\'utilisateur au cours des 12 derniers mois, sauf faute grave ou violation des droits fondamentaux prévue par la loi applicable.</p>'
  + '<h2>8. Résiliation</h2><p>Vous pouvez cesser d\'utiliser le Service et demander la suppression de votre compte à tout moment. Nous pouvons suspendre ou résilier un compte en cas de violation des présentes conditions, après notification si la loi le permet.</p>'
  + '<h2>9. Modifications des CGU</h2><p>Nous pouvons modifier ces conditions ; les modifications substantielles seront notifiées dans l\'application avec un préavis raisonnable avant leur entrée en vigueur.</p>'
  + '<h2>10. Droit applicable et litiges</h2><p>Les présentes conditions sont régies par le droit camerounais. Tout litige sera d\'abord traité à l\'amiable à l\'adresse ci-dessous.</p>'
  + '<h2>11. Contact</h2><p><strong>' + EMAIL + '</strong></p>');

const DELETE = page('Suppression des données', '<h1>Suppression des données utilisateur</h1>'
  + '<p>Vous pouvez demander la suppression des données associées à votre compte ' + APP + ' à tout moment. Trois méthodes :</p>'
  + '<h2>1. Depuis Facebook</h2><p>Facebook → Paramètres et confidentialité → Paramètres → <strong>Applications et sites Web</strong> → « ccmall » → <strong>Supprimer</strong>. Facebook supprime les données partagées via la Connexion Facebook ; nous supprimons ensuite nos propres données correspondantes.</p>'
  + '<h2>2. Par e-mail</h2><p>Écrivez à <strong>' + EMAIL + '</strong> avec l\'objet « Suppression » en indiquant le nom et l\'e-mail du compte. Traitement sous 30 jours maximum, avec confirmation par e-mail.</p>'
  + '<h2>3. Demande automatisée (callback)</h2><p>Si vous lancez la suppression depuis l\'application, notre système traite automatiquement la demande via le point de terminaison <code>/fb-delete</code> et vous fournit un code de confirmation ainsi qu\'un lien de suivi. Les demandes sont traitées sous 30 jours maximum.</p>'
  + '<h2>Ce qui est supprimé</h2><ul><li>Données reçues via la Connexion Facebook (nom, photo, e-mail) ;</li><li>Profil et préférences du compte ;</li><li>Données techniques associées.</li></ul>'
  + '<p>Sont conservées, si la loi l\'exige, certaines informations comptables liées à des commandes passées, pendant la durée légale, après anonymisation de votre identité.</p>');

async function fbDelete(req) {
  let form;
  try { form = await req.formData(); } catch (e) { return json({ error: 'invalid_request' }, 400); }
  const signed = form.get('signed_request');
  if (!signed || typeof signed !== 'string') return json({ error: 'missing_signed_request' }, 400);
  const secret = typeof FB_APP_SECRET !== 'undefined' ? FB_APP_SECRET : null;
  if (!secret) return json({ error: 'not_configured' }, 503);
  const parts = signed.split('.');
  if (parts.length !== 2) return json({ error: 'invalid_signed_request' }, 400);
  const dec = s => atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  let payload;
  try { payload = JSON.parse(dec(parts[1])); } catch (e) { return json({ error: 'invalid_payload' }, 400); }
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  const sig = Uint8Array.from(dec(parts[0]), c => c.charCodeAt(0));
  const ok = await crypto.subtle.verify('HMAC', key, sig, new TextEncoder().encode(parts[1]));
  if (!ok) return json({ error: 'invalid_signature' }, 403);
  const code = 'ccm-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  const uid = payload && payload.user_id ? payload.user_id : 'unknown';
  console.log('DELETION_REQUEST user_id=' + uid + ' code=' + code);
  return json({ url: BASE + '/data-deletion?confirm=' + code, confirmation_code: code }, 200);
}

function json(obj, status) { return new Response(JSON.stringify(obj), { status: status || 200, headers: { 'content-type': 'application/json' } }); }

async function handle(req) {
  const u = new URL(req.url);
  const p = u.pathname.replace(/\/+$/, '') || '/';
  if (req.method === 'POST' && p === '/fb-delete') return fbDelete(req);
  if (req.method !== 'GET') return json({ error: 'method_not_allowed' }, 405);
  let html;
  if (p === '/' || p === '/index.html') html = INDEX;
  else if (p === '/privacy') html = PRIVACY;
  else if (p === '/terms') html = TERMS;
  else if (p === '/data-deletion') { html = DELETE; const c = u.searchParams.get('confirm'); if (c) html = html.replace('<h1>', '<h1>').replace('<h2>1. Depuis Facebook</h2>', '<p style="background:#e6f6ea;border:1px solid #b7e2c3;border-radius:8px;padding:10px 14px">Demande enregistrée — code de confirmation : <strong>' + c + '</strong>. Conservez ce code. Traitement sous 30 jours.</p><h2>1. Depuis Facebook</h2>'); }
  else return json({ error: 'not_found' }, 404);
  return new Response(html, { headers: { 'content-type': 'text/html;charset=utf-8' } });
}

addEventListener('fetch', e => { e.respondWith(handle(e.request)); });
