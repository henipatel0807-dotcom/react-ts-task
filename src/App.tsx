import { useState } from "react";
import AuthPopup from "./Authpopup";


import Dashboard from "./Dashboard";

function App() {
  const [isLogin, setIsLogin] = useState(
    !!localStorage.getItem("token")
  );

  return isLogin ? (
    <Dashboard setIsLogin={setIsLogin} />
  ) : (
    <AuthPopup setIsLogin={setIsLogin} />
  );
}

export default App;