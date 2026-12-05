# Campground Tickets bug hunt

A small ticket page with a seven-rule spec (`SPEC.md`), five switchable bugs, 12 Playwright tests I wrote from the spec, and a bounty runner that scores them.

Scoreboard: https://campground-tickets-bugs.vercel.app (5 of 5 bugs caught, 0 broken tests)

My own practice app, not the Handshake starter. Events and sales are made up.

```
npm install
npx playwright install chromium   # or set CHROME_PATH to an installed Chrome
npx playwright test               # runs against the correct app (BUGS empty)
BUGS=fee npx playwright test      # switch one bug on: fee, limit, code, email, remaining
node bounty.js                    # runs every case and writes console/scoreboard.js
```

A bug counts as caught if some test fails with it on. A test that fails on the correct app is broken and doesn't count.
