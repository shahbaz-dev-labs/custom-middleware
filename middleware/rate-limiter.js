// Rate limiter: caps how many requests each client can send in a time window.
// Example: limit 5 and windowMs 30000 allow 5 requests per 30 seconds.

export function rateLimiter({ limit, windowMs }) {
  // ip -> { count, resetAt }
  // Created once here, so the counts are kept between requests.
  const visitors = new Map();

  return (req, res, next) => {
    const now = Date.now();
    let visitor = visitors.get(req.ip);

    // First visit, or the previous window has ended: start a new window
    if (!visitor || now >= visitor.resetAt) {
      visitor = { count: 0, resetAt: now + windowMs };
      visitors.set(req.ip, visitor);
    }

    visitor.count++;
    res.set("X-RateLimit-Limit", String(limit));
    res.set("X-RateLimit-Remaining", String(Math.max(0, limit - visitor.count)));

    if (visitor.count > limit) {
      const seconds = Math.ceil((visitor.resetAt - now) / 1000);
      res.set("Retry-After", String(seconds));
      return res.status(429).json({ error: `Too many requests. Try again in ${seconds} seconds` });
    }

    next();
  };
}

// Limitations: counts are lost on restart and old IPs are never removed.
// Production apps usually keep this data in a shared store such as Redis.
