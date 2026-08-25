export function validateRequest(schema, property) {
  return (request, _response, next) => {
    request[property] = schema.parse(request[property]);
    next();
  };
}
