import { Routes, Route } from 'react-router-dom';
import { Portfolio } from './components/Portfolio';
import { EssayDetail } from './components/EssayDetail';
import './index.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/essays/:slug" element={<EssayDetail />} />
    </Routes>
  );
}

export default App; 