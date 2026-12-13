import { useCallback, useEffect, useRef, useState } from "react";

import { site } from "../config";

/** Where a form submission is in its life: nothing yet, on its way, delivered or failed. */
export type FormSendStatus = "idle" | "sending" | "sent" | "error";

/** How long the "sent" state stays on screen before the form is ready again. */
const RESET_AFTER_MS = 4000;

const ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Sends a form to Narcis's inbox through Web3Forms and tracks its status.
 * Each field becomes one line of the email; `subject` sets the email subject
 * and `email` becomes the reply-to address.
 * @returns The current status and a `send` function that resolves to true on success.
 */
export function useFormSend(): {
  status: FormSendStatus;
  send: (fields: Record<string, string>) => Promise<boolean>;
} {
  const [status, setStatus] = useState<FormSendStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => (): void => clearTimeout(timer.current), []);

  const send = useCallback(async (fields: Record<string, string>): Promise<boolean> => {
    clearTimeout(timer.current);
    setStatus("sending");
    let ok = false;
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: new Headers([
          ["Content-Type", "application/json"],
          ["Accept", "application/json"]
        ]),
        body: JSON.stringify({
          ...fields,
          access_key: site.formAccessKey,
          from_name: site.name
        })
      });
      const data = (await res.json()) as { success?: boolean };
      ok = res.ok && data.success === true;
    } catch {
      ok = false;
    }
    setStatus(ok ? "sent" : "error");
    timer.current = setTimeout(() => setStatus("idle"), RESET_AFTER_MS);
    return ok;
  }, []);

  return { status, send };
}
