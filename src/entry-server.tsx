import { renderToString } from 'react-dom/server';
import App from './App';
export { legalPages } from './legal';
export function render(pathname = '/') {
  return renderToString(<App pathname={pathname} />);
}
