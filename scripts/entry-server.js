import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from '../src/App';
import ErrorBoundary from '../src/components/ErrorBoundary';

export { getSeo, paths, person } from '../src/data/seo';

export const render = (path) =>
  renderToString(
    <StrictMode>
      <ErrorBoundary>
        <StaticRouter location={path} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </StaticRouter>
      </ErrorBoundary>
    </StrictMode>
  );
