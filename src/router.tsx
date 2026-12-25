import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { ErrorView } from '#/components/error-view'
import { NotFoundView } from '#/components/not-found-view'
import { PendingView } from '#/components/pending-view'

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: ErrorView,
    defaultNotFoundComponent: NotFoundView,
    defaultPendingComponent: PendingView,
  })

  // Pages scroll inside SidebarInset, which stays mounted across routes, so the
  // router carries its offset over to the next page. Start each page at the top.
  // Search-only changes (budget month, report filters) keep their position.
  // Subscribed after createRouter so it runs after the router's own restoration.
  router.subscribe('onRendered', ({ pathChanged }) => {
    if (!pathChanged) return
    document
      .querySelector('[data-slot="sidebar-inset"]')
      ?.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
