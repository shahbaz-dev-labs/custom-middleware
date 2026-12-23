// Auth guard: asks two questions.
//   1. Who are you?        -> 401 if unknown
//   2. Are you allowed?    -> 403 if not

// Demo data only. Real applications verify tokens with a database or JWT
// and never hard-code them.
const USERS = new Map([
  ["ali-token", { name: "Ali", role: "user" }],
  ["sara-token", { name: "Sara", role: "admin" }],
]);

export function requireLogin(req, res, next) {
  // Expected header: "Authorization: Bearer ali-token"
  const [type, token] = (req.get("authorization") ?? "").split(" ");
  const user = type === "Bearer" ? USERS.get(token) : undefined;

  if (!user) {
    return res.status(401).json({ error: "Login required: missing or invalid token" });
  }

  req.user = user; // Available to later handlers
  next();
}

// Not a middleware itself: it returns one configured for the given role.
// Must run after requireLogin, which sets req.user.
export function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: `Requires the ${role} role` });
    }
    next();
  };
}
