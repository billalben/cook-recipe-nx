/**
 * Tiny app-wide notification bus backing the <Snackbar /> component.
 * Decoupled from any data store: callers just announce a message.
 */

const SNACKBAR_EVENT = "cookio:snackbar";

export function showSnackbar(text: string): void {
  window.dispatchEvent(
    new CustomEvent<string>(SNACKBAR_EVENT, { detail: text }),
  );
}

export function subscribeSnackbar(listener: (text: string) => void) {
  const handler = (event: Event) => {
    const { detail } = event as CustomEvent<unknown>;
    if (typeof detail === "string" && detail) listener(detail);
  };
  window.addEventListener(SNACKBAR_EVENT, handler);
  return () => window.removeEventListener(SNACKBAR_EVENT, handler);
}
