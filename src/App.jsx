import {useEffect} from 'react';
import {Header, Footer} from './Shared.jsx';

// The whole page: shared header and footer around one page component.
// Rendered to HTML at build time, then brought to life in the browser.
export function App({Page, path}) {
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
