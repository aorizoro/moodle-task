/* MoodlePro – community management. Downloaded ONLY after the community server says this account is an admin (social.js → admLoad); nobody else's app
   ever fetches it, and there is no button for anyone else. Everything here is only a view: every call is checked on the server – the admin account AND a
   passkey session (Face ID / fingerprint) – so reading this file gives nothing. */
window.SOC_ADMIN = K => {
"use strict";
delete window.SOC_ADMIN;
const { api, ST, sheet, xbtn, overview, msgTime, linkify, rankTag, degLabel, close, femOf } = K;
Object.assign(I18N.he, {
  adImgOpen: "הגדלת התמונה", adImgFail: "התמונה לא נטענה – לחיצה לנסות שוב", adImgSave: "שמירה", adImgPic: "תמונה",
  adFb: "פניות", adFbOpen: "פתוחות", adFbClosed: "סגורות", adFbAll: "הכול", adFbNone: "אין פניות כאן", adFbPh: "תשובה…", adFbSend: "שליחה",
  adFbClose: "✓ סגירת הפנייה", adFbReopen: "פתיחה מחדש", adFbPushed: "נשלח ✓ והגיעה לו/ה התראה", adFbNoPush: "נשלח ✓ (בלי התראה: יראו את זה כשיפתחו את האפליקציה)",
  adFbUser: "פונה", adFbYou: "אתה", adFbMsgs: n => n + " הודעות", adFbWaits: "מחכה לתשובה", adFbAns: "ענית", adFbPushOn: "התראה על כל פנייה והודעה חדשה מגיעה למכשיר הזה",
  adFbPushOff: "כדי לקבל התראה על פנייה חדשה, צריך להפעיל תזכורות כהתראות במכשיר הזה", adFbHasPush: "מקבל/ת התראות", adFbClosedNote: "הפנייה סגורה. אם יכתבו בה שוב, היא תיפתח מחדש",
  adCancel: "ביטול",
  adOv: "סקירה",
  adChats: "צ׳אטים",
  adUsers: "משתמשים",
  adLog: "יומן פעולות",
  adGd: "דרייב", adGdT: "Google Drive לקבצים גדולים", adGdConf: "חסרים GD_ID ו-GD_SECRET בשרת (Cloudflare → Workers → moodle-task-push → Settings → Variables and Secrets)",
  adGdLink: "חיבור Google Drive", adGdLinkHint: "נפתח דף של גוגל: בוחרים את החשבון, מאשרים גישה לקבצים שהאפליקציה יוצרת, וחוזרים לכאן", adGdLinked: e => "מחובר" + (e ? ": " + e : ""),
  adGdRevoked: "גוגל ביטל את ההרשאה – צריך לחבר מחדש", adGdUnlink: "ניתוק", adGdFiles: (n, sz) => n + " קבצים בדרייב · " + sz, adGdQuota: (u, m) => "בחשבון: " + u + " מתוך " + m,
  adGdServer: (u, m, n) => "אחסון בשרת (קבצים קטנים): " + u + " מתוך " + m + " · " + n + " קבצים", adGdUsers: "מורשים להעלות לדרייב", adGdNone: "עוד אין. מאשרים בלשונית ״משתמשים״ ← דרייב",
  adGdOn: "מורשה", adGdOff: "אישור לדרייב", adGdRm: "הסרה", adGdOkT: n => "" + n + " יכול/ה עכשיו להעלות לדרייב", adGdNoT: n => n + " כבר לא מעלה לדרייב", adGdOpened: "נפתח דף ההרשאה של גוגל. אחרי האישור חוזרים לכאן", adGdSure: "לנתק? לחצו שוב",
  adOk: "מעכשיו את/ה מנהל/ת הקהילה",
  adBad: "הקוד לא נכון או שכבר השתמשו בו",
  adTries: "יותר מדי ניסיונות היום. נסו מחר",
  adNo: "אין הרשאת ניהול",
  adOpenTh: "לשיחה ←",
  adBack: "→ חזרה",
  adNMsgs: n => n + " הודעות",
  adRecent: "ההודעות האחרונות מכל הקורסים",
  adUsersN: "בקהילה",
  adAct7: "פעילים בשבוע",
  adAct1: "פעילים היום",
  adMsgs7: "הודעות בשבוע",
  adPost7: "כותבים בשבוע",
  adFiles: "קבצים",
  adTimes: "דיווחי זמן",
  adStars: "סימוני ★",
  adDays: "הודעות ב-14 הימים האחרונים",
  adCourses: "צ׳אטים לפי קורס",
  adCrsLine: (n, w, p) => n + " הודעות · " + w + " השבוע · " + p + " כותבים",
  adTop: "הכי הרבה נקודות",
  adSearch: "חיפוש לפי שם",
  adSeen: x => "נראה " + x,
  adGive: "＋ נקודות",
  adAmount: "כמה",
  adWhyBeta: "בודק/ת בטא",
  adWhyFb: "פידבק טוב וקבוע",
  adWhyHelp: "עזרה מיוחדת",
  adWhyPh: "סיבה (תופיע ביומן הנקודות שלו/ה)",
  adGiveTo: n => "לתת ל" + n,
  adBadAmt: "בין 500- ל-500",
  adNeedWhy: "צריך סיבה קצרה",
  adGiven: (p, tot) => p + " נקודות ניתנו ✓ עכשיו יש " + tot,
  adNone: "אין כאן כלום",
  adLogGrant: (p, n) => p + " נקודות ל" + n,
  adLogClaim: "הפך/ה למנהל/ת",
  adPkAsk: "כדי לפתוח את הניהול צריך לאמת שזה אתה: \u2068Face\u00a0ID\u2069, טביעת אצבע או קוד הנעילה של המכשיר. השרת בודק את האימות, ובלעדיו הוא לא מחזיר כלום.", adPkNew: "פעם ראשונה: יוצרים מפתח גישה (Passkey) במכשיר הזה. מעכשיו הניהול נפתח רק אחרי \u2068Face\u00a0ID\u2069 / טביעת אצבע שלך – גם אם מישהו יקבל איכשהו את החשבון שלך בקהילה.", adPkAdd: "מפתח גישה למכשיר נוסף: אחרי זה גם המכשיר הזה יוכל לפתוח את הניהול בלי הטלפון.", adPkBtn: "אימות", adPkBtnNew: "יצירת מפתח גישה", adPkCancel: "האימות בוטל או לא הצליח. אפשר לנסות שוב.", adPkNoSup: "המכשיר או הדפדפן הזה לא תומכים במפתחות גישה", adPkBad: "השרת לא קיבל את האימות", adPkEnd: "עברה חצי שעה – צריך לאמת שוב", adPkMore: "＋ מפתח גישה למכשיר נוסף", adPkOk: "מפתח הגישה נשמר ✓", adLogPkAdd: "נוסף מפתח גישה", adLogPkIn: "כניסה לניהול (מפתח גישה)",
});
Object.assign(I18N.en, {
  adImgOpen: "Enlarge the picture", adImgFail: "The picture didn't load – tap to try again", adImgSave: "Save", adImgPic: "Picture",
  adFb: "Requests", adFbOpen: "Open", adFbClosed: "Closed", adFbAll: "All", adFbNone: "No requests here", adFbPh: "Reply…", adFbSend: "Send",
  adFbClose: "✓ Close the request", adFbReopen: "Reopen", adFbPushed: "Sent ✓ and they got a notification", adFbNoPush: "Sent ✓ (no notification: they'll see it when they open the app)",
  adFbUser: "Sender", adFbYou: "You", adFbMsgs: n => n + " messages", adFbWaits: "Waiting for you", adFbAns: "You replied", adFbPushOn: "Every new request and message is notified on this device",
  adFbPushOff: "To be notified about new requests, turn on reminders as notifications on this device", adFbHasPush: "gets notifications", adFbClosedNote: "Closed. If they write again it reopens",
  adCancel: "Cancel",
  adOv: "Overview",
  adChats: "Chats",
  adUsers: "People",
  adLog: "Action log",
  adGd: "Drive", adGdT: "Google Drive for big files", adGdConf: "GD_ID and GD_SECRET are missing on the server (Cloudflare → Workers → moodle-task-push → Settings → Variables and Secrets)",
  adGdLink: "Connect Google Drive", adGdLinkHint: "A Google page opens: pick the account, allow access to the files this app makes, and come back here", adGdLinked: e => "Connected" + (e ? ": " + e : ""),
  adGdRevoked: "Google revoked the access – connect again", adGdUnlink: "Disconnect", adGdFiles: (n, sz) => n + " files in the Drive · " + sz, adGdQuota: (u, m) => "Account: " + u + " of " + m,
  adGdServer: (u, m, n) => "Server storage (small files): " + u + " of " + m + " · " + n + " files", adGdUsers: "Allowed to upload to the Drive", adGdNone: "None yet. Approve them in “Users” → Drive",
  adGdOn: "Allowed", adGdOff: "Allow Drive", adGdRm: "Remove", adGdOkT: n => "" + n + " can now upload to the Drive", adGdNoT: n => n + " no longer uploads to the Drive", adGdOpened: "Google's consent page opened. Come back here after allowing", adGdSure: "Disconnect? Tap again",
  adOk: "You are now the community admin",
  adBad: "Wrong or already used code",
  adTries: "Too many tries today. Try tomorrow",
  adNo: "No admin access",
  adOpenTh: "Open →",
  adBack: "← Back",
  adNMsgs: n => n + " messages",
  adRecent: "Latest messages from all courses",
  adUsersN: "In the community",
  adAct7: "Active this week",
  adAct1: "Active today",
  adMsgs7: "Messages this week",
  adPost7: "Writers this week",
  adFiles: "Files",
  adTimes: "Time reports",
  adStars: "marks",
  adDays: "Messages, last 14 days",
  adCourses: "Chats by course",
  adCrsLine: (n, w, p) => n + " messages · " + w + " this week · " + p + " writers",
  adTop: "Most points",
  adSearch: "Search by name",
  adSeen: x => "Seen " + x,
  adGive: "＋ Points",
  adAmount: "Amount",
  adWhyBeta: "Beta tester",
  adWhyFb: "Great, steady feedback",
  adWhyHelp: "Special help",
  adWhyPh: "Reason (shown in their points log)",
  adGiveTo: n => "Give to " + n,
  adBadAmt: "Between -500 and 500",
  adNeedWhy: "Add a short reason",
  adGiven: (p, tot) => p + " points given ✓ now " + tot,
  adNone: "Nothing here",
  adLogGrant: (p, n) => p + " points to " + n,
  adLogClaim: "Became admin",
  adPkAsk: "To open admin, confirm it’s you: Face ID, fingerprint or the device’s lock code. The server checks it and returns nothing without it.", adPkNew: "First time: create a passkey on this device. From now on admin opens only after your Face ID / fingerprint – even if someone somehow got your community account.", adPkAdd: "A passkey for another device: afterwards this device can open admin without the phone.", adPkBtn: "Verify", adPkBtnNew: "Create a passkey", adPkCancel: "Verification was cancelled or failed. You can try again.", adPkNoSup: "This device or browser doesn’t support passkeys", adPkBad: "The server didn’t accept the verification", adPkEnd: "Half an hour passed – verify again", adPkMore: "＋ Passkey for another device", adPkOk: "Passkey saved ✓", adLogPkAdd: "Passkey added", adLogPkIn: "Opened admin (passkey)",
});
Object.assign(I18N.fr, {
  adImgOpen: "Agrandir l'image", adImgFail: "L'image ne s'est pas chargée – touchez pour réessayer", adImgSave: "Enregistrer", adImgPic: "Image",
  adCancel: "Annuler",
  adOv: "Aperçu",
  adChats: "Chats",
  adUsers: "Membres",
  adLog: "Journal",
  adGd: "Drive", adGdT: "Google Drive pour les gros fichiers", adGdConf: "GD_ID et GD_SECRET manquent sur le serveur (Cloudflare → Workers → moodle-task-push → Settings → Variables and Secrets)",
  adGdLink: "Connecter Google Drive", adGdLinkHint: "Une page Google s’ouvre : choisissez le compte, autorisez l’accès aux fichiers créés par l’app, puis revenez ici", adGdLinked: e => "Connecté" + (e ? " : " + e : ""),
  adGdRevoked: "Google a retiré l’accès – reconnectez", adGdUnlink: "Déconnecter", adGdFiles: (n, sz) => n + " fichiers sur le Drive · " + sz, adGdQuota: (u, m) => "Compte : " + u + " sur " + m,
  adGdServer: (u, m, n) => "Stockage du serveur (petits fichiers) : " + u + " sur " + m + " · " + n + " fichiers", adGdUsers: "Autorisés à envoyer vers le Drive", adGdNone: "Personne pour l’instant. À approuver dans « Utilisateurs » → Drive",
  adGdOn: "Autorisé", adGdOff: "Autoriser le Drive", adGdRm: "Retirer", adGdOkT: n => "" + n + " peut maintenant envoyer vers le Drive", adGdNoT: n => n + " n’envoie plus vers le Drive", adGdOpened: "La page d’autorisation Google est ouverte. Revenez ici ensuite", adGdSure: "Déconnecter ? Touchez encore",
  adFb: "Demandes", adFbOpen: "Ouvertes", adFbClosed: "Fermées", adFbAll: "Toutes", adFbNone: "Aucune demande", adFbPh: "Réponse…", adFbSend: "Envoyer",
  adFbClose: "✓ Fermer la demande", adFbReopen: "Rouvrir", adFbPushed: "Envoyé ✓ avec une notification", adFbNoPush: "Envoyé ✓ (sans notification : visible à la prochaine ouverture)",
  adFbUser: "Expéditeur", adFbYou: "Vous", adFbMsgs: n => n + " messages", adFbWaits: "En attente de vous", adFbAns: "Répondu", adFbPushOn: "Chaque nouvelle demande est notifiée sur cet appareil",
  adFbPushOff: "Pour être notifié, activez les rappels en notifications sur cet appareil", adFbHasPush: "reçoit les notifications", adFbClosedNote: "Fermée. Si on y écrit, elle se rouvre",
  adOk: "Vous gérez maintenant la communauté",
  adBad: "Code faux ou déjà utilisé",
  adTries: "Trop d’essais aujourd’hui",
  adNo: "Pas d’accès",
  adOpenTh: "Ouvrir →",
  adBack: "← Retour",
  adNMsgs: n => n + " messages",
  adRecent: "Derniers messages de tous les cours",
  adUsersN: "Membres",
  adAct7: "Actifs cette semaine",
  adAct1: "Actifs aujourd’hui",
  adMsgs7: "Messages cette semaine",
  adPost7: "Auteurs cette semaine",
  adFiles: "Fichiers",
  adTimes: "Durées",
  adStars: "★",
  adDays: "Messages, 14 derniers jours",
  adCourses: "Chats par cours",
  adCrsLine: (n, w, p) => n + " messages · " + w + " cette semaine · " + p + " auteurs",
  adTop: "Le plus de points",
  adSearch: "Chercher un nom",
  adSeen: x => "Vu " + x,
  adGive: "＋ Points",
  adAmount: "Montant",
  adWhyBeta: "Testeur bêta",
  adWhyFb: "Retours réguliers",
  adWhyHelp: "Aide spéciale",
  adWhyPh: "Raison (dans son journal de points)",
  adGiveTo: n => "Donner à " + n,
  adBadAmt: "Entre -500 et 500",
  adNeedWhy: "Ajoutez une raison",
  adGiven: (p, tot) => p + " points donnés ✓ total " + tot,
  adNone: "Rien ici",
  adLogGrant: (p, n) => p + " points à " + n,
  adLogClaim: "Devenu admin",
  adPkAsk: "Pour ouvrir la gestion, confirmez que c’est vous : Face ID, empreinte ou code de l’appareil. Le serveur le vérifie et ne renvoie rien sans lui.", adPkNew: "Première fois : créez une clé d’accès (passkey) sur cet appareil. Ensuite la gestion s’ouvre seulement après votre Face ID / empreinte – même si quelqu’un obtenait votre compte.", adPkAdd: "Une clé d’accès pour un autre appareil : ensuite cet appareil pourra ouvrir la gestion sans le téléphone.", adPkBtn: "Vérifier", adPkBtnNew: "Créer une clé d’accès", adPkCancel: "Vérification annulée ou échouée. Vous pouvez réessayer.", adPkNoSup: "Cet appareil ou ce navigateur ne gère pas les clés d’accès", adPkBad: "Le serveur n’a pas accepté la vérification", adPkEnd: "Une demi-heure est passée – vérifiez à nouveau", adPkMore: "＋ Clé d’accès pour un autre appareil", adPkOk: "Clé d’accès enregistrée ✓", adLogPkAdd: "Clé d’accès ajoutée", adLogPkIn: "Gestion ouverte (clé d’accès)",
});
const css = document.createElement("style");
css.textContent = `
.adtabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.adtiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}@media (max-width:520px){.adtiles{grid-template-columns:repeat(2,minmax(0,1fr))}}
.adtile{background:var(--row);border-radius:12px;padding:8px;text-align:center}.adtile b{display:block;font-size:20px;font-variant-numeric:tabular-nums}.adtile span{font-size:12px;color:var(--muted)}
.addays{display:flex;align-items:flex-end;gap:4px;height:64px;padding:2px 0;border-bottom:1px solid var(--line)}.addays i{flex:1;background:var(--accent);border-radius:4px 4px 0 0;min-width:4px}
.adrow{display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:9px 10px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:inherit;font:inherit;margin-bottom:6px;cursor:pointer}
.adgbar{display:block;height:6px;border-radius:6px;background:var(--line);margin-top:6px;overflow:hidden}.adgbar i{display:block;height:100%;background:linear-gradient(90deg,#4285f4,#34a853);border-radius:6px}
.btn.sm.on{border-color:#34a853;color:color-mix(in srgb,#34a853 60%,var(--text));font-weight:700}
.adrow.st{cursor:default}.adrow .sw{flex:1;min-width:0;display:flex;flex-direction:column}.adrow small{color:var(--muted);font-size:12.5px}.adrow .dot{width:10px;height:10px;border-radius:50%;background:var(--c,var(--accent));flex:none}.adrow>.i{width:16px;height:16px;color:var(--muted);flex:none}
.adm{border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin-bottom:6px;background:var(--card)}.adm.del{opacity:.55}.admh{font-size:13px;display:flex;gap:6px;flex-wrap:wrap;align-items:baseline}.admh small{color:var(--muted);margin-inline-start:auto}
.admb{white-space:pre-wrap;overflow-wrap:anywhere;margin:3px 0}
#adQ,#adWhy,#adPts{font:inherit;border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:var(--row);color:inherit}#adQ{width:100%;margin-bottom:8px;box-sizing:border-box}#adWhy{width:100%;box-sizing:border-box}#adPts{width:90px}
.adgf{display:grid;gap:8px;padding:10px;margin:-2px 0 8px;border:1px dashed var(--line);border-radius:12px}.adchips{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.adfbr.un{border-color:color-mix(in srgb,var(--accent) 55%,var(--line));background:color-mix(in srgb,var(--accent) 6%,var(--card))}.adfbr .fk{font-size:19px;flex:none}.adfbr .sw b,.adfbr .sw .lb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.adfbl{display:flex;flex-direction:column;gap:8px;padding:4px 0 10px}.adfbm{align-self:flex-start;max-width:86%;padding:8px 12px;border-radius:16px 16px 16px 4px;background:var(--row)}
.adfbm.me{align-self:flex-end;border-radius:16px 16px 4px 16px;background:color-mix(in srgb,var(--accent) 14%,var(--card))}html[dir=rtl] .adfbm{border-radius:16px 16px 4px 16px}html[dir=rtl] .adfbm.me{border-radius:16px 16px 16px 4px}
.adimgs{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}.adimg{padding:0;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--card);cursor:zoom-in;width:132px;height:176px;display:grid;place-items:center;color:var(--muted);font:inherit;font-size:12.5px}
.adimg img{width:100%;height:100%;object-fit:cover;display:block}.adimg.err{cursor:pointer;padding:8px;text-align:center;line-height:1.35}.adimgl{width:22px;height:22px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--accent);animation:adspin .8s linear infinite}@keyframes adspin{to{transform:rotate(360deg)}}
#adImgV{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.92);display:grid;place-items:center;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}#adImgV img{max-width:100%;max-height:calc(100dvh - 90px);object-fit:contain;border-radius:8px}
#adImgV .vb{position:absolute;top:max(10px,env(safe-area-inset-top));inset-inline:12px;display:flex;justify-content:space-between;gap:8px}#adImgV .vb a,#adImgV .vb button{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:20px;border:0;background:rgba(255,255,255,.16);color:#fff;font:inherit;text-decoration:none;cursor:pointer}
.adfbin{position:sticky;bottom:0;display:flex;gap:8px;align-items:flex-end;padding:10px 0 max(4px,env(safe-area-inset-bottom));background:var(--card);border-top:1px solid var(--line)}
.adfbin textarea{flex:1;font:inherit;font-size:16px;border:1px solid var(--line);border-radius:12px;padding:8px 10px;background:var(--row);color:inherit;resize:none;min-height:42px;max-height:160px}
.adlock{display:grid;justify-items:center;gap:12px;text-align:center;padding:18px 6px 8px}.adlock>.i{width:44px;height:44px;color:var(--accent-t)}.adlock p{margin:0;max-width:36ch;line-height:1.5}.adlock .primary{min-width:200px}
`;
document.head.appendChild(css);

/* ---------- the lock: a passkey (WebAuthn) made on Meir's device. The server keeps only its PUBLIC key and checks every signature;
   a session is good for 30 minutes and lives only in this page's memory (never saved), so every new launch asks again ---------- */
const b64u = u => btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/") + "===".slice((String(s).length + 3) % 4)), c => c.charCodeAt(0));
async function adApi(op, body) {
  try { return await api(op, Object.assign({}, body, { at: AD.at })); }
  catch (e) { if (e.status === 401) { AD.at = ""; AD.exp = 0; adBegin(t("adPkEnd")); } throw e; }
}
const adHead = () => "<h3><span>" + ic("shield") + " " + esc(t("adT")) + "</span>" + xbtn() + "</h3>";
function adLock(msg) {
  const c = AD.pk, mk = !!c && (!c.has || AD.adding);
  sheet("socAdmin", adHead() + '<div class="adlock">' + ic("shield") + "<p>" + esc(t(AD.adding ? "adPkAdd" : mk ? "adPkNew" : "adPkAsk")) + "</p>" + (msg ? '<p class="hint">' + esc(msg) + "</p>" : "") +
    '<button class="primary" data-adpk' + (c ? "" : " disabled") + ">" + esc(t(mk ? "adPkBtnNew" : "adPkBtn")) + "</button>" + (AD.adding ? '<button class="link" data-adpkno>' + esc(t("adCancel")) + "</button>" : "") + "</div>");
}
async function adBegin(msg) {          // a fresh challenge from the server first, so the button can call the passkey straight from the tap (iPhone needs that)
  AD.pk = null; adLock(msg || t("socLoading"));
  try { AD.pk = await api("admin/pk/begin", AD.adding ? { at: AD.at } : {}); adLock(msg); }
  catch (e) { adLock(e.status === 403 ? t("adNo") : e.status === 429 ? t("adTries") : t("socNet")); }
}
async function adPk() {
  const c = AD.pk; if (!c) return;
  if (!window.PublicKeyCredential || !navigator.credentials) return adLock(t("adPkNoSup"));
  const mk = !c.has || AD.adding, ids = (c.ids || []).map(id => ({ type: "public-key", id: unb64u(id) })); AD.pk = null; let cr;
  try {
    cr = mk ? await navigator.credentials.create({ publicKey: { challenge: unb64u(c.ch), rp: { id: c.rp, name: "MoodlePro" }, user: { id: unb64u(c.uh), name: "MoodlePro admin", displayName: "MoodlePro · " + t("adT") },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { userVerification: "required", residentKey: "preferred" }, attestation: "none", timeout: 120000, excludeCredentials: ids } })
      : await navigator.credentials.get({ publicKey: { challenge: unb64u(c.ch), rpId: c.rp, allowCredentials: ids, userVerification: "required", timeout: 120000 } });
  } catch (e) { return adBegin(t("adPkCancel")); }
  if (!cr) return adBegin(t("adPkCancel"));
  const r = cr.response;
  try {
    const s = mk ? await api("admin/pk/reg", { cd: b64u(r.clientDataJSON), ao: b64u(r.attestationObject), at: AD.at })
      : await api("admin/pk/auth", { id: b64u(cr.rawId), cd: b64u(r.clientDataJSON), ad: b64u(r.authenticatorData), sig: b64u(r.signature) });
    AD.at = s.at; AD.exp = Date.now() + s.ttl; if (mk) { toast(t("adPkOk")); useHit("adPkAdd"); } AD.adding = false; openAdmin(mk ? "log" : undefined);
  } catch (e) { adBegin(e.status === 429 ? t("adTries") : t("adPkBad")); }
}
async function adminClaim(code) {
  try { await api("admin/claim", { code }); toast(t("adOk"), 6000); useHit("adClaim"); AD.at = ""; AD.adding = false; await overview(true); openAdmin(); }
  catch (e) { toast(e.status === 429 ? t("adTries") : t("adBad"), 6000); }
}

const AD = { fb: null, fbf: "open", fbt: null, fbSending: false, fbEp: false, tab: "ov", ov: null, users: null, q: "", log: null, th: null, crs: null, grantTo: null, at: "", exp: 0, pk: null, adding: false };
async function adLoad(op, body, key) { try { AD[key] = await adApi(op, body); } catch (e) { AD[key] = { err: e.status === 403 ? t("adNo") : t("socNet") }; } adDraw(); }
function openAdmin(tab) {
  let fbId = ""; if (typeof tab === "string" && /^fb:[a-f0-9]{24}$/.test(tab)) { fbId = tab.slice(3); tab = "fb"; }
  if (tab) AD.tab = tab; if (fbId) AD.fbWant = fbId; useHit("adOpen");
  if (!AD.at || Date.now() > AD.exp - 5000) return adBegin();      // no passkey session (or it ran out): the lock first
  sheet("socAdmin", "<h3><span>" + ic("shield") + " " + esc(t("adT")) + "</span>" + xbtn() + '</h3><div class="adtabs">' +
    [["fb", "adFb"], ["ov", "adOv"], ["chats", "adChats"], ["users", "adUsers"], ["gd", "adGd"], ["log", "adLog"]].map(([k, l]) => '<button class="chf" data-adtab="' + k + '">' + esc(t(l)) + (k === "fb" ? ' <i class="nb" id="adFbN"' + (window.SOC && SOC.fbu && SOC.fbu() ? "" : " hidden") + ">" + ((window.SOC && SOC.fbu && SOC.fbu()) || "") + "</i>" : "") + "</button>").join("") + '</div><div id="adBody"><div class="hint">' + esc(t("socLoading")) + "</div></div>");
  adGo(AD.tab);
}
function adGo(tab) {
  AD.tab = tab; AD.th = null; AD.crs = null; AD.fbt = null;
  $$("#socAdmin [data-adtab]").forEach(b => b.classList.toggle("on", b.dataset.adtab === tab));
  if (tab === "fb") { adFbList(); adFbEp(); if (AD.fbWant) { const id = AD.fbWant; AD.fbWant = ""; adFbOpen(id); } return; }
  if (tab === "gd") { AD.gd = null; adDraw(); return adLoad("admin/gd/st", {}, "gd"); }
  if (tab === "ov" || tab === "chats") adLoad("admin/ov", {}, "ov"); else if (tab === "users") adLoad("admin/users", { q: AD.q }, "users"); else adLoad("admin/log", {}, "log");
}
const adMsg = m => '<div class="adm' + (m.del ? " del" : "") + '"><div class="admh"><b><bdi>' + esc(m.name || "?") + "</bdi></b> · <bdi>" + esc(shortName(m.cn || "")) + "</bdi>" + (m.tn ? " · <bdi>" + esc(m.tn) + "</bdi>" : "") +
  '<small>' + esc(msgTime(m.at)) + (m.stars ? " · ★" + m.stars : "") + '</small></div><div class="admb">' + (m.del ? esc(t("chatDel")) : linkify(esc(m.body || ""))) + '</div><button class="link" data-adth="' + esc(m.cid) + "|" + esc(m.tk) + '">' + esc(t("adOpenTh")) + "</button></div>";
const gb = n => { n = Number(n) || 0; return "\u2066" + (n >= 1099511627776 ? (n / 1099511627776).toFixed(2) + " TB" : n >= 1073741824 ? (n / 1073741824).toFixed(2) + " GB" : (n / 1048576).toFixed(n >= 104857600 ? 0 : 1) + " MB") + "\u2069"; };
/* Google Drive for big files (Meir 4.12): connected or not, how much is used (the Drive and the server), and who may upload */
function adGdDraw(el) {
  const o = AD.gd; if (!o) { el.innerHTML = '<div class="hint">' + esc(t("socLoading")) + "</div>"; return; } if (o.err && !o.users) { el.innerHTML = '<p class="hint">' + esc(o.err) + "</p>"; return; }
  const bar = (u, m) => m ? '<span class="adgbar"><i style="width:' + Math.max(1, Math.min(100, u / m * 100)).toFixed(1) + '%"></i></span>' : "";
  el.innerHTML = '<div class="stitle">' + esc(t("adGdT")) + "</div>" +
    (!o.conf ? '<p class="hint">' + esc(t("adGdConf")) + "</p>" :
      !o.linked || o.err ? (o.err ? '<p class="hint">' + ic("triangle-alert", "lic") + esc(t("adGdRevoked")) + "</p>" : "") + '<button class="primary" data-adgdlink>' + esc(t("adGdLink")) + '</button><p class="hint">' + esc(t("adGdLinkHint")) + "</p>" :
      '<div class="adrow st"><span class="sw"><b>' + ic("circle-check", "lic") + esc(t("adGdLinked", o.email)) + "</b><small>" + esc(t("adGdFiles", o.files, gb(o.bytes))) + "</small>" +
        (o.quota ? "<small>" + esc(t("adGdQuota", gb(o.quota.used), gb(o.quota.max))) + "</small>" + bar(o.quota.used, o.quota.max) : "") + '</span><button class="btn sm" data-adgdunlink>' + esc(t("adGdUnlink")) + "</button></div>") +
    (o.server ? '<div class="adrow st"><span class="sw"><small>' + esc(t("adGdServer", gb(o.server.used), gb(o.server.max), o.server.files)) + "</small>" + bar(o.server.used, o.server.max) + "</span></div>" : "") +
    '<div class="stitle">' + esc(t("adGdUsers")) + " · " + o.users.length + "</div>" +
    (o.users.length ? o.users.map(u => '<div class="adrow st"><span class="sw"><b><bdi>' + esc(u.name || "?") + "</bdi></b><small>" + esc([u.deg ? degLabel(u.deg) : "", u.yr ? yrTxt(u.yr) : "", msgTime(u.at)].filter(Boolean).join(" · ")) + "</small></span>" +
      '<button class="btn sm" data-adgd="' + esc(u.uid) + '|0" data-n="' + esc(u.name || "") + '">' + esc(t("adGdRm")) + "</button></div>").join("") : '<p class="hint">' + esc(t("adGdNone")) + "</p>");
}
async function adGdLink() {
  const w = window.open("about:blank", "_blank");           // opened from the tap itself (a popup blocker lets that through); the address comes a moment later
  try { const r = await adApi("admin/gd/link", { base: pushUrl() }); if (w) w.location.href = r.url; else location.href = r.url; toast(t("adGdOpened"), 6000); useHit("adGdLink"); }
  catch (e) { if (w) w.close(); toast(e.status === 400 ? t("adGdConf") : t("socNet"), 6000); }
}
async function adGdSet(uid, on, name) {
  try { await adApi("admin/gd/ok", { to: uid, on }); toast(t(on ? "adGdOkT" : "adGdNoT", name || "?"), 4000); useHit(on ? "adGdOk" : "adGdNo"); }
  catch (e) { toast(t("socNet")); return; }
  if (AD.users && AD.users.users) AD.users.users.forEach(u => { if (u.uid === uid) u.gd = on; });
  if (AD.tab === "gd") return adLoad("admin/gd/st", {}, "gd"); adDraw();
}
function adDraw() {
  const el = $("#adBody"); if (!el) return;
  if (AD.tab === "fb") return adFbDraw(el);
  if (AD.tab === "gd") return adGdDraw(el);
  if (AD.th) {                                  // one conversation, read only
    const x = AD.th; if (x.err) { el.innerHTML = '<p class="hint">' + esc(x.err) + "</p>"; return; }
    el.innerHTML = '<button class="link" data-adback>' + esc(t("adBack")) + '</button><div class="stitle"><bdi>' + esc(shortName(x.name || "")) + "</bdi>" + (x.tn ? " · <bdi>" + esc(x.tn) + "</bdi>" : " · " + esc(t("chatCourse"))) + "</div>" +
      (x.msgs.length ? x.msgs.map(m => '<div class="adm' + (m.del ? " del" : "") + '"><div class="admh"><b><bdi>' + esc(m.name || "?") + '</bdi></b><small>' + esc(msgTime(m.at)) + (m.stars ? " · ★" + m.stars : "") + '</small></div><div class="admb">' + (m.del ? esc(t("chatDel")) : linkify(esc(m.body || ""))) + "</div></div>").join("") : '<p class="hint">' + esc(t("chatEmpty")) + "</p>");
    return;
  }
  if (AD.crs) {
    const x = AD.crs; if (x.err) { el.innerHTML = '<p class="hint">' + esc(x.err) + "</p>"; return; }
    el.innerHTML = '<button class="link" data-adback>' + esc(t("adBack")) + '</button><div class="stitle"><bdi>' + esc(shortName(x.name || "")) + "</bdi></div>" +
      x.thr.map(r => '<button class="adrow" data-adth="' + esc(x.cid) + "|" + esc(r.tk) + '"><span class="sw"><b><bdi>' + esc(r.tk === "c" ? t("chatCourse") : r.ref || r.tk) + "</bdi></b><small>" + esc(t("adNMsgs", r.n) + " · " + msgTime(r.last)) + "</small></span>" + ic("chevron-left") + "</button>").join("");
    return;
  }
  if (AD.tab === "ov" || AD.tab === "chats") {
    const o = AD.ov; if (!o) { el.innerHTML = '<div class="hint">' + esc(t("socLoading")) + "</div>"; return; } if (o.err) { el.innerHTML = '<p class="hint">' + esc(o.err) + "</p>"; return; }
    if (AD.tab === "chats") { el.innerHTML = '<div class="stitle">' + esc(t("adRecent")) + "</div>" + (o.recent.length ? o.recent.map(adMsg).join("") : '<p class="hint">' + esc(t("chatEmpty")) + "</p>"); return; }
    const s = o.stats, tile = (n, l) => '<div class="adtile"><b>' + esc(String(n)) + "</b><span>" + esc(l) + "</span></div>", mx = Math.max(1, ...o.days.map(d => d.n));
    el.innerHTML = '<div class="adtiles">' + tile(s.users, t("adUsersN")) + tile(s.active7, t("adAct7")) + tile(s.active1, t("adAct1")) + tile(s.msgs7, t("adMsgs7")) + tile(s.posters7, t("adPost7")) + tile(s.files, t("adFiles")) + tile(s.times, t("adTimes")) + tile(s.stars, t("adStars")) + "</div>" +
      '<div class="stitle">' + esc(t("adDays")) + '</div><div class="addays">' + o.days.map(d => '<i title="' + esc(d.d + ": " + d.n) + '" style="height:' + Math.max(2, Math.round(60 * d.n / mx)) + 'px"></i>').join("") + "</div>" +
      '<div class="stitle">' + esc(t("adCourses")) + "</div>" + (o.courses.length ? o.courses.map(c => '<button class="adrow" data-adcrs="' + esc(c.cid) + '" style="--c:' + colorOf(Number(c.cid)) + '"><i class="dot"></i><span class="sw"><b><bdi>' + esc(shortName(c.name || c.cid)) + "</bdi></b><small>" +
        esc(t("adCrsLine", c.msgs, c.week, c.people) + " · " + msgTime(c.last)) + "</small></span>" + ic("chevron-left") + "</button>").join("") : '<p class="hint">' + esc(t("chatEmpty")) + "</p>") +
      '<div class="stitle">' + esc(t("adTop")) + "</div>" + o.top.map((u, i) => '<div class="adrow st"><span class="sw"><b>' + (i + 1) + ". <bdi>" + esc(u.name) + "</bdi></b><small>" + esc(t("socPts", u.pts)) + "</small></span>" + rankTag(u.pts, femOf(u.uid, u.camp)) + "</div>").join("");
    return;
  }
  if (AD.tab === "users") {
    const o = AD.users;
    el.innerHTML = '<input type="search" id="adQ" placeholder="' + esc(t("adSearch")) + '" value="' + esc(AD.q) + '">' + (!o ? '<div class="hint">' + esc(t("socLoading")) + "</div>" : o.err ? '<p class="hint">' + esc(o.err) + "</p>" :
      o.users.map(u => '<div class="aduser"><div class="adrow st"><span class="sw"><b><bdi>' + esc(u.name) + "</bdi>" + (u.admin ? " " + ic("shield") : "") + "</b><small>" + esc([t("socPts", u.pts), u.deg ? degLabel(u.deg) : "", u.yr ? yrTxt(u.yr) : "", t("adNMsgs", u.msgs), u.seen ? t("adSeen", msgTime(u.seen)) : ""].filter(Boolean).join(" · ")) + "</small></span>" +
        rankTag(u.pts, femOf(u.uid, u.camp)) + '<button class="btn sm' + (u.gd ? " on" : "") + '" data-adgd="' + esc(u.uid) + "|" + (u.gd ? "0" : "1") + '" data-n="' + esc(u.name || "") + '" aria-pressed="' + !!u.gd + '">' + esc(t(u.gd ? "adGdOn" : "adGdOff")) + "</button>" +
        '<button class="btn sm" data-adgive="' + esc(u.uid) + '">' + esc(t("adGive")) + "</button></div>" + (AD.grantTo === u.uid ? adGrantForm(u) : "") + "</div>").join("") || '<p class="hint">' + esc(t("adNone")) + "</p>");
    const q = $("#adQ"); if (q) { q.oninput = () => { AD.q = q.value; clearTimeout(AD.qt); AD.qt = setTimeout(() => adLoad("admin/users", { q: AD.q }, "users"), 350); }; if (document.activeElement !== q && AD.qFocus) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
    return;
  }
  const o = AD.log; if (!o) { el.innerHTML = '<div class="hint">' + esc(t("socLoading")) + "</div>"; return; } if (o.err) { el.innerHTML = '<p class="hint">' + esc(o.err) + "</p>"; return; }
  el.innerHTML = '<button class="btn sm" data-adpkadd style="margin-bottom:10px">' + esc(t("adPkMore")) + "</button>" + (o.log.length ? o.log.map(l => { let d = {}; try { d = JSON.parse(l.d || "{}"); } catch (e) {}
    return '<div class="adrow st"><span class="sw"><b>' + esc(l.act === "grant" ? t("adLogGrant", d.pts > 0 ? "+" + d.pts : String(d.pts), d.name || "?") : l.act === "claim" ? t("adLogClaim") : l.act === "pkadd" ? t("adLogPkAdd") : l.act === "pkin" ? t("adLogPkIn") : l.act) + "</b><small><bdi>" + esc((d.why ? d.why + " · " : "") + (l.name || "") + " · " + msgTime(l.at)) + "</bdi></small></span></div>"; }).join("") : '<p class="hint">' + esc(t("adNone")) + "</p>");
}
/* ---------- feedback requests: every feedback is a conversation; the sender sees the answer in the app (and a notification when they have push on) ---------- */
const FBK = { bug: ic("bug"), idea: ic("lightbulb"), question: ic("circle-help"), praise: ic("heart") };
const fbTime = ms => { const d = new Date(ms); return d.toLocaleDateString(t("locale"), { day: "numeric", month: "numeric" }) + " " + d.toLocaleTimeString(t("locale"), { hour: "2-digit", minute: "2-digit" }); };
async function adFbList() {
  try { AD.fb = await adApi("admin/fb/list", { f: AD.fbf }); const n = $("#adFbN"); if (n) { n.hidden = !AD.fb.unread; n.textContent = AD.fb.unread || ""; }
    if (ST.ov && ST.ov.me) ST.ov.me.fbu = AD.fb.unread; if (typeof fbtBadge === "function") fbtBadge(); }
  catch (e) { AD.fb = { err: e.status === 403 ? t("adNo") : t("socNet") }; }
  if (!AD.fbt) adDraw();
}
async function adFbEp() {            // this device's push address, so a new request or reply reaches Meir as a notification
  if (AD.fbEp) return; AD.fbEp = true;
  const ep = typeof fbtEp === "function" ? await fbtEp() : ""; AD.fbPush = !!ep;
  if (ep) adApi("admin/fb/ep", { ep }).catch(() => {});
}
async function adFbOpen(id) {
  AD.fbt = { id, t: null, msgs: null }; adDraw();
  try { const r = await adApi("admin/fb/get", { id }); if (!AD.fbt || AD.fbt.id !== id) return; AD.fbt = { id, t: r.t, msgs: r.msgs }; adDraw(); adFbScroll(); adFbList(); }
  catch (e) { if (AD.fbt && AD.fbt.id === id) { AD.fbt.err = t("socNet"); adDraw(); } }
}
/* screenshots in a request: the message carries "📎 <server>/fbimg/<id>" lines. The app may not show a picture from a link (its CSP, DESIGN.md rule 9),
   and opening the link in a browser tab failed on Meir's phone (ERR_QUIC_PROTOCOL_ERROR, 17.12) – so this screen fetches each picture from the app's own
   server like any other call and shows it from memory (blob:), with a full-screen view on tap. Only links to that server are fetched, never another address. */
const FBIMG = new Map();              // url → { u: blob URL } | { err: true } | { p: true } (loading)
const fbOrg = () => { try { return new URL(pushUrl()).origin; } catch (e) { return ""; } };
const FBIMG_RE = /^[ \t]*📎[ \t]*(https:\/\/\S+\/fbimg\/[0-9a-f]{36})[ \t]*$/gmu;
const fbIsImg = u => { try { return !!fbOrg() && new URL(u).origin === fbOrg(); } catch (e) { return false; } };
const fbShort = s => esc(String(s || "").replace(/📎?\s*https:\/\/\S+\/fbimg\/[0-9a-f]{36}/gu, u => fbIsImg(u.replace(/^📎?\s*/u, "")) ? "\u0001" : u)).replace(/\u0001/g, ic("image") + esc(t("adImgPic")));   // a list line: [image icon] Picture, not the link (already HTML)
function fbImgIn(u) {
  const c = FBIMG.get(u);
  return c && c.u ? '<img alt="" src="' + esc(c.u) + '">' : c && c.err ? esc(t("adImgFail")) : '<span class="adimgl"></span>';
}
function fbBody(body) {
  const imgs = [], txt = String(body || "").replace(FBIMG_RE, (all, u) => fbIsImg(u) ? (imgs.push(u), "") : all).replace(/\s+$/, "");
  return (txt ? '<div class="admb">' + linkify(esc(txt)) + "</div>" : "") + (imgs.length ? '<div class="adimgs">' + imgs.map(u => {
    const c = FBIMG.get(u);
    return '<button class="adimg' + (c && c.err ? " err" : "") + '" data-adimg="' + esc(u) + '" aria-label="' + esc(t(c && c.err ? "adImgFail" : "adImgOpen")) + '">' + fbImgIn(u) + "</button>";
  }).join("") + "</div>" : "");
}
function fbImgPaint(u) {
  const c = FBIMG.get(u);
  for (const b of document.querySelectorAll("#socAdmin [data-adimg]")) if (b.dataset.adimg === u) {
    b.innerHTML = fbImgIn(u); b.classList.toggle("err", !!(c && c.err)); b.setAttribute("aria-label", t(c && c.err ? "adImgFail" : "adImgOpen"));
  }
}
async function fbImgGet(u) {
  const c = FBIMG.get(u); if (c && (c.u || c.p)) return;
  FBIMG.set(u, { p: true }); fbImgPaint(u);
  let out = { err: true };
  for (let k = 0; k < 2 && out.err; k++) {          // a second try: a phone network drops one now and then
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 30000);
    try {
      const r = await fetch(u, { credentials: "omit", referrerPolicy: "no-referrer", signal: ctl.signal });
      const b = r.ok ? await r.blob() : null;
      if (b && /^image\//.test(b.type)) out = { u: URL.createObjectURL(b) };
    } catch (e) {} finally { clearTimeout(tm); }
  }
  FBIMG.set(u, out); fbImgPaint(u);
}
const fbImgsLoad = () => { for (const b of document.querySelectorAll("#socAdmin [data-adimg]")) if (!FBIMG.has(b.dataset.adimg)) fbImgGet(b.dataset.adimg); };
function fbImgView(u) {
  const c = FBIMG.get(u); if (!c || !c.u) return;
  fbImgClose(); const v = document.createElement("div"); v.id = "adImgV"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", t("adImgOpen"));
  v.innerHTML = '<div class="vb"><button data-adimgx aria-label="' + esc(t("close")) + '">' + ic("x") + esc(t("close")) + '</button><a href="' + esc(c.u) + '" download="moodlepro-' + esc(u.slice(-8)) + '.jpg">' + ic("download") + esc(t("adImgSave")) + "</a></div>" +
    '<img alt="" src="' + esc(c.u) + '">';
  document.body.appendChild(v); v.querySelector("[data-adimgx]").focus();
}
const fbImgClose = () => { const v = $("#adImgV"); if (v) v.remove(); };
document.addEventListener("click", e => {
  const v = e.target.closest("#adImgV"); if (!v) return;
  if (!e.target.closest("a")) { e.preventDefault(); fbImgClose(); }        // anywhere but "Save" closes it (the button, the dark edge, the picture itself)
});
window.addEventListener("keydown", e => { if (e.key === "Escape" && $("#adImgV")) { e.stopImmediatePropagation(); e.preventDefault(); fbImgClose(); } }, true);   // only the picture closes, not the screen under it
const adFbScroll = () => { const bx = $("#socAdmin .box"); if (bx) bx.scrollTop = bx.scrollHeight; };
function adFbDraw(el) {
  if (AD.fbt) {
    const x = AD.fbt, tt = x.t;
    if (x.err) { el.innerHTML = '<button class="link" data-adfbback>' + esc(t("adBack")) + '</button><p class="hint">' + esc(x.err) + "</p>"; return; }
    if (!tt) { el.innerHTML = '<button class="link" data-adfbback>' + esc(t("adBack")) + '</button><div class="hint">' + esc(t("socLoading")) + "</div>"; return; }
    const keep = $("#adFbMsg") ? $("#adFbMsg").value : (LS.get("adFbDraft_" + x.id, "") || "");
    el.innerHTML = '<button class="link" data-adfbback>' + esc(t("adBack")) + '</button><div class="stitle">' + (FBK[tt.kind] || ic("message-circle")) + " <bdi>" + esc(tt.name || "?") + "</bdi></div>" +
      '<p class="hint" style="margin-top:-4px"><bdi>' + esc([tt.v, tt.os, tt.lang, fbTime(tt.at), tt.push ? t("adFbHasPush") : ""].filter(Boolean).join(" · ")) + "</bdi></p>" +
      '<div class="adfbl">' + x.msgs.map(m => '<div class="adfbm' + (m.w === "a" ? " me" : "") + '"><div class="admh"><b>' + esc(m.w === "a" ? t("adFbYou") : tt.name || t("adFbUser")) + "</b><small>" + esc(fbTime(m.at)) + '</small></div>' + fbBody(m.body) + "</div>").join("") + "</div>" +
      (tt.st === "closed" ? '<p class="hint" style="text-align:center">' + esc(t("adFbClosedNote")) + "</p>" : "") +
      '<div class="adchips" style="margin:4px 0 8px"><button class="btn sm" data-adfbst="' + (tt.st === "closed" ? "open" : "closed") + '">' + esc(t(tt.st === "closed" ? "adFbReopen" : "adFbClose")) + "</button></div>" +
      '<div class="adfbin"><textarea id="adFbMsg" rows="2" maxlength="2400" dir="auto" placeholder="' + esc(t("adFbPh")) + '"></textarea><button class="primary" data-adfbsend>' + esc(t("adFbSend")) + "</button></div>";
    $("#adFbMsg").value = keep; fbImgsLoad();
    return;
  }
  const o = AD.fb;
  let h = '<div class="adchips" style="margin-bottom:8px">' + [["open", "adFbOpen"], ["closed", "adFbClosed"], ["all", "adFbAll"]].map(([k, l]) => '<button class="chf' + (AD.fbf === k ? " on" : "") + '" data-adfbf="' + k + '">' + esc(t(l)) + "</button>").join("") + "</div>" +
    '<p class="hint">' + esc(t(AD.fbPush ? "adFbPushOn" : "adFbPushOff")) + "</p>";
  if (!o) h += '<div class="hint">' + esc(t("socLoading")) + "</div>";
  else if (o.err) h += '<p class="hint">' + esc(o.err) + "</p>";
  else h += o.ts.length ? o.ts.map(r => '<button class="adrow adfbr' + (r.n ? " un" : "") + '" data-adfb="' + esc(r.id) + '"><span class="fk">' + (FBK[r.kind] || ic("message-circle")) + '</span><span class="sw"><b><bdi>' + esc(r.name || "?") + "</bdi> · <bdi>" + fbShort(r.first) + "</bdi></b>" +
      "<small>" + esc([fbTime(r.last), r.v, t("adFbMsgs", r.cnt), r.st === "closed" ? t("adFbClosed") : r.lastw === "u" ? t("adFbWaits") : t("adFbAns"), r.push ? "push" : ""].filter(Boolean).join(" · ")) + "</small>" +
      (r.cnt > 1 ? '<span class="lb"><small><bdi>' + esc((r.lastw === "a" ? t("adFbYou") : r.name || "") + ": ") + fbShort(r.lb) + "</bdi></small></span>" : "") + "</span>" + (r.n ? '<i class="nb">' + r.n + "</i>" : "") + ic("chevron-left") + "</button>").join("")
    : '<p class="hint">' + esc(t("adFbNone")) + "</p>";
  el.innerHTML = h;
}
async function adFbSay() {
  const ta = $("#adFbMsg"), x = AD.fbt; if (!ta || !x || AD.fbSending) return; const msg = ta.value.trim(); if (!msg) return;
  AD.fbSending = true; const b = $("[data-adfbsend]"); if (b) b.disabled = true;
  try { const r = await adApi("admin/fb/say", { id: x.id, msg }); ta.value = ""; LS.del("adFbDraft_" + x.id); x.msgs.push(r.m); toast(t(r.pushed ? "adFbPushed" : "adFbNoPush"), 4500); useHit("adFbSay"); adDraw(); adFbScroll(); }
  catch (e) { toast(t("socNet")); }
  AD.fbSending = false; const b2 = $("[data-adfbsend]"); if (b2) b2.disabled = false;
}
async function adFbSt(st) {
  const x = AD.fbt; if (!x || !x.t) return;
  try { await adApi("admin/fb/st", { id: x.id, st }); x.t.st = st; useHit("adFbSt"); if (st === "closed") { AD.fbt = null; adFbList(); } else adDraw(); } catch (e) { toast(t("socNet")); }
}
setInterval(async () => {          // an open conversation picks up new messages while it's on screen
  const sh = $("#socAdmin"), x = AD.fbt; if (!sh || sh.hidden || !x || !x.t || document.visibilityState !== "visible" || AD.tab !== "fb") return;
  try { const r = await adApi("admin/fb/get", { id: x.id }); if (AD.fbt === x && r.msgs.length !== x.msgs.length) { x.msgs = r.msgs; x.t = r.t; adDraw(); adFbScroll(); } } catch (e) {}
}, 20000);
document.addEventListener("input", e => { if (e.target.id === "adFbMsg" && AD.fbt) LS.set("adFbDraft_" + AD.fbt.id, e.target.value.slice(0, 2400)); });
const yrTxt = y => /^\d$/.test(String(y)) ? ({ he: "שנה ", en: "Year ", fr: "Année " }[LANG] || "") + y : String(y || "");
const adGrantForm = u => '<div class="adgf"><div class="adchips">' + [10, 25, 50, 100].map(n => '<button class="chf" data-adpts="' + n + '">+' + n + "</button>").join("") +
  '<input type="number" id="adPts" value="25" min="-500" max="500" step="1" aria-label="' + esc(t("adAmount")) + '"></div><div class="adchips">' + ["adWhyBeta", "adWhyFb", "adWhyHelp"].map(k => '<button class="chf" data-adwhy="' + esc(t(k)) + '">' + esc(t(k)) + "</button>").join("") + "</div>" +
  '<input type="text" id="adWhy" maxlength="80" placeholder="' + esc(t("adWhyPh")) + '" value="' + esc(t("adWhyBeta")) + '"><div class="adchips"><button class="primary" data-adsend="' + esc(u.uid) + '">' + esc(t("adGiveTo", u.name)) + '</button><button class="link" data-adcancel>' + esc(t("adCancel")) + "</button></div></div>";
async function adGrant(uid) {
  const pts = Math.trunc(Number(($("#adPts") || {}).value)), why = (($("#adWhy") || {}).value || "").trim();
  if (!pts || Math.abs(pts) > 500) return toast(t("adBadAmt")); if (why.length < 2) return toast(t("adNeedWhy"));
  try { const r = await adApi("admin/grant", { to: uid, pts, why }); toast(t("adGiven", pts > 0 ? "+" + pts : String(pts), r.total.all), 5000); useHit("adGrant"); AD.grantTo = null; adLoad("admin/users", { q: AD.q }, "users"); }
  catch (e) { toast(e.status === 403 ? t("adNo") : t("socNet")); }
}
document.addEventListener("click", e => {
  const g = s => e.target.closest(s); if (!g("#socAdmin")) return; let b;
  if ((b = g("[data-adtab]"))) return adGo(b.dataset.adtab);
  if ((b = g("[data-adimg]"))) { const u = b.dataset.adimg, c = FBIMG.get(u); if (c && c.err) { FBIMG.delete(u); return fbImgGet(u); } return fbImgView(u); }
  if ((b = g("[data-adfb]"))) return adFbOpen(b.dataset.adfb);
  if ((b = g("[data-adfbf]"))) { AD.fbf = b.dataset.adfbf; AD.fb = null; adDraw(); return adFbList(); }
  if (g("[data-adfbback]")) { AD.fbt = null; adDraw(); return adFbList(); }
  if (g("[data-adfbsend]")) return adFbSay();
  if ((b = g("[data-adfbst]"))) return adFbSt(b.dataset.adfbst);
  if (g("[data-adback]")) { if (AD.th && AD.crs) { AD.th = null; return adDraw(); } AD.th = null; AD.crs = null; return adDraw(); }
  if ((b = g("[data-adcrs]"))) { AD.crs = { name: "", thr: [] }; adApi("admin/course", { cid: b.dataset.adcrs }).then(r => { AD.crs = r; adDraw(); }).catch(() => { AD.crs = { err: t("socNet") }; adDraw(); }); return adDraw(); }
  if ((b = g("[data-adth]"))) { const [cid, tk] = b.dataset.adth.split("|"); AD.th = { name: "", msgs: [] }; adApi("admin/thread", { cid, tk }).then(r => { AD.th = r; adDraw(); const bx = $("#socAdmin .box"); if (bx) bx.scrollTop = bx.scrollHeight; }).catch(() => { AD.th = { err: t("socNet") }; adDraw(); }); return adDraw(); }
  if (g("[data-adgdlink]")) return adGdLink();
  if ((b = g("[data-adgdunlink]"))) { if (!AD.unl) { AD.unl = true; b.textContent = t("adGdSure"); setTimeout(() => { AD.unl = false; }, 4000); return; } AD.unl = false;     // a second tap to be sure
    return adApi("admin/gd/unlink", {}).then(() => adLoad("admin/gd/st", {}, "gd")).catch(() => toast(t("socNet"))); }
  if ((b = g("[data-adgd]"))) { const [uid, on] = b.dataset.adgd.split("|"); return adGdSet(uid, on === "1", b.dataset.n); }
  if ((b = g("[data-adgive]"))) { AD.grantTo = AD.grantTo === b.dataset.adgive ? null : b.dataset.adgive; AD.qFocus = false; return adDraw(); }
  if ((b = g("[data-adpts]"))) { const i = $("#adPts"); if (i) i.value = b.dataset.adpts; return; }
  if ((b = g("[data-adwhy]"))) { const i = $("#adWhy"); if (i) i.value = b.dataset.adwhy; return; }
  if (g("[data-adcancel]")) { AD.grantTo = null; return adDraw(); }
  if ((b = g("[data-adsend]"))) return adGrant(b.dataset.adsend);
  if (g("[data-adpk]")) return adPk();
  if (g("[data-adpkadd]")) { AD.adding = true; return adBegin(); }
  if (g("[data-adpkno]")) { AD.adding = false; return openAdmin(); }
});
document.addEventListener("focusin", e => { if (e.target.id === "adQ") AD.qFocus = true; });
document.addEventListener("focusout", e => { if (e.target.id === "adQ") AD.qFocus = false; });

return { open: openAdmin, claim: adminClaim };
};
