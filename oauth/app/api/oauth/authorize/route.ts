import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { generateCodeVerifier } from "@badgateway/oauth2-client";
import { oauth2Client } from "@/lib/oauth2Client";
import { OAuthFlowData, oauthFlowOptions } from "@/lib/session";

export async function GET() {
  const state = await generateCodeVerifier();
  const codeVerifier = await generateCodeVerifier();

  const flow = await getIronSession<OAuthFlowData>(cookies(), oauthFlowOptions);
  flow.state = state;
  flow.codeVerifier = codeVerifier;
  await flow.save();

  const url = await oauth2Client.authorizationCode.getAuthorizeUri({
    redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/api/oauth/callback`,
    scope: ["links.write", "tags.write", "domains.read"],
    state,
    codeVerifier,
  });

  return redirect(url);
}
