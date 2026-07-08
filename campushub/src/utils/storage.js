// Wraps localStorage for managing event sign-ups.
// Shared contract: 00-shared-contracts.md §4 — don't rename exports,
// Person 2/3/4 all import these directly.

const SIGNUPS_KEY = "campushub_signups";

function readSignups() {
  try {
    const raw = localStorage.getItem(SIGNUPS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSignups(signups) {
  localStorage.setItem(SIGNUPS_KEY, JSON.stringify(signups));
}

/**
 * Save a new signup. Generates id + createdAt, persists it, returns the
 * full saved object.
 * @param {{ eventId: string, name: string, email: string }} signup
 */
export function saveSignup({ eventId, name, email }) {
  const signups = readSignups();
  const newSignup = {
    id: `signup-${Date.now()}`,
    eventId,
    name,
    email,
    createdAt: new Date().toISOString(),
  };
  signups.push(newSignup);
  writeSignups(signups);
  return newSignup;
}

/** Return every stored signup. */
export function getSignups() {
  return readSignups();
}

/** Return signups for a single event. */
export function getSignupsByEvent(eventId) {
  return readSignups().filter((s) => s.eventId === eventId);
}

/** Whether the current "user" is already signed up for an event. */
export function isSignedUp(eventId) {
  return readSignups().some((s) => s.eventId === eventId);
}

/** Delete a signup by its id, persisting the result. */
export function deleteSignup(signupId) {
  const remaining = readSignups().filter((s) => s.id !== signupId);
  writeSignups(remaining);
  return remaining;
}
