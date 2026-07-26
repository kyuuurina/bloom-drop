import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// StrictMode intentionally omitted: this prototype leans on setTimeout-driven
// animation timelines (gazebo reveal, envelope fold) that double-fire under
// StrictMode's dev double-invoke, which throws off the choreography.
createRoot(document.getElementById('root')).render(<App />)
