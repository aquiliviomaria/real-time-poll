export function getApiInfo(_request, response) {
  response.status(200).json({
    success: true,
    data: {
      name: "Real-Time Poll API",
      message: "Abra o frontend Vite para testar a interface da votacao.",
      endpoints: [
        "/api/health",
        "/api/polls",
        "/api/polls/:id",
        "/api/polls/:id/results",
        "/api/polls/:id/votes",
      ],
    },
  });
}
