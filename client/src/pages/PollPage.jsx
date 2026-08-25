import { CheckCircle, Trophy, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CandidateCard } from "../components/CandidateCard";
import { PollHeader } from "../components/PollHeader";
import { StatsCards } from "../components/StatsCards";
import { UserWelcomeModal } from "../components/UserWelcomeModal";
import { fetchPoll, fetchPollResults, fetchPolls, submitVote } from "../services/pollApi";
import { getSocket } from "../socket/socketClient";
import { sanitizeParticipantName, validateParticipantName } from "../utils/participantName";
import { getParticipantToken, getStoredParticipantName, storeParticipantName } from "../utils/participantSession";

export function PollPage() {
  const [poll, setPoll] = useState(null);
  const [results, setResults] = useState(null);
  const [presence, setPresence] = useState({ onlineUsers: 0, identifiedParticipants: 0 });
  const [selectedOptionId, setSelectedOptionId] = useState("");
  const [participantName, setParticipantName] = useState(() => sanitizeParticipantName(getStoredParticipantName()));
  const [participantToken] = useState(() => getParticipantToken());
  const [draftParticipantName, setDraftParticipantName] = useState(() => sanitizeParticipantName(getStoredParticipantName()));
  const [nameError, setNameError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [socketState, setSocketState] = useState("connecting");
  const [flashMessage, setFlashMessage] = useState("");

  useEffect(() => {
    if (!participantToken) return;
    let isActive = true;

    async function loadPollPage() {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const polls = await fetchPolls();
        const activePoll = polls.find((item) => item.active) ?? polls[0] ?? null;

        if (!activePoll) {
          if (isActive) { setPoll(null); setResults(null); }
          return;
        }

        const [pollData, resultsData] = await Promise.all([
          fetchPoll(activePoll.id, participantToken),
          fetchPollResults(activePoll.id, participantToken),
        ]);

        if (!isActive) return;

        setPoll(pollData);
        setResults(resultsData);
        setSelectedOptionId(String(resultsData.viewer?.votedOptionId ?? resultsData.results[0]?.optionId ?? ""));
      } catch (error) {
        if (isActive) setErrorMessage(error.message || "Falha ao carregar a poll");
      } finally {
        if (isActive) setIsLoading(false);
      }
    }

    loadPollPage();
    return () => { isActive = false; };
  }, [participantToken]);

  useEffect(() => {
    const socket = getSocket();

    const handleConnect = () => {
      setSocketState("connected");
      if (participantName) socket.emit("user:joined", { name: participantName });
    };

    const handleDisconnect = () => setSocketState("reconnecting");

    const handlePresenceUpdate = (payload) => setPresence(payload);

    const handleResultsUpdate = (payload) => {
      setResults((cur) => {
        if (!cur || cur.pollId !== payload.pollId) return cur;
        return { ...payload, viewer: cur.viewer };
      });
      if (payload.presence) setPresence(payload.presence);
      setFlashMessage("Resultados sincronizados ✓");
    };

    const handleVoteRegistered = (payload) => {
      if (payload.pollId === poll?.id && payload.participantName === participantName) {
        setFlashMessage("Voto actualizado ✓");
      }
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("presence:update", handlePresenceUpdate);
    socket.on("poll:results_updated", handleResultsUpdate);
    socket.on("poll:vote_registered", handleVoteRegistered);

    if (socket.connected && participantName) {
      socket.emit("user:joined", { name: participantName });
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("presence:update", handlePresenceUpdate);
      socket.off("poll:results_updated", handleResultsUpdate);
      socket.off("poll:vote_registered", handleVoteRegistered);
    };
  }, [participantName, poll?.id]);

  useEffect(() => {
    if (!flashMessage) return;
    const t = window.setTimeout(() => setFlashMessage(""), 3000);
    return () => window.clearTimeout(t);
  }, [flashMessage]);

  const rankedResults = useMemo(() => {
    if (!results) return [];
    return [...results.results].sort((a, b) => b.votes !== a.votes ? b.votes - a.votes : a.text.localeCompare(b.text));
  }, [results]);

  const leadingCandidate = rankedResults[0] ?? null;

  async function handleVote(optionId) {
    if (!poll || !participantName) return;
    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const response = await submitVote(poll.id, Number(optionId), participantName, participantToken);
      setResults({ ...response.results, viewer: { hasVoted: true, votedOptionId: Number(optionId) } });
      setSelectedOptionId(String(optionId));
    } catch (error) {
      setErrorMessage(error.message || "Falha ao submeter o voto");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleParticipantSubmit(event) {
    event.preventDefault();
    const validationMessage = validateParticipantName(draftParticipantName);
    if (validationMessage) { setNameError(validationMessage); return; }
    const sanitizedName = sanitizeParticipantName(draftParticipantName);
    storeParticipantName(sanitizedName);
    setParticipantName(sanitizedName);
    setDraftParticipantName(sanitizedName);
    setNameError("");
    getSocket().emit("user:joined", { name: sanitizedName });
  }

  function handleDraftNameChange(value) {
    setDraftParticipantName(value);
    if (nameError) setNameError(validateParticipantName(value));
  }

  if (isLoading) {
    return (
      <main className="app-shell">
        <section className="poll-surface">
          <div className="loading-state">
            <span className="loading-ball">⚽</span>
            <h2 className="loading-title">A carregar a votação...</h2>
          </div>
        </section>
      </main>
    );
  }

  if (errorMessage && !poll) {
    return (
      <main className="app-shell">
        <section className="poll-surface">
          <h2 className="loading-title">Erro ao carregar</h2>
          <p className="load-copy">{errorMessage}</p>
        </section>
      </main>
    );
  }

  if (!poll || !results) {
    return (
      <main className="app-shell">
        <section className="poll-surface">
          <h2 className="loading-title">Sem polls disponíveis</h2>
          <p className="load-copy">Activa uma poll para testar a experiência em tempo real.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      {!participantName && (
        <UserWelcomeModal
          errorMessage={nameError}
          inputValue={draftParticipantName}
          onChange={handleDraftNameChange}
          onSubmit={handleParticipantSubmit}
        />
      )}

      <section className="poll-surface">
        <PollHeader
          onlineUsers={presence.onlineUsers}
          participantName={participantName || "Participante"}
          pollActive={poll.active}
          socketState={socketState}
        />

        <section className="hero-panel">
          <div>
            <p className="hero-kicker"><Trophy size={11} style={{ display: "inline", marginRight: 5, verticalAlign: "middle" }} />Pergunta actual</p>
            <h2 className="hero-title">{poll.question}</h2>
          </div>
          <div className="hero-inline-stats">
            <span><Trophy size={14} strokeWidth={1.8} style={{ flexShrink: 0 }} />{results.totalVotes} votos</span>
            <span><Users size={14} strokeWidth={1.8} style={{ flexShrink: 0 }} />{presence.onlineUsers} {presence.onlineUsers === 1 ? "pessoa" : "pessoas"} online</span>
          </div>
        </section>

        <StatsCards
          identifiedParticipants={presence.identifiedParticipants}
          leadingCandidate={leadingCandidate}
          onlineUsers={presence.onlineUsers}
          totalVotes={results.totalVotes}
        />

        {flashMessage && (
          <p className="flash-banner">
            <CheckCircle size={15} strokeWidth={2.2} style={{ flexShrink: 0 }} />
            {flashMessage}
          </p>
        )}
        {errorMessage && <p className="inline-error" role="alert">{errorMessage}</p>}

        <section className="candidates-column">
          {rankedResults.map((option, index) => (
            <CandidateCard
              disabled={isSubmitting || !poll.active || !participantName}
              isSelected={selectedOptionId === String(option.optionId) || results.viewer?.votedOptionId === option.optionId}
              key={option.optionId}
              onVote={handleVote}
              option={option}
              rank={index + 1}
            />
          ))}
        </section>
      </section>
    </main>
  );
}
