import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="max-w-xl w-full">
        <div className="manila-paper rounded-md p-10 relative overflow-hidden">
          <div className="mono text-[11px] tracking-[0.2em] text-manila-ink/60 uppercase">
            CASE #404 · MISSING
          </div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl text-manila-ink leading-none">
            Case not found.
          </h1>
          <p className="mt-4 text-manila-ink/80">
            The file you're after isn't in the archive. Might've been sealed,
            might never have existed.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded bg-manila-ink text-manila mono text-[11px] uppercase tracking-[0.16em] px-5 py-3 hover:bg-[color:var(--teal)] hover:text-[color:var(--manila-ink)] transition-colors"
            >
              ← Back to the archive
            </Link>
          </div>
          <div className="pointer-events-none absolute -bottom-2 -right-2">
            <div className="stamp stamp-anim">Sealed · No Record</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Harshitha Seetharaman — Case Archive" },
      {
        name: "description",
        content:
          "Portfolio of Harshitha Seetharaman — data engineer & analyst. Every project filed as a case.",
      },
      { name: "author", content: "Harshitha Seetharaman" },
      { property: "og:title", content: "Harshitha Seetharaman — Case Archive" },
      {
        property: "og:description",
        content:
          "Portfolio of Harshitha Seetharaman — data engineer & analyst. Every project filed as a case.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Harshitha Seetharaman — Case Archive" },
      { name: "twitter:description", content: "Portfolio of Harshitha Seetharaman — data engineer & analyst. Every project filed as a case." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/36523e46-d01b-476a-856c-93ae82e64282/id-preview-335b2f5c--5d3438a4-0219-43d3-a7ad-aa64dbffe977.lovable.app-1783982191986.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/36523e46-d01b-476a-856c-93ae82e64282/id-preview-335b2f5c--5d3438a4-0219-43d3-a7ad-aa64dbffe977.lovable.app-1783982191986.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
