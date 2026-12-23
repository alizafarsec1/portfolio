import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Curtain } from "@/components/site/Curtain";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ali Zafar — Cloud Data Engineering Trainee" },
      {
        name: "description",
        content:
          "Portfolio of Ali Zafar, Cloud Data Engineering trainee in Karachi. Snowflake, Python ETL, SQL warehousing and data quality.",
      },
      { name: "author", content: "Ali Zafar" },

      {
        name: "google-site-verification",
        content: "wBDiKbPOwRE2xg9QCA_l9a_9MumTW6MVGBZCJQFuZ8Q",
      },

      { name: "theme-color", content: "#0d0d0d" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
          <Curtain />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
