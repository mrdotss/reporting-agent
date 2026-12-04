import type { Metadata } from "next"
import Link from "next/link"
import { connection } from "next/server"

import { RegisterForm } from "@/components/auth/register-form"
import { AuthFormColumn } from "@/components/auth/auth-form-column"
import { AuthPanel } from "@/components/auth/auth-panel"
import { buttonVariants } from "@/components/ui/button"
import { isRegistrationOpen } from "@/lib/auth/registration"
import { type MessageId, messageText } from "@/lib/messages/catalog"
import { cn } from "@/lib/utils"

/**
 * `/register` (Requirements 7.1, 7.2, 7.8, 7.11).
 *
 * A **server** component. It reads no search parameter, because registration is
 * never the resumption of an interrupted request — `registerAction` lands on the
 * dashboard, not on a `returnTo` target — so there is nothing here to sanitize.
 *
 * It is rendered per request, not prerendered: whether sign-up is open is read from
 * `RPT_REGISTRATION` at request time (`lib/auth/registration.ts`), and a page built
 * once would keep whatever the build machine's environment said. `connection()` is
 * what opts it out of the build-time render.
 *
 * Closed, the page shows no form at all, only a short note and the way to sign in,
 * beside the sign-in panel (the register panel's three steps start with creating an
 * account). The page is a courtesy; `registerAction` refuses on its own.
 */

const OPEN_METADATA: Metadata = {
  title: "Create an account",
  description:
    "Create an account to connect your environment and produce verified " +
    "utilization reports.",
}

export async function generateMetadata(): Promise<Metadata> {
  await connection()
  if (isRegistrationOpen()) return OPEN_METADATA
  return { title: text("ui.auth.registration_closed_title") }
}

export default async function RegisterPage() {
  await connection()

  if (!isRegistrationOpen()) return <RegistrationClosed />

  return (
    <>
      <AuthPanel kind="register" />
      <AuthFormColumn
        title="Create your account"
        description="Then connect your environment, read-only."
        footer={
          <>
            Already have an account?{" "}
            <Link href="/login" className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/30">
              Sign in
            </Link>
          </>
        }
      >
        <RegisterForm />
      </AuthFormColumn>
    </>
  )
}

function RegistrationClosed() {
  return (
    <>
      <AuthPanel kind="signin" />
      <AuthFormColumn
        title={text("ui.auth.registration_closed_title")}
        description={text("ui.auth.registration_closed_body")}
      >
        <Link href="/login" className={cn(buttonVariants(), "h-11 w-full text-[15px]")}>
          {text("ui.auth.registration_closed_action")}
        </Link>
      </AuthFormColumn>
    </>
  )
}

function text(id: MessageId): string {
  return messageText(id, "en") ?? ""
}
