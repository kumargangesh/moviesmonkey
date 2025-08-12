import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Test from './Frontend/Test'
import MovieReccomand from './Frontend/MovieReccomand'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Test /> */}
    <MovieReccomand />
  </StrictMode>,
)
