import { redirect } from 'next/navigation';
import Link from 'next/link';
import { configured, supabaseServer } from '@/lib/supabase/server';
import { acceptInvite } from '@/app/actions';
import { ActionForm } from '@/components/action-form';

export default async function Invite({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[a-f0-9]{48}$/.test(token))
    return (
      <main className="setup">
        <h1>Invalid invitation</h1>
        <p>
          Check that you opened the full link. If it still doesn’t work, ask your GM for a new one.
        </p>
        <Link href="/">Back to your games</Link>
      </main>
    );
  const loginUrl = `/login?next=${encodeURIComponent(`/invite/${token}`)}`;
  if (!configured()) redirect(loginUrl);
  const db = await supabaseServer();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect(loginUrl);
  return (
    <main className="setup">
      <Link className="brand" href="/">
        ◈ Not Another Simple Vtt
      </Link>
      <h1>Join your party</h1>
      <p className="muted">Choose the name other players will see at the table.</p>
      <section className="card">
        <ActionForm action={acceptInvite} label="Accept invitation">
          <input type="hidden" name="token" value={token} />
          <label>
            Your display name
            <input
              name="display_name"
              required
              maxLength={80}
              placeholder="Your name at the table"
            />
          </label>
        </ActionForm>
      </section>
    </main>
  );
}
