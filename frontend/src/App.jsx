// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import FilingDashboard from './pages/FilingDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filing" element={<FilingDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;