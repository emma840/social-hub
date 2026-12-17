# SocialHub starter

A responsive social-account connection dashboard built with HTML, CSS and JavaScript.

## Run locally
1. Extract the project folder.
2. Open `index.html` in your browser, or use VS Code Live Server.

## Important: demo vs real account linking
This is a front-end starter. The connect buttons intentionally do **not** collect passwords or pretend that accounts were connected. The UI explains that OAuth setup is required.

To support real connections, you must:
1. Build a backend (for example Node.js/Express).
2. Register an application with each provider you intend to support.
3. Configure the provider's official OAuth authorization-code flow, redirect URI, scopes and app review requirements.
4. Keep client secrets on the server, use `state` and PKCE where supported, validate callbacks, and store tokens securely.
5. Add disconnect/revocation handling and a privacy policy.

Provider developer documentation:
- Google: https://developers.google.com/identity/protocols/oauth2
- Meta: https://developers.facebook.com/docs/facebook-login/
- Instagram: https://developers.facebook.com/docs/instagram-platform/
- TikTok: https://developers.tiktok.com/doc/login-kit-web/
- X: https://developer.x.com/en/docs/authentication/oauth-2-0

Do not ask users to type their social media passwords into your site.
