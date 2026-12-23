# Custom Express Middleware

Three middleware functions written from scratch: a logger, an auth guard and a rate limiter.

Middleware runs between the request and the route handler. It either calls `next()` to continue or sends a response to stop.

| Middleware | Purpose | Blocks with |
|---|---|---|
| Logger | Records every request | Never blocks |
| Auth guard | Checks identity and role | 401 or 403 |
| Rate limiter | Limits requests per client | 429 |

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run logger
```

Servers run at `http://localhost:3000`. Run one at a time and stop it with `Ctrl+C`.

## Structure

- `middleware/`: the three middleware functions
- `1-logger.js` to `4-all-together.js`: servers that use them

## Testing

Send the requests with Postman or a similar client.

### Logger: `npm run logger`

| Request | Terminal output |
|---|---|
| GET `/` | `GET / -> 200` |
| GET `/slow` | `GET /slow -> 200`, about 1000ms |
| GET `/unknown` | `GET /unknown -> 404` |

### Auth guard: `npm run auth`

In Postman, open the **Authorization** tab and choose **Bearer Token**.

| Request | Token | Status |
|---|---|---|
| GET `/public` | none | 200 |
| GET `/profile` | none | 401 |
| GET `/profile` | `ali-token` | 200 |
| GET `/admin` | `ali-token` | 403 |
| GET `/admin` | `sara-token` | 200 |

### Rate limiter: `npm run limit`

Send GET `/limited` six times within 30 seconds. The first five return 200 and the sixth returns 429. The `X-RateLimit-Remaining` header shows how many requests are left.

### Combined: `npm run all`

GET `/api/profile` and `/api/admin` use the same tokens, with a limit of 10 requests per 30 seconds.

```
Request -> logger -> rate limiter -> auth guard -> route
```

## Exercises

1. Add the time of day to the logger output.
2. Add a new user and token.
3. Change the `/limited` limit to 3 requests per 10 seconds.
4. Move the logger below the rate limiter and check whether 429 responses are still logged.
5. Write a middleware that adds a custom header to every response.
