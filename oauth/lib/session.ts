import type { SessionOptions } from "iron-session";

export interface User {
  id: string;
  name: string;
  image?: string;
  workspace: {
    slug: string;
    name: string;
    logo: string | null;
  };
}

export interface SessionData {
  user?: User;
  accessToken?: string;
}

export interface OAuthFlowData {
  state?: string;
  codeVerifier?: string;
}

export const oauthFlowOptions: SessionOptions = {
  password: `${process.env.SECRET_COOKIE_PASSWORD}`,
  cookieName: "dub-oauth-flow",
  ttl: 600,
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  },
};

export const sessionOptions: SessionOptions = {
  password: `${process.env.SECRET_COOKIE_PASSWORD}`,
  cookieName: "iron-session/examples/next.js",
  // Secure: true should be used in production (HTTPS) but can't be used in development (HTTP)
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
  },
};
