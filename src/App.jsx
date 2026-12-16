import Layout from "./components/layout";
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Consulta from "./pages/consulta";
import Dashboard from "./pages/dashboard";
import Operar from "./pages/operar";

const App = () => {
  return ( 
  <>
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
              <Route index element={<Operar/>}/>
              <Route path="/dashboard" element={<Dashboard/>}/>
              <Route path="/consulta" element={<Consulta/>}/>
          </Route>
        </Routes>
    </BrowserRouter>
  </> 
  );
}
 
export default App;