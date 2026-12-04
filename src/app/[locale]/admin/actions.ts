"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { asRole, roles } from "@/lib/auth/roles";
import { requirePermission } from "@/lib/auth/server";
import { getDb } from "@/lib/db/client";
import { submissions, user as userTable } from "@/lib/db/schema";
import { isFormId } from "@/lib/forms/definitions";
import { submissionStatuses, type SubmissionStatus } from "@/lib/submissions";

export type ActionResult = { ok: boolean; code?: "forbidden" | "invalid" | "unavailable" | "ownRole" };

/** Change a submission's review status (editors and admins). */
export async function updateSubmissionStatus(formId: string, id: string, status: string): Promise<ActionResult> {
  const actor = await requirePermission("submissions.update");
  if (!actor) return { ok: false, code: "forbidden" };
  if (!isFormId(formId) || !submissionStatuses.includes(status as SubmissionStatus)) return { ok: false, code: "invalid" };
  const db = getDb();
  if (!db) return { ok: false, code: "unavailable" };
  await db
    .update(submissions)
    .set({ status, updatedAt: new Date() })
    .where(and(eq(submissions.id, id), eq(submissions.form, formId)));
  revalidatePath("/[locale]/admin", "layout");
  return { ok: true };
}

/** Permanently delete a submission (admins only). */
export async function deleteSubmission(formId: string, id: string): Promise<ActionResult> {
  const actor = await requirePermission("submissions.delete");
  if (!actor) return { ok: false, code: "forbidden" };
  if (!isFormId(formId)) return { ok: false, code: "invalid" };
  const db = getDb();
  if (!db) return { ok: false, code: "unavailable" };
  await db.delete(submissions).where(and(eq(submissions.id, id), eq(submissions.form, formId)));
  revalidatePath("/[locale]/admin", "layout");
  return { ok: true };
}

/** Change a user's role (admins only, never their own). */
export async function updateUserRole(userId: string, role: string): Promise<ActionResult> {
  const actor = await requirePermission("users.manage");
  if (!actor) return { ok: false, code: "forbidden" };
  if (actor.id === userId) return { ok: false, code: "ownRole" };
  if (!roles.includes(role as (typeof roles)[number])) return { ok: false, code: "invalid" };
  const db = getDb();
  if (!db) return { ok: false, code: "unavailable" };
  await db.update(userTable).set({ role: asRole(role), updatedAt: new Date() }).where(eq(userTable.id, userId));
  revalidatePath("/[locale]/admin/users", "page");
  return { ok: true };
}
