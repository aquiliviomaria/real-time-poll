import { LogIn, User } from "lucide-react";

export function UserWelcomeModal({ errorMessage, inputValue, onChange, onSubmit }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <section
        aria-labelledby="welcome-title"
        aria-modal="true"
        className="welcome-modal"
        role="dialog"
      >
        {/* Bola de Ouro trophy image */}
        <div className="modal-trophy-wrap">
          <img
            alt="Bola de Ouro"
            className="modal-trophy-img"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Icone_ballon_d%27or.svg/200px-Icone_ballon_d%27or.svg.png"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "block";
            }}
          />
          <span className="modal-trophy-fallback" style={{ display: "none" }}>🏆</span>
        </div>

        <p className="eyebrow" style={{ display: "block", textAlign: "center" }}>Bola de Ouro 2026</p>
        <h2 id="welcome-title">Como te chamas?</h2>
        <p className="modal-subtitle">Entra e vota no teu favorito</p>

        <form className="modal-form" onSubmit={onSubmit}>
          <div className="input-wrap">
            <User size={15} strokeWidth={2} className="input-icon" />
            <input
              aria-label="O teu nome"
              aria-invalid={Boolean(errorMessage)}
              autoComplete="name"
              autoFocus
              className="text-input text-input-icon"
              id="participant-name"
              maxLength={30}
              name="participant-name"
              onChange={(e) => onChange(e.target.value)}
              placeholder="Ex: João Silva"
              type="text"
              value={inputValue}
            />
          </div>

          {errorMessage && (
            <p className="form-error" role="alert">{errorMessage}</p>
          )}

          <button className="primary-button" type="submit">
            <LogIn size={16} strokeWidth={2.2} />
            Entrar e votar
          </button>
        </form>
      </section>
    </div>
  );
}
