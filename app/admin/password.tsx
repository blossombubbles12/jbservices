"use client";
import { useActionState, useEffect, useState } from "react";
import { replacePassword, verifyAddress } from "./account-actions";
import { Save } from "./controls";
export function PasswordForm({
  mode = "change",
}: {
  mode?: "reset" | "verify" | "change";
}) {
  const [token, set] = useState<string | null>(null);
  const [message, submit] = useActionState(replacePassword, "");
  useEffect(() => {
    set(location.hash.slice(1));
  }, []);
  if (mode !== "change" && !token)
    return (
      <p>
        {token === null
          ? "Checking link…"
          : "Open the complete link in your email."}
      </p>
    );
  if (mode === "verify")
    return (
      <form action={verifyAddress}>
        <input type="hidden" name="token" value={token!} />
        <Save>Confirm email address</Save>
      </form>
    );
  return (
    <form className="stack" action={submit}>
      {mode === "change" ? (
        <label>
          Current password
          <input
            required
            type="password"
            name="current"
            autoComplete="current-password"
          />
        </label>
      ) : (
        <input type="hidden" name="token" value={token!} />
      )}
      <label>
        New password
        <input
          type="password"
          name="password"
          minLength={12}
          maxLength={256}
          autoComplete="new-password"
          required
        />
      </label>
      <label>
        Confirm new password
        <input
          type="password"
          name="confirm"
          minLength={12}
          maxLength={256}
          autoComplete="new-password"
          required
        />
      </label>
      <p>
        Use at least 12 characters. Changing your password signs you out on
        every device.
      </p>
      {message && <p role="alert">{message}</p>}
      <Save>{mode === "change" ? "Change password" : "Reset password"}</Save>
    </form>
  );
}
