import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Signup from "./pages/Signup/Signup";
import SignIn from "./pages/SignIn/SignIn";
import Account from "./pages/Account/Account";
function App() {
  return (
    <Router>
      
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/signin" element={<SignIn/>}/>
  <Route path="/account" element={<Account />} />
</Routes>

     
    </Router>
  );
}

export default App;
