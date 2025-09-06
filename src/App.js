import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import AuthForm from './AuthForm';
import Form from './Form';

function App() {
  return (
    <Router> {/* Wrap everything inside Router */}
      <Routes>
        <Route path="/" element={<AuthForm />} />
      <Route path='/register' element={<Form />} />
      </Routes>
    </Router>
  );
}

export default App;
