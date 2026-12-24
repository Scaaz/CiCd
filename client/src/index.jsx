import React from 'react';
import ReactDOM from 'react-dom';
import { App } from './containers';


import '@materializecss/materialize/dist/css/materialize.min.css';


ReactDOM.render(
  <React.StrictMode>
      <App />
  </React.StrictMode>,
  document.getElementById('root')
);
