// remind-push — notifications planifiées (appelée toutes les 5 min par pg_cron)
import webpush from "npm:web-push@3.6.7";
import { createClient } from "jsr:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const TZ = "Europe/Paris";
const DELOAD: Record<string, string> = { fre: "2026-12-14" };
// qui affronte qui : Fré <-> Oli, Oli <-> Darli
const PAIRS: Record<string, string[]> = { fre: ["oli"], oli: ["fre", "dar"], dar: ["oli"] };

function paris(d = new Date()) {
  const p: Record<string, string> = {};
  for (const x of new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }).formatToParts(d)) p[x.type] = x.value;
  return { date: `${p.year}-${p.month}-${p.day}`, h: +p.hour, wd: p.weekday };
}
function addDays(iso: string, n: number) { const t = new Date(iso + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
function monday(iso: string) { const d = new Date(iso + "T12:00:00Z").getUTCDay(); return addDays(iso, -((d + 6) % 7)); }
const uniq = (a: any[]) => [...new Map(a.map((m) => [m.owner + "|" + m.tag, { ...m, at: new Date().toISOString() }])).values()];
const pts = (n: number) => `${n} pt${n > 1 ? "s" : ""}`;

Deno.serve(async (req) => {
  const { data: sec } = await sb.from("app_secrets").select("key,value");
  const S = Object.fromEntries((sec || []).map((r: any) => [r.key, r.value]));
  if (!S.hook || req.headers.get("x-hook") !== S.hook) return new Response("unauthorized", { status: 401 });
  webpush.setVapidDetails("https://theolish.github.io/wolfpack-app/", S.vapid_pub, S.vapid_priv);

  const url = new URL(req.url);
  const dry = url.searchParams.get("dry") === "1";
  const testApp = url.searchParams.get("test");
  const ev = url.searchParams.get("ev");
  let body: any = {};
  try { body = await req.json(); } catch (_) { /* vide */ }

  const [{ data: members }, { data: states }, { data: drafts }, { data: sentRows }] = await Promise.all([
    sb.from("members").select("user_id,name,app"),
    sb.from("state").select("owner,key,data").in("key", ["push", "duel"]),
    sb.from("logs").select("id,owner,data").eq("data->>status", "draft"),
    sb.from("notif_log").select("owner,tag"),
  ]);
  const st = (o: string, k: string) => (states || []).find((r: any) => r.owner === o && r.key === k)?.data;
  const sent = new Set((sentRows || []).map((r: any) => r.owner + "|" + r.tag));
  const now = Date.now(), P = paris(), ws = monday(P.date), lastWs = addDays(ws, -7);
  const soft = P.h >= 8 && P.h < 23; // 22 h : seulement le rappel des quêtes
  const out: any[] = [], marks: any[] = [];

  async function send(u: any, tag: string, title: string, body: string) {
    const push = st(u.user_id, "push");
    out.push({ to: u.name, tag, title, body });
    marks.push({ owner: u.user_id, tag });
    if (dry || !push?.subs?.length) return;
    for (const sub of push.subs) {
      try { await webpush.sendNotification(sub, JSON.stringify({ title, body, app: u.app, tag: tag.split(":")[0] }), { TTL: 6 * 3600 }); }
      catch (e) { out.push({ to: u.name, err: String((e as any)?.statusCode || e) }); }
    }
  }
  const mark = (u: any, tag: string) => marks.push({ owner: u.user_id, tag });
  const has = (u: any, tag: string) => sent.has(u.user_id + "|" + tag);

  const M = members || [];
  const opps = (u: any) => (PAIRS[u.app] || []).map((a) => M.find((m: any) => m.app === a)).filter(Boolean);

  // Séance bouclée : appelée par le déclencheur sur la table state
  if (ev === "session") {
    const x = M.find((m: any) => m.user_id === body.owner), d = x ? st(x.user_id, "duel") : null;
    const logs = (d?.logs || []).slice().sort((a: any, b: any) => String(b.date).localeCompare(String(a.date)));
    const last = logs[0];
    if (x && d?.rev && last && last.date >= addDays(P.date, -1)) {
      for (const u of M.filter((m: any) => (PAIRS[m.app] || []).includes(x.app))) {
        const tag = "sess:" + x.app + ":" + d.rev;
        if (!has(u, tag) && st(u.user_id, "push")?.subs?.length) await send(u, tag, `🔥 ${x.name} a bouclé sa séance`, `${last.n || "Séance"} terminée. Regarde le duel !`);
      }
      // Duels entre amis (code d'invitation)
      const { data: L } = await sb.from("links").select("a,b").or(`a.eq.${x.user_id},b.eq.${x.user_id}`);
      for (const l of L || []) {
        const u = M.find((m: any) => m.user_id === (l.a === x.user_id ? l.b : l.a));
        if (!u || (PAIRS[u.app] || []).includes(x.app)) continue;
        const tag = "sess:" + x.user_id.slice(0, 8) + ":" + d.rev;
        if (!has(u, tag) && st(u.user_id, "push")?.subs?.length) await send(u, tag, `🔥 ${x.name} a bouclé sa séance`, `${last.n || "Séance"} terminée. Regarde votre duel !`);
      }
    }
    if (!dry && marks.length) await sb.from("notif_log").upsert(uniq(marks), { onConflict: "owner,tag" });
    return new Response(JSON.stringify({ ev, out: out.map(({ to, tag, err }) => ({ to, tag, err })) }), { headers: { "content-type": "application/json" } });
  }

  for (const u of M) {
    if (!st(u.user_id, "push")?.subs?.length) continue;
    if (testApp === u.app) { await send(u, "test:" + now, "Notifications activées ✅", "Maître Nezumi pourra te prévenir même quand ton téléphone est en veille."); continue; }
    if (testApp) continue;

    // 1) Séance commencée il y a 1 h 30 (pas soumis aux heures calmes ni au plafond)
    for (const l of (drafts || []).filter((x: any) => x.owner === u.user_id)) {
      const t0 = +l.data?.t0 || 0, tag = "r90:" + l.id;
      if (!t0 || l.data?.rem90 || has(u, tag)) continue;
      if (now - t0 >= 90 * 60e3 && now - t0 < 6 * 3600e3)
        await send(u, tag, "⏱️ Séance commencée il y a 1 h 30", "Note tes dernières séries et appuie sur « Terminer la séance » pour qu'elle compte dans le duel.");
    }

    const me = st(u.user_id, "duel");
    // Pause (Gymonsters, recueil) : aucun rappel tant que la pause dure
    if ((me?.pz || []).some((p: any) => p.f <= P.date && P.date < p.t)) continue;
    // Initialisation par adversaire : on mémorise son état actuel sans notifier
    const fresh: string[] = [];
    for (const o of opps(u)) {
      const od = st(o.user_id, "duel"), legacy = o.app === "fre" || (o.app === "oli" && u.app === "fre");
      if (!has(u, "init:" + o.app)) {
        mark(u, "init:" + o.app); fresh.push(o.app);
        if (od) { mark(u, `lvl:${o.app}:${od.lvl | 0}`); mark(u, `pr:${o.app}:${od.pr | 0}`); }
        if (legacy && has(u, "init")) fresh.pop(); // Fré/Oli déjà initialisés avant la ligue : rien à rattraper
      }
    }
    if (!soft) continue;
    const today = (sentRows || []).filter((r: any) => r.owner === u.user_id && r.tag.startsWith(P.date + "|")).length
      + marks.filter((m) => m.owner === u.user_id && m.tag.startsWith(P.date + "|")).length;
    let left = 2 - today;
    const daily = async (kind: string, title: string, body: string) => {
      const tag = P.date + "|" + kind;
      if (left <= 0 || has(u, tag)) return false;
      left--; await send(u, tag, title, body); return true;
    };

    for (const o of opps(u)) {
      const od = st(o.user_id, "duel"), sfx = o.app === "fre" || u.app === "fre" ? "" : "|" + o.app;
      // 2) Résultat du duel le lundi matin
      if (P.wd === "Mon" && P.h >= 9 && P.h < 13 && me && od) {
        const a = me.wk?.[lastWs], b = od.wk?.[lastWs];
        if (typeof a === "number" && typeof b === "number")
          await daily("result" + sfx, a > b ? `🏆 Semaine gagnée contre ${o.name} !` : a < b ? `${o.name} remporte la semaine` : `Égalité avec ${o.name}`,
            a > b ? `Tu bats ${o.name} ${a} à ${b}. Nouvelle semaine, nouveau duel.` : a < b ? `${b} à ${a}. Revanche cette semaine ?` : `${a} partout. On départage cette semaine ?`);
      }
      // 4) Duel serré le dimanche soir
      if (P.wd === "Sun" && P.h >= 18 && P.h < 21 && me && od) {
        const a = me.wk?.[ws], b = od.wk?.[ws];
        if (typeof a === "number" && typeof b === "number" && Math.abs(a - b) <= 80)
          await daily("close" + sfx, "⚔️ Duel serré",
            a < b ? `Tu es à ${pts(b - a)} de ${o.name}. Il reste quelques heures pour passer devant.` : a > b ? `Tu mènes de ${pts(a - b)} sur ${o.name}. Tiens bon jusqu'à minuit.` : `Égalité avec ${o.name}. Une quête de plus peut faire la différence.`);
      }
      // 5) Évolution ou record de l'adversaire
      if (od && !fresh.includes(o.app) && P.h < 22) {
        const lv = od.lvl | 0, pr = od.pr | 0, leg = o.app === "fre" || u.app === "fre";
        const seenLv = has(u, `lvl:${o.app}:${lv}`) || (leg && has(u, "lvl:" + lv));
        if (!seenLv) { if (await daily("evo" + sfx, `🔥 ${o.name} a évolué`, `${o.name} est maintenant ${od.crea || "plus fort"}${od.status ? " · " + od.status : ""}.`)) mark(u, `lvl:${o.app}:${lv}`); }
        const prTags = (sentRows || []).filter((r: any) => r.owner === u.user_id && (r.tag.startsWith(`pr:${o.app}:`) || (leg && /^pr:\d+$/.test(r.tag)))).map((r: any) => +r.tag.split(":").pop());
        if (pr > Math.max(0, ...prTags)) { if (await daily("pr" + sfx, `💥 ${o.name} a battu un record`, `Un nouveau buste dans son dojo. À toi de répondre !`)) mark(u, `pr:${o.app}:${pr}`); }
      }
    }
    // 3) Début de la semaine de décharge
    if (DELOAD[u.app] === P.date && P.h >= 9 && P.h < 22)
      await daily("deload", "🧘 Semaine de décharge", "Cette semaine, charges allégées pour bien récupérer. C'est prévu au programme, les progrès arrivent après.");
    // 6) Quêtes restantes à 22 h, seulement si au moins une quête a été validée dans la journée (recueil de règles)
    if (P.h >= 22 && me) {
      const q = +(me.quests?.[P.date] || 0), N = +(me.qn || 4);
      if (q >= 1 && q < N) await daily("quests", `🎯 Encore ${N - q} quête${N - q > 1 ? "s" : ""}`, `Il te reste ${N - q} quête${N - q > 1 ? "s" : ""} du jour à valider avant minuit.`);
    }
    // 7) Gymonsters : bilan du dimanche soir, s'il n'est pas rempli
    if (u.app === "gym" && me && P.wd === "Sun" && P.h >= 19 && P.h < 21 && !(me.chk || []).some((c: any) => c.date >= ws))
      await daily("bilan", "📝 Ton bilan de la semaine", "Une minute pour faire le point : +15 XP et 60 points pour ton score. Il reste ouvert jusqu'à lundi midi.");
    // 8) Gymonsters : un seul message bienveillant après 7 jours sans séance (jamais pendant une pause)
    if (u.app === "gym" && me && P.h >= 10 && P.h < 20) {
      const last = (me.logs || []).map((l: any) => String(l.date)).sort().pop();
      if (last && addDays(last, 7) <= P.date && !has(u, "abs:" + last))
        if (await daily("abs", "🐭 Maître Nezumi pense à toi", "Pas de pression. Une séance découverte de 20 min suffit pour reprendre, ou mets une pause si tu en as besoin.")) mark(u, "abs:" + last);
    }
  }

  if (!dry && marks.length) await sb.from("notif_log").upsert(uniq(marks), { onConflict: "owner,tag" });
  return new Response(JSON.stringify({ paris: P, dry, out: out.map(({ to, tag, title, err }) => ({ to, tag, title, err })) }), { headers: { "content-type": "application/json" } });
});
