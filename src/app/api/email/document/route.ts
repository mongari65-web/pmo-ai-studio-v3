import { requireUser } from "@/lib/auth/require-user"
import { NextRequest, NextResponse } from 'next/server'
import { documentEmail } from '@/lib/email/templates'
import { sendEmail } from '@/lib/email/send'

export async function POST(req: NextRequest) {
  const guard = await requireUser()
  if (!guard.ok) return guard.response
  try {
    const body = await req.json() as {
      email: string
      name?: string
      docType?: string
      projectName?: string
      downloadLink?: string
    }
    if (!body.email) return NextResponse.json({ error: 'email requis' }, { status: 400 })

    const template = documentEmail(body)
    const result   = await sendEmail({ to: body.email, subject: template.subject, html: template.html })
    return NextResponse.json({ success: result.success, messageId: result.messageId })
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Erreur' }, { status: 500 })
  }
}
