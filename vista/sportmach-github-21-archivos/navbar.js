const SPORTMACH_ROUTES = [
  { label: "Inicio", file: "index.html", icon: "home", nav: true },
  { label: "Torneos", file: "torneos.html", icon: "emoji_events", nav: true },
  { label: "Canchas", file: "canchas.html", icon: "stadium", nav: true },
  { label: "Grupos", file: "grupos.html", icon: "groups", nav: true },
  { label: "Ranking", file: "ranking.html", icon: "leaderboard", nav: true },
  { label: "Actividades", file: "actividades.html", icon: "directions_run", nav: true },
  { label: "Planes Pro", file: "planes.html", icon: "workspace_premium", nav: true },

  { label: "Detalle Torneo", file: "torneos-detalle.html", icon: "military_tech", nav: false },
  { label: "Reservar Cancha", file: "canchas-reserva.html", icon: "event_available", nav: false },
  { label: "Detalle Grupo", file: "grupos-detalle.html", icon: "diversity_3", nav: false },
  { label: "Detalle Actividad", file: "actividades-detalle.html", icon: "sprint", nav: false },
  { label: "Publicar Idea", file: "publicar-ideas.html", icon: "add_circle", nav: false },
  { label: "Ideas Comunidad", file: "publicar-ideas-detalle.html", icon: "lightbulb", nav: false },
  { label: "Mensajes", file: "mensajes.html", icon: "chat_bubble", nav: false },
  { label: "Notificaciones", file: "notificaciones.html", icon: "notifications", nav: false },
  { label: "Mi Perfil", file: "perfil.html", icon: "person", nav: false },
  { label: "Editar Perfil", file: "perfil-editar.html", icon: "manage_accounts", nav: false },
  { label: "Mi Historial", file: "mi-historial.html", icon: "history", nav: false },
  { label: "Soporte y Ayuda", file: "soporte.html", icon: "help", nav: false },
  { label: "Iniciar Sesión", file: "login.html", icon: "login", nav: false },
  { label: "Registro", file: "registro.html", icon: "person_add", nav: false }
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("sportmach-navbar");
  if (!container) return;

  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  const mainNavHTML = SPORTMACH_ROUTES.filter(r => r.nav).map(r => {
    const active = currentFile === r.file;
    return `<a href="${r.file}" class="px-3 py-2 rounded-lg text-sm transition-colors ${
      active ? "bg-[#00e677]/15 text-[#00e677] font-bold" : "text-gray-300 hover:bg-[#18261f] hover:text-white font-medium"
    }">${r.label}</a>`;
  }).join("");

  const allPagesHTML = SPORTMACH_ROUTES.map((r, i) => {
    const active = currentFile === r.file;
    return `
      <a href="${r.file}" class="flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
        active ? "bg-[#00e677]/20 text-[#00e677] font-bold" : "text-gray-200 hover:bg-[#22342b]"
      }">
        <span class="flex items-center gap-2">
          <span class="material-symbols-outlined text-base">${r.icon}</span>
          <span>${i + 1}. ${r.label}</span>
        </span>
        <span class="text-[10px] text-gray-500 font-mono">${r.file}</span>
      </a>`;
  }).join("");

  container.innerHTML = `
    <header class="sticky top-0 z-50 w-full border-b border-[#283930] bg-[#0f1713]/95 backdrop-blur-md font-['Lexend',sans-serif]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between gap-3">
          <a href="index.html" class="flex items-center gap-2.5 shrink-0">
            <div class="flex size-10 items-center justify-center rounded-xl bg-[#00e677] text-[#0f1713]">
              <span class="material-symbols-outlined font-bold">sports_soccer</span>
            </div>
            <span class="text-xl font-black text-white">Sport<span class="text-[#00e677]">Mach</span></span>
          </a>

          <nav class="hidden xl:flex items-center gap-1">${mainNavHTML}</nav>

          <div class="flex items-center gap-2">
            <div class="relative">
              <button id="sm-map-btn" type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#18261f] border border-[#283930] hover:border-[#00e677] text-xs font-bold text-[#00e677]">
                <span class="material-symbols-outlined text-base">apps</span>
                <span>21 Vistas</span>
              </button>
              <div id="sm-map-menu" class="hidden absolute right-0 mt-2 w-80 max-h-[75vh] overflow-y-auto rounded-xl bg-[#18261f] border border-[#283930] shadow-2xl p-2 z-50 space-y-0.5">
                <div class="px-3 py-1.5 text-[10px] font-bold uppercase text-gray-400 border-b border-[#283930] mb-1">Navegación Completa (21 Archivos)</div>
                ${allPagesHTML}
              </div>
            </div>

            <a href="publicar-ideas.html" class="hidden sm:flex items-center gap-1 bg-[#00e677] hover:bg-[#00b35c] text-[#0f1713] font-bold text-xs px-3 py-2 rounded-lg">
              <span class="material-symbols-outlined text-base">add</span>
              <span>Publicar</span>
            </a>

            <a href="mensajes.html" class="p-2 rounded-lg text-gray-300 hover:bg-[#18261f] hover:text-[#00e677]" title="Mensajes">
              <span class="material-symbols-outlined">chat_bubble</span>
            </a>

            <a href="notificaciones.html" class="p-2 rounded-lg text-gray-300 hover:bg-[#18261f] hover:text-[#00e677]" title="Notificaciones">
              <span class="material-symbols-outlined">notifications</span>
            </a>

            <a href="perfil.html" class="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-[#18261f] border border-[#283930] hover:border-[#00e677]">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Perfil" class="size-7 rounded-full object-cover" />
              <span class="hidden md:block text-xs font-semibold text-white">Perfil</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  `;

  const btn = document.getElementById("sm-map-btn");
  const menu = document.getElementById("sm-map-menu");
  btn.addEventListener("click", (e) => { e.stopPropagation(); menu.classList.toggle("hidden"); });
  document.addEventListener("click", (e) => { if (!menu.contains(e.target) && !btn.contains(e.target)) menu.classList.add("hidden"); });
});
