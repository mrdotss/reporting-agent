import "server-only"

/**
 * Whether a visitor can create a new account.
 *
 * Closed unless `RPT_REGISTRATION` is `open`. Read from the environment at call time,
 * like `RPT_PLATFORM_ADMIN_EMAILS`, so reopening sign-up is an edit to the deployment's
 * env file and a restart, never a release.
 *
 * Closed is the default on purpose: a deployment that is missing the setting turns
 * strangers away rather than letting them in. Closing affects new accounts only.
 * Every existing account signs in as before, and a signed-in account still accepts a
 * workspace invitation, because neither path creates a user.
 *
 * Both the `/register` page and `registerAction` ask this, and the action is the one
 * that matters: a Server Action is reachable by a direct POST whatever the page shows.
 */
export const REGISTRATION_VAR = "RPT_REGISTRATION"

export function isRegistrationOpen(): boolean {
  return (process.env[REGISTRATION_VAR] ?? "").trim().toLowerCase() === "open"
}
