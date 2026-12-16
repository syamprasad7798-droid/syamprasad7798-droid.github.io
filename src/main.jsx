import {createRoot, hydrateRoot} from 'react-dom/client';
import {App} from './App.jsx';
import routes from './routes.json';

const path = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
const loadPage = import.meta.glob('./pages/*.jsx');
async function openPage() {
  const name = routes[path] || 'NotFound';
  const Page = (await loadPage[`./pages/${name}.jsx`]())[name];
  const root = document.querySelector('#root');
  const app = <App Page={Page} path={path}/>;
  // Pages are pre-rendered at build time; reuse that HTML when it matches this page.
  if (root.firstElementChild && root.dataset.page === name) hydrateRoot(root, app);
  else { root.textContent = ''; createRoot(root).render(app); }
}
openPage();
