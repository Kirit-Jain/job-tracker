// client/src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; 
import Dashboard from './pages/Dashboard';
import AddJobPage from './pages/AddJobPage';

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
        {/* Navbar is OUTSIDE Routes so it appears on every page */}
        <Navbar />

        {/* 2. Routes: The container that switches pages */}
        <Routes>
          {/* If URL is "/", show Dashboard */}
          <Route path="/" element={<Dashboard />} />
          
          {/* If URL is "/add-job", show AddJobPage */}
          <Route path="/add-job" element={<AddJobPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;