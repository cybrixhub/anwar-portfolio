import { ActionForm, F } from "./form";
import { Title } from "./Shell";
import { Panel } from "./ui";
import { changePassword, closeAccount } from "@/lib/club/actions/auth";

export function AccountPage({ email, removal }: { email: string; removal: string }) {
  return (
    <>
      <Title note={`You sign in with ${email}.`}>Account</Title>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
        <Panel title="Change password">
          <ActionForm action={changePassword} submit="Change password">
            <div className="space-y-5">
              <F name="current" label="Current password" type="password" autoComplete="current-password" />
              <F name="password" label="New password" type="password" autoComplete="new-password" hint="At least 10 characters." />
              <F name="confirm" label="New password again" type="password" autoComplete="new-password" />
            </div>
          </ActionForm>
        </Panel>
        <Panel title="Close account" note={removal}>
          <ActionForm action={closeAccount} submit="Delete my account" tone="danger">
            <F name="closePassword" label="Your password" type="password" autoComplete="current-password" hint="This can't be undone." />
          </ActionForm>
        </Panel>
      </div>
    </>
  );
}
