# Connect Instagram data

The site is live without credentials, but live hashtag data requires Meta approval and an eligible Instagram Professional account.

1. In GitHub, open **Settings → Secrets and variables → Actions**.
2. Add repository secret `IG_ACCESS_TOKEN` with an authorized access token.
3. Add repository secret `IG_USER_ID` with the Instagram Professional account ID.
4. Optionally add repository variable `META_GRAPH_VERSION` (default: `v27.0`).
5. Open **Actions → Refresh Instagram tracker → Run workflow**.

The token must have the permissions and access level Meta requires for Instagram hashtag search and recent media. The workflow never stores credentials in the repository. If Meta rejects the request, inspect the failed workflow log and verify app review, token validity, account eligibility, and scopes.

The API returns a limited recent public-media sample, not every post or all-time hashtag statistics. Instagram may limit fields and metrics. No scraping is performed.
