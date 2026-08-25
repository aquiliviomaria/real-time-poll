import { Users, Wifi, WifiOff } from "lucide-react";

export function PollHeader({ onlineUsers, participantName, socketState }) {
  const isConnected = socketState === "connected";

  return (
    <header className="poll-topbar">
      <div className="brand-block">
        <div className="brand-icon" aria-hidden="true">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Icone_ballon_d%27or.svg/200px-Icone_ballon_d%27or.svg.png"
            alt="Bola de Ouro"
            className="brand-trophy-img"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.textContent = "⚽";
            }}
          />
        </div>
        <div>
          <p className="brand-kicker">Votação em Tempo Real</p>
          <h1 className="brand-title">Bola de Ouro 2026</h1>
        </div>
      </div>

      <div className="topbar-meta" aria-label="Estado da sessão">
        <span className="meta-chip meta-chip-user">
          <Users size={13} strokeWidth={2.2} />
          Olá, {participantName}
        </span>
        <span className="meta-chip meta-chip-online">
          <span className="pulse-dot" />
          {onlineUsers} {onlineUsers === 1 ? "pessoa" : "pessoas"} online
        </span>
        <span className={`meta-chip ${isConnected ? "is-connected" : "is-reconnecting"}`}>
          {isConnected
            ? <><Wifi size={13} strokeWidth={2.2} /> Ao vivo</>
            : <><WifiOff size={13} strokeWidth={2.2} /> Reconectando...</>
          }
        </span>
      </div>
    </header>
  );
}
