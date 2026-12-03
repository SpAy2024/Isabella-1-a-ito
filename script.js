const config = window.INVITATION_CONFIG || {};
const $ = id => document.getElementById(id);

$("openInvite").addEventListener("click", () => {
  $("welcome").hidden = true;
  $("details").hidden = false;
  $("details").scrollIntoView({behavior:"smooth", block:"start"});
  updateCountdown();
});

function updateCountdown() {
  const target = new Date(config.eventDate).getTime();
  const diff = target - Date.now();
  if (!Number.isFinite(target)) return;
  if (diff <= 0) {
    $("countdown").innerHTML = "<p>¡Hoy es el gran día! 🎉</p>";
    return;
  }
  const d = 86400000, h = 3600000, m = 60000;
  const vals = {days:Math.floor(diff/d), hours:Math.floor(diff%d/h),
    minutes:Math.floor(diff%h/m), seconds:Math.floor(diff%m/1000)};
  Object.entries(vals).forEach(([id,v]) => $(id).textContent = String(v).padStart(2,"0"));
}
updateCountdown();
setInterval(updateCountdown, 1000);

const wa = $("whatsappButton");
wa.href = `https://wa.me/${String(config.whatsappNumber).replace(/\\D/g,"")}?text=${encodeURIComponent(config.whatsappMessage)}`;
$("mapsButton").href = config.mapsUrl;

const music = $("backgroundMusic");
$("musicButton").addEventListener("click", async () => {
  try {
    if (music.paused) { await music.play(); $("musicButton").textContent = "Ⅱ Pausar música"; }
    else { music.pause(); $("musicButton").textContent = "♫ Activar música"; }
  } catch { alert("Agrega tu canción como assets/musica.mp3 para activar la música."); }
});