// Draws every page as plain HTML, so search engines, AI tools and link previews can read it without running scripts.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Site } from '../src/App';
import { ROUTE_REGISTRY, generateSemanticRouteHtml, injectPrerenderedRoute } from '../src/server/routeRenderer';

export const paths = Object.keys(ROUTE_REGISTRY);
export function page(template: string, path: string): string {
  const head = injectPrerenderedRoute(template, path);
  const body = renderToString(<StaticRouter location={path}><Site /></StaticRouter>);
  return head.replace(generateSemanticRouteHtml(ROUTE_REGISTRY[path]), () => body);
}
