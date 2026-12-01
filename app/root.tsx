import { type MetaFunction } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import styles from "~/style.css";
import { ArwesThemeProvider, StylesBaseline } from "@arwes/core";
import { AnimatorGeneralProvider } from "@arwes/animation";

const FONT_FAMILY_ROOT = '"Titillium Web", sans-serif';
const FONT_FAMILY_CODE = '"Source Code Pro", monospace';

const animatorGeneral = {
  duration: { enter: 200, exit: 200, stagger: 30 },
};

export const meta: MetaFunction = () => {
  return {
    title: "Portail intergalactique",
    description: "Interface de recherche intergalactique TiPi",
    "og:image": "https://tipi-festival.com/images/animals.png",
  };
};

export function links() {
  return [
    {
      rel: "stylesheet",
      href: styles,
    },
    {
      rel: "icon",
      href: "/favicon.png",
    },
  ];
}
export default function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <ArwesThemeProvider>
          <StylesBaseline
            styles={{
              "html, body": {
                fontFamily: FONT_FAMILY_ROOT,
                padding: "20px",
              },
              "code, pre": { fontFamily: FONT_FAMILY_CODE },
            }}
          />
          <AnimatorGeneralProvider animator={animatorGeneral}>
            <div className="killer-banner">
              <a href="https://mega.nz/file/oZ1HgBxI#JOP58mG6WGuIV92UoREtaySENNqBDmuRBRq3pWXiOI8">
                🎧 Écouter les DJ Sets du tipi 5🎧
              </a>
            </div>
            <Outlet />
            <footer className="site-footer">
              <a href="https://www.h2t.club" target="_blank" rel="noopener">
                Initiative h2t.club
              </a>
              <a
                href="https://github.com/AlexisAnzieu/tipi-remix"
                target="_blank"
                rel="noopener"
                aria-label="Code source sur GitHub"
              >
                <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
              </a>
            </footer>
          </AnimatorGeneralProvider>
        </ArwesThemeProvider>
        <ScrollRestoration />
        <Scripts />
        {process.env.NODE_ENV === "development" && <LiveReload />}
      </body>
    </html>
  );
}
