import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DemoAccountNotice() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shared demo account</CardTitle>
        <CardDescription>Some settings are turned off because everyone who tries the demo uses this account</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          You can&apos;t change the handle or password, create API tokens, share items, or delete this account. To use
          those, sign out and sign in with your own account.
        </p>
      </CardContent>
    </Card>
  );
}
