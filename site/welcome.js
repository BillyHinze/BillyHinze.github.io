// One-time welcome note, shown once per browser the first time the lobby is
// on screen and no other pop-up is open. Styled like the game's own cards.
const KEY = "steez8-welcome-seen-v1";
const seen = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };
const remember = () => { try { localStorage.setItem(KEY, "1"); } catch {} };

export function startWelcome() {
  if (seen()) return;
  const timer = setInterval(() => {
    if (seen()) return clearInterval(timer);
    const lobby = document.querySelector(".bc-shell .bc-ride, .bc-shell");
    const busy = document.querySelector(".modal-backdrop, .game-menu-backdrop, .lp-backdrop, .mountain-selector, canvas[aria-label$='ski mountain']");
    if (!lobby || busy || document.hidden) return;
    clearInterval(timer);
    show();
  }, 600);
}

function show() {
  remember();
  const style = document.createElement("style");
  style.textContent = `
.s8w-back{position:fixed;inset:0;z-index:2147482600;display:grid;place-items:center;background:#0a0d10a8;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);animation:s8w-in .18s ease-out}
@keyframes s8w-in{from{opacity:0}}
.s8w{width:min(460px,calc(100vw - 32px));padding:30px 30px 28px;border-radius:6px;background:#173040;box-shadow:0 0 0 1px #ffffff1c,0 30px 80px #000a;color:#fff;font-family:var(--body,"DM Sans",Arial,sans-serif);position:relative}
.s8w small{display:block;font-weight:700;font-size:11px;letter-spacing:.16em;color:#d8e6ee}
.s8w h2{margin:10px 0 16px!important;font-family:var(--display,"Knewave",Impact,sans-serif);font-style:italic;font-weight:400;text-transform:uppercase;font-size:46px;line-height:.92;transform:rotate(-1.5deg)}
.s8w p{margin:0 0 24px!important;font-size:17px;line-height:1.45;color:#e9f1f5}
.s8w-row{display:flex;gap:10px}
.s8w button{height:54px;border:0;border-radius:3px;cursor:pointer;font:inherit}
.s8w .s8w-ok{flex:1;display:flex;align-items:center;justify-content:space-between;padding:0 18px 0 22px;background:#f4f2ea;color:#101418;box-shadow:inset 0 0 0 2px #fff}
.s8w .s8w-ok span{font-family:var(--display,"Knewave",Impact,sans-serif);font-style:italic;text-transform:uppercase;font-size:24px}
.s8w .s8w-ok kbd{font:700 10px var(--body,sans-serif);letter-spacing:.1em;padding:6px 9px 5px;border-radius:8px;box-shadow:inset 0 0 0 2.3px #101418;background:none;color:#101418}
.s8w .s8w-share{padding:0 18px;background:#0000004d;color:#fff;box-shadow:inset 0 0 0 1.5px #ffffff40;font-weight:800;font-size:12px;letter-spacing:.08em}
.s8w .s8w-share:hover{box-shadow:inset 0 0 0 1.5px #fff}
.s8w-x{position:absolute;right:16px;top:14px;width:34px!important;height:34px!important;background:none;color:#fff;font-size:22px!important;line-height:1}`;
  document.head.append(style);
  const back = document.createElement("div");
  back.className = "s8w-back";
  back.innerHTML = `<div class="s8w" role="dialog" aria-modal="true" aria-labelledby="s8w-title">
  <button class="s8w-x" type="button" aria-label="Close">×</button>
  <small>WELCOME TO STEEZ8</small>
  <h2 id="s8w-title">Hello!</h2>
  <p>This project is constantly being worked on. To support us, share it around with your friends.</p>
  <div class="s8w-row"><button class="s8w-share" type="button">SHARE</button><button class="s8w-ok" type="button"><span>Got it</span><kbd>ENTER</kbd></button></div>
</div>`;
  const close = () => { back.remove(); style.remove(); removeEventListener("keydown", onKey, true); };
  const onKey = (e) => { if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); close(); } e.stopPropagation(); };
  addEventListener("keydown", onKey, true);
  back.querySelector(".s8w-ok").onclick = close;
  back.querySelector(".s8w-x").onclick = close;
  back.onpointerdown = (e) => { if (e.target === back) close(); };
  const share = back.querySelector(".s8w-share");
  share.onclick = async () => {
    const url = "https://steez8.me";
    try {
      if (navigator.share) await navigator.share({ title: "STEEZ8", text: "Free online ski and snowboard game", url });
      else { await navigator.clipboard.writeText(url); share.textContent = "LINK COPIED"; }
    } catch {}
  };
  document.body.append(back);
  back.querySelector(".s8w-ok").focus();
}
