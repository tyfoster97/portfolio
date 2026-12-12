import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ChakraProvider, createSystem, defaultConfig } from '@chakra-ui/react'
import store from './store'
import Routes from './routes'

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#eef2ff' },
          100: { value: '#e0e7ff' },
          200: { value: '#c7d2fe' },
          300: { value: '#a5b4fc' },
          400: { value: '#818cf8' },
          500: { value: '#6366f1' },
          600: { value: '#4f46e5' },
          700: { value: '#4338ca' },
          800: { value: '#3730a3' },
          900: { value: '#312e81' },
        },
      },
    },
    semanticTokens: {
      colors: {
        'chakra-body-bg': { value: { base: '#ffffff', _dark: '#0f0f0f' } },
        'chakra-body-text': { value: { base: '#1a1a1a', _dark: '#f5f5f5' } },
      },
    },
  },
})

function App() {
  return (
    <Provider store={store}>
      <ChakraProvider value={system}>
        <BrowserRouter>
          <Routes />
        </BrowserRouter>
      </ChakraProvider>
    </Provider>
  )
}

export default App
