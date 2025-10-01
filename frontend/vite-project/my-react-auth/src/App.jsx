import React, { Suspense } from 'react'
import AppRoutes from './routes/AppRoutes'
import './styles/theme.css'
import './styles/App.css'

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="app">
        <AppRoutes />
      </div>
    </Suspense>
  )
}

export default App