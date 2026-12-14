import {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {Header, Footer} from './Shared.jsx';
import routes from './routes.json';

const path = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
const loadPage = import.meta.glob('./pages/*.jsx');
async function openPage() {
  const name = routes[path];
  const root = createRoot(document.querySelector('#root'));
  if (!name) {
    root.render(<main><h1>Page not found</h1><a href="/">Return home</a></main>);
    return;
  }
  const module = await loadPage[`./pages/${name}.jsx`]();
  const Page = module[name];
  function App() {
    useEffect(() => {
      import('./interactions.js').then(() => {
        const hash = location.hash.slice(1);
        if (hash) document.getElementById(hash)?.scrollIntoView();
      });
      document.querySelectorAll('header nav a').forEach(link => {
        if (link.pathname === path && !link.hash) link.setAttribute('aria-current','page');
      });
      // Highlight a dropdown's label when the current page is inside it.
      document.querySelectorAll('.head details').forEach(menu => {
        if (menu.querySelector('[aria-current]')) menu.querySelector('summary').setAttribute('aria-current','true');
      });
    }, []);
    return <><a className="skip" href="#main">Skip to content</a><Header/><Page path={path}/><Footer/></>;
  }
  root.render(<App/>);
}
openPage();
