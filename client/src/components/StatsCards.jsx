import { BarChart2, Crown, Users } from "lucide-react";

export function StatsCards({ identifiedParticipants, leadingCandidate, onlineUsers, totalVotes }) {
  const leaderLabel = leadingCandidate ? leadingCandidate.text : "—";

  return (
    <section aria-label="Estatísticas da votação" className="stats-grid">

      <article className="stat-card stat-card-online">
        <Users size={22} strokeWidth={1.8} className="stat-card-svg-icon" />
        <strong>{onlineUsers}</strong>
        <span className="stat-card-label">Online agora</span>
      </article>

      <article className="stat-card stat-card-votes">
        <BarChart2 size={22} strokeWidth={1.8} className="stat-card-svg-icon" />
        <strong>{totalVotes}</strong>
        <span className="stat-card-label">{identifiedParticipants} participantes</span>
      </article>

      <article className="stat-card stat-card-leader">
        <Crown size={22} strokeWidth={1.8} className="stat-card-svg-icon" />
        <strong className="stat-leader-name">{leaderLabel}</strong>
        <span className="stat-card-label">Em 1º lugar</span>
      </article>

    </section>
  );
}
