import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './route';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const appStyle = {
    background: 'linear-gradient(180deg, #07111f 0%, #0b1728 28%, #111827 100%)',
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