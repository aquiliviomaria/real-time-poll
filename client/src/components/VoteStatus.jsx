export function VoteStatus({ flashMessage, hasVoted, liveMessage, pollActive }) {
  return (
    <section className={`vote-status ${pollActive ? "is-live" : "is-closed"}`}>
      <strong>{pollActive ? "Votacao activa" : "Votacao encerrada"}</strong>
      <p>
        {!pollActive
          ? "A poll foi encerrada. Os botoes de voto foram desactivados."
          : hasVoted
            ? "Ja registaste o teu voto. Agora podes apenas acompanhar os resultados."
            : "Vote agora. Os resultados sao actualizados em tempo real."}
      </p>
      <p className="live-inline">{liveMessage}</p>
      {flashMessage ? <p className="flash-message">{flashMessage}</p> : null}
    </section>
  );
}
