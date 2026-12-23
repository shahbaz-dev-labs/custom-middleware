// Logger: records each request, its response status and how long it took.

export function logger(req, res, next) {
  const start = performance.now();

  // The status is not known yet, so wait for "finish",
  // which fires once the response has been sent.
  res.on("finish", () => {
    const ms = (performance.now() - start).toFixed(1);
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
  });

  next(); // The logger never blocks a request
}
