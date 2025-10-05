import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from "./Layout/MainLayout"
import Landingpage from './View/Home/Landingpage';
import Login from "../src/Authentication/Login";
import Registration from "../src/Authentication/Registration"
import Chooseplan from './Authentication/Chooseplan';
import PageLoader from "../src/Component/Pageloader"
function App() {
  return (
    <>


      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/chooseplan" element={<Chooseplan />} />
        </Routes>

        <Routes>
          <Route path="" element={<MainLayout />}>
            <Route path="/" element={<Landingpage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
