import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './route';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const appStyle = {
    background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
  };

  return (
    <BrowserRouter>
      <div style={appStyle} className="min-h-screen bg-slate-900 text-slate-100">
        <Navbar />
        <AppRoutes />
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App 