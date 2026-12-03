import './web.config'
// import 'react-app-polyfill/ie9'
// import '@babel/polyfill'
import 'react-app-polyfill/stable'

import 'semantic-ui-css/components/button.min.css'
import 'semantic-ui-css/components/card.min.css'
import 'semantic-ui-css/components/dimmer.min.css'
import 'semantic-ui-css/components/icon.min.css'
import 'semantic-ui-css/components/label.min.css'
import 'semantic-ui-css/components/modal.min.css'

import './assets/scss/main.scss'

import * as serviceWorker from './serviceWorker'
import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import App from './app/App'
import { render } from 'react-snapshot'

render(
  <Router>
    <App />
  </Router>,
  document.getElementById('root')
)

// The site no longer uses a service worker. unregister() removes any that a
// browser still has; public/service-worker.js clears the old saved copies.
serviceWorker.unregister()
