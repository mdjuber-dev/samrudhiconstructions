import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the services index and detail pages to their own routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/services").at(-1)?.routeId).toBe("/services/");
    expect(router.matchRoutes("/services/commercial-building-construction").at(-1)?.routeId).toBe(
      "/services/$slug",
    );
    expect(router.matchRoutes("/services/layout-development").at(-1)?.routeId).toBe(
      "/services/layout-development",
    );
  });

  it("matches genuine location landing pages to canonical routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/construction-company-hubli").at(-1)?.routeId).toBe(
      "/construction-company-hubli",
    );
    expect(router.matchRoutes("/house-construction-dharwad").at(-1)?.routeId).toBe(
      "/house-construction-dharwad",
    );
  });
});
