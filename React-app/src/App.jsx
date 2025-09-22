import { useState } from 'react';
import './App.css';
import Header from './Pages/Header/Header.jsx';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './Pages/DashBoard/Dashboard.jsx';
import Nomatch from './Pages/Nomatch/Nomatch.jsx';
import PostUser from './Pages/PostUser/PostUser.jsx';
import UpdateUser from './Pages/UpdateUser/UpdateUser.jsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employee" element={<PostUser />} />
        <Route path="/employee/:id" element={<UpdateUser />} />
        <Route path="*" element={<Nomatch />} />

      </Routes>
    </>
  );
}

export default App;
