import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";
import { tryParseParticipantName } from "../utils/participantName.js";
import {
  parseParticipantToken,
  tryParseParticipantToken,
} from "../utils/participantToken.js";
import { addVoteActivity, getPresenceSnapshot } from "../sockets/presenceStore.js";

function mapPollForList(poll) {
  return {
    id: poll.id,
    question: poll.question,
    active: poll.active,
    createdAt: poll.createdAt,
    updatedAt: poll.updatedAt,
    options: poll.options.map((option) => ({
      id: option.id,
      text: option.text,
      countryName: option.countryName,
      countryFlag: option.countryFlag,
      imageUrl: option.imageUrl,
    })),
  };
}

function buildResultsPayload(poll, voteCounts) {
  const totalVotes = voteCounts.reduce((sum, item) => sum + item._count.optionId, 0);
  const votesByOptionId = new Map(
    voteCounts.map((item) => [item.optionId, item._count.optionId]),
  );

  return {
    pollId: poll.id,
    question: poll.question,
    totalVotes,
    results: poll.options.map((option) => {
      const votes = votesByOptionId.get(option.id) ?? 0;

      return {
        optionId: option.id,
        text: option.text,
        countryName: option.countryName,
        countryFlag: option.countryFlag,
        imageUrl: option.imageUrl,
        votes,
        percentage: totalVotes === 0 ? 0 : Number(((votes / totalVotes) * 100).toFixed(1)),
      };
    }),
  };
}

async function getViewerVote(client, pollId, participantToken) {
  if (!participantToken) {
    return {
      hasVoted: false,
      votedOptionId: null,
    };
  }

  const vote = await client.vote.findUnique({
    where: {
      pollId_clientToken: {
        pollId,
        clientToken: participantToken,
      },
    },
    select: {
      optionId: true,
    },
  });

  return {
    hasVoted: Boolean(vote),
    votedOptionId: vote?.optionId ?? null,
  };
}

async function loadPollForResults(client, pollId) {
  const poll = await client.poll.findUnique({
    where: { id: pollId },
    include: {
      options: {
        orderBy: { id: "asc" },
      },
    },
  });

  if (!poll) {
    throw new AppError(404, "Poll not found");
  }

  const voteCounts = await client.vote.groupBy({
    by: ["optionId"],
    where: { pollId },
    _count: {
      optionId: true,
    },
  });

  return buildResultsPayload(poll, voteCounts);
}

export async function listPolls() {
  const polls = await prisma.poll.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      options: {
        orderBy: { id: "asc" },
      },
    },
  });

  return polls.map(mapPollForList);
}

export async function getPollById(pollId, participantTokenHeader) {
  const poll = await prisma.poll.findUnique({
    where: { id: pollId },
    include: {
      options: {
        orderBy: { id: "asc" },
      },
    },
  });

  if (!poll) {
    throw new AppError(404, "Poll not found");
  }

  const participantToken = tryParseParticipantToken(
    Array.isArray(participantTokenHeader) ? participantTokenHeader[0] : participantTokenHeader,
  );
  const viewer = await getViewerVote(prisma, pollId, participantToken);

  return {
    ...mapPollForList(poll),
    viewer,
  };
}

export async function getPollResults(pollId, participantTokenHeader) {
  const participantToken = tryParseParticipantToken(
    Array.isArray(participantTokenHeader) ? participantTokenHeader[0] : participantTokenHeader,
  );
  const [results, viewer] = await Promise.all([
    loadPollForResults(prisma, pollId),
    getViewerVote(prisma, pollId, participantToken),
  ]);

  return {
    ...results,
    viewer,
  };
}

export async function castVote(
  pollId,
  optionId,
  participantNameHeader,
  participantTokenHeader,
  io,
) {
  const participantName = tryParseParticipantName(
    Array.isArray(participantNameHeader) ? participantNameHeader[0] : participantNameHeader,
  );
  const participantToken = parseParticipantToken(
    Array.isArray(participantTokenHeader) ? participantTokenHeader[0] : participantTokenHeader,
  );

  const voteResponse = await prisma.$transaction(async (transactionClient) => {
    const poll = await transactionClient.poll.findUnique({
      where: { id: pollId },
      select: {
        id: true,
        active: true,
      },
    });

    if (!poll) {
      throw new AppError(404, "Poll not found");
    }

    if (!poll.active) {
      throw new AppError(409, "Poll is inactive");
    }

    const option = await transactionClient.pollOption.findUnique({
      where: { id: optionId },
      select: {
        id: true,
        pollId: true,
      },
    });

    if (!option) {
      throw new AppError(404, "Option not found");
    }

    if (option.pollId !== pollId) {
      throw new AppError(409, "Option does not belong to this poll");
    }

    const existingVote = await transactionClient.vote.findUnique({
      where: {
        pollId_clientToken: {
          pollId,
          clientToken: participantToken,
        },
      },
      select: {
        id: true,
        optionId: true,
      },
    });

    const createdVote = existingVote
      ? await transactionClient.vote.update({
          where: {
            id: existingVote.id,
          },
          data: {
            optionId,
          },
        })
      : await transactionClient.vote.create({
          data: {
            pollId,
            optionId,
            clientToken: participantToken,
          },
        });

    const results = await loadPollForResults(transactionClient, pollId);

    return {
      voteId: createdVote.id,
      pollId,
      optionId,
      participantName,
      results,
    };
  });

  if (io) {
    const presence = getPresenceSnapshot();
    const activity = addVoteActivity(participantName);

    io.emit("poll:results_updated", {
      ...voteResponse.results,
      updatedAt: new Date().toISOString(),
      presence,
    });

    io.emit("presence:update", presence);

    if (activity) {
      io.emit("poll:activity", activity);
    }

    io.emit("poll:vote_registered", {
      message: participantName
        ? `Voto actualizado para ${participantName}.`
        : "Voto actualizado com sucesso.",
      participantName,
      pollId,
    });
  }

  return voteResponse;
}
