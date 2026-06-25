import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './core/pages/Home.jsx';
import Login from './core/pages/Login.jsx';
import Signup from './core/pages/Signup.jsx';
import NotFound from './core/pages/NotFound.jsx';
import ProtectedRoute from './core/features/routing/auth/ProtectedRoute.jsx';
import PublicRoute from './core/features/routing/auth/PublicRoute.jsx';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        {/* <Route element={<PublicRoute />}></Route> */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes*/}
        <Route element={<ProtectedRoute />}>
        {/* <Route path="/login" element={<Login />} /> */}
        </Route>

        {/* 404 fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
