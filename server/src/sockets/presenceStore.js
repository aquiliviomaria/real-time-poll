const presenceState = {
  sockets: new Map(),
  activities: [],
};

const MAX_ACTIVITY_ITEMS = 8;

function createPresencePayload() {
  const identifiedParticipants = Array.from(presenceState.sockets.values()).filter(
    (participant) => participant.name,
  );

  return {
    onlineUsers: presenceState.sockets.size,
    identifiedParticipants: identifiedParticipants.length,
  };
}

function pushActivity(activity) {
  presenceState.activities.unshift(activity);
  presenceState.activities = presenceState.activities.slice(0, MAX_ACTIVITY_ITEMS);
}

export function registerSocket(socketId) {
  presenceState.sockets.set(socketId, {
    name: null,
  });

  return createPresencePayload();
}

export function identifySocket(socketId, name) {
  const participant = presenceState.sockets.get(socketId);

  if (!participant) {
    return null;
  }

  if (participant.name === name) {
    return {
      presence: createPresencePayload(),
      activity: null,
    };
  }

  participant.name = name;

  const activity = {
    type: "user_joined",
    message: `${name} entrou na sessao`,
    createdAt: new Date().toISOString(),
  };

  pushActivity(activity);

  return {
    presence: createPresencePayload(),
    activity,
  };
}

export function removeSocket(socketId) {
  const participant = presenceState.sockets.get(socketId);

  if (!participant) {
    return {
      presence: createPresencePayload(),
      activity: null,
    };
  }

  presenceState.sockets.delete(socketId);

  if (!participant.name) {
    return {
      presence: createPresencePayload(),
      activity: null,
    };
  }

  const activity = {
    type: "user_left",
    message: `${participant.name} saiu da sessao`,
    createdAt: new Date().toISOString(),
  };

  pushActivity(activity);

  return {
    presence: createPresencePayload(),
    activity,
  };
}

export function addVoteActivity(name) {
  const activity = {
    type: "vote_registered",
    message: name ? `${name} registou um voto` : "Novo voto registado",
    createdAt: new Date().toISOString(),
  };

  pushActivity(activity);

  return activity;
}

export function getPresenceSnapshot() {
  return createPresencePayload();
}

export function getActivitySnapshot() {
  return [...presenceState.activities];
}
