"use client";

import { Loader2, Plus, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { authClient } from "@/lib/auth/client";

const MAX_MB = 5;
const ACCEPT = { image: "image/jpeg,image/png,image/webp", document: "image/jpeg,image/png,image/webp,application/pdf" } as const;

interface Props {
  id: string;
  label: string;
  required?: boolean;
  kind: keyof typeof ACCEPT;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  uploadsEnabled: boolean;
  authEnabled: boolean;
}

function Picker(props: Props & { signedIn: boolean }) {
  const t = useTranslations("forms.upload");
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "uploading" | "error">("idle");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function upload(file: File) {
    if (file.size > MAX_MB * 1024 * 1024) {
      setState("error");
      setMessage(t("tooLarge", { size: MAX_MB }));
      return;
    }
    if (!ACCEPT[props.kind].split(",").includes(file.type)) {
      setState("error");
      setMessage(t("badType"));
      return;
    }
    setState("uploading");
    try {
      const sign = await fetch("/api/uploads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sign", kind: props.kind }),
      });
      if (!sign.ok) throw new Error("sign");
      const s = await sign.json();
      const body = new FormData();
      body.append("file", file);
      body.append("api_key", s.apiKey);
      body.append("timestamp", String(s.timestamp));
      body.append("signature", s.signature);
      body.append("folder", s.folder);
      body.append("type", s.type);
      body.append("allowed_formats", s.allowedFormats);
      const up = await fetch(s.uploadUrl, { method: "POST", body });
      if (!up.ok) throw new Error("upload");
      const r = await up.json();
      const confirm = await fetch("/api/uploads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "confirm", kind: props.kind, ...r }),
      });
      if (!confirm.ok) throw new Error("confirm");
      const { ref } = await confirm.json();
      setName(file.name);
      setState("idle");
      props.onChange(ref);
    } catch {
      setState("error");
      setMessage(t("failed"));
    }
  }

  if (!props.signedIn) {
    return (
      <p className="text-sm text-slate-500">
        <Link href="/sign-in" className="font-semibold text-un-700 underline">
          {t("signIn")}
        </Link>
      </p>
    );
  }

  return (
    <div>
      {props.value ? (
        <p className="flex items-center gap-2 text-sm text-slate-700">
          {t("uploaded", { name })}
          <button
            type="button"
            onClick={() => {
              props.onChange("");
              setName("");
            }}
            className="inline-flex items-center text-red-700 hover:underline"
          >
            <X aria-hidden className="size-3.5" />
            {t("remove")}
          </button>
        </p>
      ) : (
        <>
          <input
            ref={input}
            id={props.id}
            type="file"
            accept={ACCEPT[props.kind]}
            className="sr-only"
            aria-invalid={props.error ? true : undefined}
            aria-describedby={props.error ? `${props.id}-err` : undefined}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void upload(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={state === "uploading"}
            onClick={() => input.current?.click()}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 text-sm font-medium text-slate-600 hover:border-un-500 hover:bg-un-50 disabled:opacity-60"
          >
            {state === "uploading" ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <Plus aria-hidden className="size-4" strokeWidth={3} />}
            {state === "uploading" ? t("uploading") : t("choose")}
          </button>
        </>
      )}
      {state === "error" && (
        <p role="alert" className="mt-1 text-sm text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}

function SessionPicker(props: Props) {
  const { data, isPending } = authClient.useSession();
  if (isPending) return null;
  return <Picker {...props} signedIn={Boolean(data?.user)} />;
}

/** Private document upload (direct to Cloudinary, signed by the server). */
export function UploadField(props: Props) {
  const t = useTranslations("forms.upload");
  return (
    <div>
      <p className="mb-1.5 block text-sm font-medium text-slate-800">
        {props.label}
        {props.required ? " *" : ""}
      </p>
      {props.uploadsEnabled && props.authEnabled ? (
        <SessionPicker {...props} />
      ) : (
        <p className="rounded-lg bg-slate-50 px-3 py-2.5 text-sm text-slate-500">{t("unavailable")}</p>
      )}
      {props.error && (
        <p id={`${props.id}-err`} className="mt-1 text-sm text-red-700">
          {props.error}
        </p>
      )}
    </div>
  );
}
