import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Fixed: Correctly targeting the root element
createRoot(document.getElementById("root")!).render(<App />);
