import {
  castVote,
  getPollById,
  getPollResults,
  listPolls,
} from "../services/pollService.js";

export async function getPollCollection(_request, response) {
  const polls = await listPolls();

  response.status(200).json({
    success: true,
    data: polls,
  });
}

export async function getPoll(request, response) {
  const poll = await getPollById(
    request.params.id,
    request.headers["x-participant-token"],
  );

  response.status(200).json({
    success: true,
    data: poll,
  });
}

export async function getPollResultSnapshot(request, response) {
  const results = await getPollResults(
    request.params.id,
    request.headers["x-participant-token"],
  );

  response.status(200).json({
    success: true,
    data: results,
  });
}

export async function createVote(request, response) {
  const io = request.app.locals.io;
  const voteResult = await castVote(
    request.params.id,
    request.body.optionId,
    request.headers["x-participant-name"],
    request.headers["x-participant-token"],
    io,
  );

  response.status(201).json({
    success: true,
    data: voteResult,
  });
}
