"use client";

import { createAuthClient } from "better-auth/react";

/** Browser auth client. Calls /api/auth/* on the same origin. */
export const authClient = createAuthClient();
