import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store'
import Routes from './routes'

function App() {
  return (
    <Provider store={store}>
      {/* TODO: redesign - theme provider will be added in the UI task */}
      <BrowserRouter>
        <Routes />
      </BrowserRouter>
    </Provider>
  )
}

export default App
