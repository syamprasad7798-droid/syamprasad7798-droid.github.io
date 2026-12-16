import {renderToString} from 'react-dom/server';
import {App} from './App.jsx';

const pages = import.meta.glob('./pages/*.jsx', {eager: true});
export function render(name, path) {
  const Page = pages[`./pages/${name}.jsx`][name];
  return renderToString(<App Page={Page} path={path}/>);
}
