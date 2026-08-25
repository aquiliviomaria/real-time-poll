import { Check, RefreshCw, Vote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const RANK_CONFIG = [
  { medal: "🥇", label: "1º", color: "#FFD700", glow: "rgba(255,215,0,0.4)",    bg: "linear-gradient(135deg,rgba(255,215,0,0.1),rgba(255,165,0,0.06))",       border: "rgba(255,215,0,0.25)" },
  { medal: "🥈", label: "2º", color: "#C0C0C0", glow: "rgba(192,192,192,0.3)",  bg: "linear-gradient(135deg,rgba(192,192,192,0.08),rgba(148,163,184,0.05))", border: "rgba(192,192,192,0.2)" },
  { medal: "🥉", label: "3º", color: "#CD7F32", glow: "rgba(205,127,50,0.3)",   bg: "linear-gradient(135deg,rgba(205,127,50,0.08),rgba(180,100,30,0.05))",   border: "rgba(205,127,50,0.2)" },
  { medal: null,  label: "4º", color: "#64748b", glow: "rgba(100,116,139,0.15)", bg: "transparent", border: "rgba(100,116,139,0.12)" },
];

function getRc(rank) {
  return RANK_CONFIG[rank - 1] ?? { medal: null, label: `${rank}º`, color: "#64748b", glow: "transparent", bg: "transparent", border: "rgba(100,116,139,0.12)" };
}

export function CandidateCard({ disabled, isSelected, onVote, option, rank }) {
  const prevRankRef = useRef(rank);
  const [rankChanged, setRankChanged] = useState(false);
  const [rankDirection, setRankDirection] = useState(null);

  useEffect(() => {
    if (prevRankRef.current !== rank) {
      setRankDirection(rank < prevRankRef.current ? "up" : "down");
      setRankChanged(true);
      prevRankRef.current = rank;
      const t = setTimeout(() => setRankChanged(false), 2400);
      return () => clearTimeout(t);
    }
  }, [rank]);

  const rc = getRc(rank);

  return (
    <article
      className={`candidate-card ${isSelected ? "is-selected" : ""} ${rankChanged ? `rank-flash rank-${rankDirection}` : ""}`}
      style={{
        "--rank-glow": rc.glow,
        "--rank-color": rc.color,
        background: isSelected
          ? "linear-gradient(135deg,rgba(245,158,11,0.09),rgba(249,115,22,0.05)),rgba(255,255,255,0.035)"
          : rc.bg !== "transparent" ? `${rc.bg},rgba(255,255,255,0.025)` : "rgba(255,255,255,0.025)",
        borderColor: isSelected ? "rgba(245,158,11,0.45)" : rc.border,
        boxShadow: rank <= 3 ? `0 4px 32px ${rc.glow}` : undefined,
      }}
    >
      {/* rank */}
      <div className="candidate-rank-wrap">
        {rc.medal
          ? <div className="candidate-rank-medal" style={{ filter: `drop-shadow(0 0 8px ${rc.glow})` }}>{rc.medal}</div>
          : <div className="candidate-rank-num" style={{ color: rc.color }}>{rank}º</div>
        }
        {rankChanged && (
          <span className={`rank-arrow rank-arrow-${rankDirection}`}>
            {rankDirection === "up" ? "▲" : "▼"}
          </span>
        )}
      </div>

      {/* photo */}
      <div className="candidate-photo-wrap" style={{ boxShadow: `0 0 0 2px ${rc.color}55, 0 6px 20px rgba(0,0,0,0.4)` }}>
        <img
          alt={option.text}
          className="candidate-photo"
          loading="lazy"
          onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(option.text)}&background=1e293b&color=f4f6fb&size=300`; }}
          src={option.imageUrl}
        />
      </div>

      {/* body */}
      <div className="candidate-body">
        <div className="candidate-heading">
          <div className="candidate-name-block">
            <h3 className="candidate-name">{option.text}</h3>
            <p className="candidate-country">
              <img alt={option.countryName} className="candidate-flag" src={`https://flagcdn.com/w40/${option.countryFlag}.png`} />
              <span>{option.countryName || "País não definido"}</span>
            </p>
          </div>
          <button
            aria-label={`${isSelected ? "Trocar voto" : "Votar em"} ${option.text}`}
            className={`vote-action ${isSelected ? "vote-action-active" : ""}`}
            disabled={disabled}
            onClick={() => onVote(option.optionId)}
            type="button"
          >
            {isSelected
              ? <><Check size={14} strokeWidth={2.5} />Votado</>
              : <><Vote size={14} strokeWidth={2} />Votar</>}
          </button>
        </div>

        <div className="candidate-progress" role="img" aria-label={`${option.percentage}% dos votos`}>
          <div className="candidate-progress-track">
            <div className="candidate-progress-fill" style={{ width: `${option.percentage}%`, background: `linear-gradient(90deg,${rc.color}dd,${rc.color}77)` }} />
          </div>
          <strong className="candidate-pct" style={{ color: rc.color }}>{option.percentage}%</strong>
        </div>

        <div className="candidate-footer">
          <span className="votes-count">{option.votes} votos</span>
          {isSelected && <span className="change-vote-hint"><RefreshCw size={11} strokeWidth={2.2} />Clica noutro para trocar</span>}
          <span className="rank-label-badge" style={{ color: rc.color, borderColor: `${rc.color}44` }}>{rc.label} lugar</span>
        </div>
      </div>
    </article>
  );
}
