# Lost & Found — React App

A React (Vite) conversion of the Lost & Found static HTML build, with a Sign In / Sign Up
screen in front of it.

## Structure

```
src/
  main.jsx        entry point
  App.jsx         switches between AuthPage and LostFoundApp based on auth state
  AuthPage.jsx     Sign In / Sign Up screen (front-end only, no real backend)
  LostFoundApp.jsx the full Lost & Found application (home, lost/found lists,
                    my items, I-Card recovery, rewards, modals, etc.)
  index.css        minimal global reset
index.html
package.json
vite.config.js
```

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## How the auth flow works

`App.jsx` holds a single `user` state value:

- While `user` is `null`, it renders `<AuthPage onAuth={...} />`.
- `AuthPage` lets people switch between **Sign In** and **Sign Up** tabs. Submitting either
  form (after basic validation) calls `onAuth({ name, email, admission })`.
- `App.jsx` stores that in `user` state, which flips the app over to render
  `<LostFoundApp />`.

This is a **front-end-only mock** — there's no real backend, password hashing, or persistence.
To wire up real authentication:

1. Replace the body of `handleSubmit` in `AuthPage.jsx` with a call to your auth API
   (e.g. `fetch('/api/signin', ...)` or a service like Supabase/Firebase/Auth0).
2. On success, call `onAuth(userObjectFromYourApi)`.
3. Optionally persist the session (e.g. `localStorage`, a cookie, or a context provider)
   so refreshing the page doesn't log the user out — `App.jsx` is the natural place to
   read that back in on mount.
4. Pass `user` down into `<LostFoundApp user={user} />` if you want to personalize the
   sidebar profile chip (currently hardcoded to "Rohan Verma").

## Notes

- All styling is plain CSS injected via `<style>` tags inside each component (scoped under
  `.lf-app` and `.lf-auth` class wrappers), so no CSS framework or build step is required
  beyond what Vite already does for JSX.
- Fonts (Space Grotesk / Inter / JetBrains Mono) load from Google Fonts via `@import`.
