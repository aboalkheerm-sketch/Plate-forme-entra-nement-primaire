/* Serveur du site : comptes, invitations et progression de chaque joueur.
   Une seule base (Durable Object SQLite, stockée en Europe) suffit pour une famille et ses copains. */
import { DurableObject } from 'cloudflare:workers';
import { corriger } from './correcteur.js';

const COLS = new Set(['reponses', 'ecole', 'temps', 'reglages', 'club']);
const JOUR = 864e5;
const MAX_JOUEURS = 40, MAX_DOCS = 60000, MAX_DOC = 60000, PAGE = 1500, INVITES_OUVERTES = 5, CORRECTIONS_JOUR = 30;
const COOKIE = '__Host-ce2';

class Refus extends Error { constructor(statut, texte) { super(texte); this.statut = statut } }
const non = (statut, texte) => { throw new Refus(statut, texte) };
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const alea = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
/* code lisible, sans lettres qui se ressemblent */
const lisible = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x % 31]).join('');
const nettoie = t => String(t || '').normalize('NFC').replace(/[^\p{L}\p{N} '’.-]/gu, '').replace(/\s+/g, ' ').trim();
const cleDe = t => nettoie(t).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
/* le navigateur envoie une empreinte lente du code secret (PBKDF2), jamais le code lui-même */
const secretOk = s => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);

export class Base extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.essais = new Map();
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS comptes(id TEXT PRIMARY KEY, role TEXT NOT NULL, pseudo TEXT NOT NULL, cle TEXT NOT NULL UNIQUE, sel TEXT NOT NULL, hash TEXT NOT NULL,
        famille INTEGER NOT NULL DEFAULT 0, inviter INTEGER NOT NULL DEFAULT 0, cree INTEGER NOT NULL, vu INTEGER, rev INTEGER NOT NULL DEFAULT 0, nb INTEGER NOT NULL DEFAULT 0,
        echecs INTEGER NOT NULL DEFAULT 0, bloque INTEGER NOT NULL DEFAULT 0, corr_jour TEXT, corr_n INTEGER NOT NULL DEFAULT 0, secours TEXT);
      CREATE TABLE IF NOT EXISTS sessions(h TEXT PRIMARY KEY, compte TEXT NOT NULL, fin INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS invitations(code TEXT PRIMARY KEY, par TEXT NOT NULL, fin INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS docs(compte TEXT NOT NULL, c TEXT NOT NULL, id TEXT NOT NULL, data TEXT, rev INTEGER NOT NULL, PRIMARY KEY(compte, c, id)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS docs_rev ON docs(compte, rev);`);
  }
  un(q, ...a) { return this.sql.exec(q, ...a).toArray()[0] || null }
  tous(q, ...a) { return this.sql.exec(q, ...a).toArray() }

  /* ----- limites contre les essais au hasard ----- */
  frein(ip) {
    const t = Date.now(); if (this.essais.size > 5000) this.essais.clear();
    const e = this.essais.get(ip); if (!e || e.fin < t) { this.essais.set(ip, { n: 1, fin: t + 15 * 6e4 }); return }
    if (++e.n > 40) non(429, 'Trop d’essais. Attends un quart d’heure.');
  }
  async verifie(cle, secret, champ = 'hash') {
    const faux = 'Surnom ou code secret incorrect.';
    if (!secretOk(secret)) non(400, faux);
    const c = this.un('SELECT * FROM comptes WHERE cle=?', cle);
    if (!c || !c[champ]) non(401, faux);
    if (c.bloque > Date.now()) non(429, 'Trop d’erreurs sur ce compte. Attends un quart d’heure.');
    if (await sha(c.sel + secret) !== c[champ]) {
      const n = this.un('SELECT echecs FROM comptes WHERE id=?', c.id).echecs + 1;
      this.sql.exec('UPDATE comptes SET echecs=?, bloque=? WHERE id=?', n >= 8 ? 0 : n, n >= 8 ? Date.now() + 15 * 6e4 : 0, c.id);
      non(401, faux);
    }
    if (c.echecs) this.sql.exec('UPDATE comptes SET echecs=0 WHERE id=?', c.id);
    return c;
  }

  /* ----- sessions ----- */
  async ouvrir(c) {
    const jeton = alea(32), h = await sha(jeton), duree = c.role === 'parent' ? 30 * JOUR : 180 * JOUR;
    this.sql.exec('DELETE FROM sessions WHERE fin<?', Date.now());
    this.sql.exec('INSERT INTO sessions VALUES(?,?,?)', h, c.id, Date.now() + duree);
    return { compte: this.vue(c), cookie: `${COOKIE}=${jeton}; Path=/; Max-Age=${duree / 1000}; HttpOnly; Secure; SameSite=Lax` };
  }
  async qui(jeton) {
    if (!jeton) return null;
    return this.un('SELECT c.* FROM sessions s JOIN comptes c ON c.id=s.compte WHERE s.h=? AND s.fin>?', await sha(jeton), Date.now());
  }
  vue(c) { return { id: c.id, role: c.role, pseudo: c.pseudo, famille: !!c.famille, inviter: !!c.inviter } }

  async creer({ role, pseudo, secret, famille, inviter }) {
    const nom = nettoie(pseudo), cle = cleDe(pseudo);
    if (cle.length < 2 || nom.length > 20) non(400, 'Le surnom doit avoir entre 2 et 20 lettres.');
    if (role !== 'parent' && cle === 'parent') non(400, 'Ce surnom est réservé.');
    if (!secretOk(secret)) non(400, 'Code secret illisible.');
    const sel = alea(16), hash = await sha(sel + secret);
    if (this.un('SELECT id FROM comptes WHERE cle=?', cle)) non(409, 'Ce surnom est déjà pris. Choisis-en un autre.');
    if (this.un('SELECT count(*) n FROM comptes').n > MAX_JOUEURS) non(409, 'Le site est complet.');
    const id = alea(8);
    this.sql.exec('INSERT INTO comptes(id,role,pseudo,cle,sel,hash,famille,inviter,cree) VALUES(?,?,?,?,?,?,?,?,?)', id, role, nom, cle, sel, hash, famille ? 1 : 0, inviter ? 1 : 0, Date.now());
    if (role === 'joueur') this.ecrire(id, [{ c: 'reglages', id: 'main', d: { id: 'main', pseudo: nom } }]);
    return this.un('SELECT * FROM comptes WHERE id=?', id);
  }

  /* ----- documents : chaque écriture prend un numéro, le navigateur demande ce qui a changé depuis le sien ----- */
  ecrire(compte, ops) {
    this.ctx.storage.transactionSync(() => {
      let { rev, nb } = this.un('SELECT rev, nb FROM comptes WHERE id=?', compte);
      for (const o of ops) {
        if (!o || !COLS.has(o.c) || typeof o.id !== 'string' || !o.id || o.id.length > 120) non(400, 'Donnée refusée.');
        const data = o.d == null ? null : JSON.stringify(o.d);
        if (data && (data.length > MAX_DOC || typeof o.d !== 'object')) non(400, 'Donnée trop grande.');
        const a = this.un('SELECT data FROM docs WHERE compte=? AND c=? AND id=?', compte, o.c, o.id);
        if (a ? a.data === data : data == null) continue;
        if (!a && ++nb > MAX_DOCS) non(413, 'La mémoire de ce joueur est pleine.');
        this.sql.exec('INSERT INTO docs VALUES(?,?,?,?,?) ON CONFLICT(compte,c,id) DO UPDATE SET data=excluded.data, rev=excluded.rev', compte, o.c, o.id, data, ++rev);
      }
      this.sql.exec('UPDATE comptes SET rev=?, nb=? WHERE id=?', rev, nb, compte);
    });
  }
  synchro(moi, b) {
    let cible = moi.id;
    if (moi.role === 'parent') cible = this.enfant(b.joueur).id; else this.sql.exec('UPDATE comptes SET vu=? WHERE id=?', Date.now(), moi.id);
    if (Array.isArray(b.ops) && b.ops.length) { if (b.ops.length > 300) non(400, 'Envoi trop grand.'); this.ecrire(cible, b.ops) }
    const depuis = Math.max(0, Math.floor(+b.depuis || 0));
    const l = this.tous('SELECT c, id, data, rev FROM docs WHERE compte=? AND rev>? ORDER BY rev LIMIT ?', cible, depuis, PAGE);
    const rev = l.length ? l[l.length - 1].rev : Math.max(depuis, 0);
    /* assemblé à la main : les données sont déjà du JSON */
    return `{"rev":${rev},"suite":${l.length === PAGE},"docs":[${l.map(x => `{"c":"${x.c}","id":${JSON.stringify(x.id)},"d":${x.data ?? 'null'}}`).join(',')}]}`;
  }
  enfant(id) {
    const c = this.un('SELECT * FROM comptes WHERE id=? AND role=?', String(id || ''), 'joueur');
    if (!c) non(404, 'Joueur introuvable.');
    if (!c.famille) non(403, 'Le suivi détaillé est réservé aux enfants de la famille.');
    return c;
  }

  invitation(code) {
    const i = this.un('SELECT i.code, c.pseudo, c.role FROM invitations i JOIN comptes c ON c.id=i.par WHERE i.code=? AND i.fin>?', String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), Date.now());
    if (!i) non(404, 'Cette invitation n’existe pas ou n’est plus valable.');
    return i;
  }

  async appel(nom, b, jeton, ip) {
    try {
      const r = await this.traite(nom, b && typeof b === 'object' ? b : {}, jeton, ip);
      return typeof r === 'string' ? { json: r } : { json: JSON.stringify(r.corps ?? r), cookie: r.cookie };
    } catch (e) {
      if (e instanceof Refus) return { statut: e.statut, json: JSON.stringify({ erreur: e.message }) };
      throw e;
    }
  }
  async traite(nom, b, jeton, ip) {
    const moi = await this.qui(jeton);
    const entre = async (c, plus) => { const s = await this.ouvrir(c); return { corps: { compte: s.compte, ...plus }, cookie: s.cookie } };
    switch (nom) {
      case 'etat': return { app: 'ce2', installe: !!this.un("SELECT id FROM comptes WHERE role='parent'"), compte: moi ? this.vue(moi) : null };
      case 'installer': {
        this.frein(ip);
        const secours = lisible(16);
        if (this.un("SELECT id FROM comptes WHERE role='parent'")) non(409, 'Le compte parent existe déjà.');
        const c = await this.creer({ role: 'parent', pseudo: 'Parent', secret: b.secret, inviter: true });
        this.sql.exec('UPDATE comptes SET secours=? WHERE id=?', await sha(c.sel + secours), c.id);
        return entre(c, { secours });
      }
      case 'connexion': this.frein(ip); return entre(await this.verifie(cleDe(b.pseudo), b.secret));
      case 'recuperer': {
        this.frein(ip);
        const c = this.un("SELECT * FROM comptes WHERE role='parent'"); if (!c || !secretOk(b.secret)) non(400, 'Demande refusée.');
        if (await sha(c.sel + String(b.secours || '').toUpperCase().replace(/[^A-Z0-9]/g, '')) !== c.secours) non(401, 'Code de secours incorrect.');
        await this.changeSecret(c, b.secret); return entre(c);
      }
      case 'deconnexion': if (jeton) this.sql.exec('DELETE FROM sessions WHERE h=?', await sha(jeton)); return { corps: { ok: true }, cookie: `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` };
      case 'invitation': { this.frein(ip); const i = this.invitation(b.code); return { par: i.role === 'parent' ? 'un parent' : i.pseudo } }
      case 'inscrire': {
        this.frein(ip);
        const i = this.invitation(b.code);
        const c = await this.creer({ role: 'joueur', pseudo: b.pseudo, secret: b.secret });
        this.sql.exec('DELETE FROM invitations WHERE code=?', i.code);
        return entre(c);
      }
    }
    if (!moi) non(401, 'Connecte-toi d’abord.');
    if (nom === 'sync') return this.synchro(moi, b);
    if (nom === 'inviter') {
      if (!moi.inviter) non(403, 'Seul le propriétaire du site peut inviter.');
      this.sql.exec('DELETE FROM invitations WHERE fin<?', Date.now());
      if (this.un('SELECT count(*) n FROM invitations WHERE par=?', moi.id).n >= INVITES_OUVERTES) this.sql.exec('DELETE FROM invitations WHERE code=(SELECT code FROM invitations WHERE par=? ORDER BY fin LIMIT 1)', moi.id);
      const code = lisible(10); this.sql.exec('INSERT INTO invitations VALUES(?,?,?)', code, moi.id, Date.now() + 14 * JOUR);
      return { code };
    }
    if (nom === 'quota') { /* appelé par la correction automatique */
      const j = new Date().toISOString().slice(0, 10), n = moi.corr_jour === j ? moi.corr_n : 0;
      if (n >= CORRECTIONS_JOUR) non(429, 'Assez de corrections pour aujourd’hui.');
      this.sql.exec('UPDATE comptes SET corr_jour=?, corr_n=? WHERE id=?', j, n + 1, moi.id); return { ok: true };
    }
    if (moi.role !== 'parent') non(403, 'Réservé au parent.');
    const joueur = () => this.un("SELECT * FROM comptes WHERE id=? AND role='joueur'", String(b.id || '')) || non(404, 'Joueur introuvable.');
    switch (nom) {
      case 'joueurs': return { joueurs: this.tous("SELECT id, pseudo, famille, inviter, cree, vu, (SELECT count(*) FROM docs d WHERE d.compte=comptes.id AND d.c='reponses' AND d.data IS NOT NULL) reponses FROM comptes WHERE role='joueur' ORDER BY famille DESC, cree") };
      case 'joueur-creer': return this.vue(await this.creer({ role: 'joueur', pseudo: b.pseudo, secret: b.secret, famille: true, inviter: true }));
      case 'joueur-secret': await this.changeSecret(joueur(), b.secret); return { ok: true };
      case 'joueur-inviter': this.sql.exec('UPDATE comptes SET inviter=? WHERE id=?', b.oui ? 1 : 0, joueur().id); return { ok: true };
      case 'joueur-supprimer': {
        const c = joueur();
        this.ctx.storage.transactionSync(() => { for (const [t, k] of [['docs', 'compte'], ['sessions', 'compte'], ['invitations', 'par'], ['comptes', 'id']]) this.sql.exec(`DELETE FROM ${t} WHERE ${k}=?`, c.id) });
        return { ok: true };
      }
      case 'importer': { const c = this.enfant(b.id); if (!Array.isArray(b.ops) || b.ops.length > 300) non(400, 'Envoi trop grand.'); this.ecrire(c.id, b.ops); return { ok: true } }
      case 'parent-secret': await this.verifie(moi.cle, b.ancien); await this.changeSecret(moi, b.secret); return entre(moi);
    }
    non(404, 'Adresse inconnue.');
  }
  async changeSecret(c, secret) {
    if (!secretOk(secret)) non(400, 'Code secret illisible.');
    const h = await sha(c.sel + secret);
    this.sql.exec('UPDATE comptes SET hash=?, echecs=0, bloque=0 WHERE id=?', h, c.id);
    this.sql.exec('DELETE FROM sessions WHERE compte=?', c.id);
  }
}

const base = env => {
  let ns = env.BASE;
  if (!env.LOCAL) ns = ns.jurisdiction('eu'); /* données gardées dans l’Union européenne */
  return ns.getByName('site');
};
const repond = (json, statut = 200, plus) => new Response(json, { status: statut, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...plus } });
const erreur = (statut, texte) => repond(JSON.stringify({ erreur: texte }), statut);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const nom = url.pathname.slice(5);
    if (nom === 'quota') return erreur(404, 'Adresse inconnue.');
    /* un autre site ne peut pas appeler celui-ci à la place de l’enfant */
    const origine = req.headers.get('origin');
    if (req.method !== 'POST' || req.headers.get('x-ce2') !== '1' || (origine && new URL(origine).host !== url.host)) return erreur(403, 'Demande refusée.');
    if (+(req.headers.get('content-length') || 0) > 4e6) return erreur(413, 'Envoi trop grand.');
    let b; try { b = await req.json() } catch { return erreur(400, 'Demande illisible.') }
    const jeton = (req.headers.get('cookie') || '').match(new RegExp(`${COOKIE}=([0-9a-f]{64})`))?.[1] || '';
    const ip = req.headers.get('cf-connecting-ip') || 'local';
    try {
      const db = base(env);
      if (nom === 'correction') {
        if (!env.ANTHROPIC_API_KEY) return erreur(503, 'Correction automatique non installée.');
        const txt = typeof b.demande === 'string' ? b.demande : '';
        if (!txt || txt.length > 9000) return erreur(400, 'Texte trop long.');
        const q = await db.appel('quota', {}, jeton, ip); if (q.statut) return repond(q.json, q.statut);
        return await corriger(env, txt, repond, erreur);
      }
      const r = await db.appel(nom, b, jeton, ip);
      if (nom === 'etat') r.json = r.json.replace(/}$/, `,"ia":${!!env.ANTHROPIC_API_KEY}}`);
      return repond(r.json, r.statut || 200, r.cookie ? { 'set-cookie': r.cookie } : undefined);
    } catch (e) {
      console.error(nom, e && e.message);
      return erreur(500, 'Le serveur n’a pas répondu correctement. Réessaie.');
    }
  }
};
