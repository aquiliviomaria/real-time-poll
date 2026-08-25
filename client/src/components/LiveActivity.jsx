export function LiveActivity({ items }) {
  return (
    <section className="side-card">
      <div className="side-card-header">
        <h3>Actividade recente</h3>
        <span>Em directo</span>
      </div>

      {items.length === 0 ? (
        <p className="side-empty">Ainda nao houve actividade nesta sessao.</p>
      ) : (
        <ul className="activity-list">
          {items.map((item, index) => (
            <li className="activity-item" key={`${item.createdAt}-${index}`}>
              <span className="activity-dot" aria-hidden="true" />
              <div>
                <p>{item.message}</p>
                <time dateTime={item.createdAt}>
                  {new Date(item.createdAt).toLocaleTimeString("pt-PT", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </time>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
