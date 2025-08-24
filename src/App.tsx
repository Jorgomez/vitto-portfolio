
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { ROUTES } from './utils/constants';
import './styles/globals.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
