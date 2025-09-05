import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import WelcomeScreen from "./components/WelcomeScreen";
import LoginScreen from "./components/LoginScreen";
import GoogleLoginScreen from "./components/GoogleLoginScreen";
import GoogleSignInConfirmation from "./components/GoogleSignInConfirmation";
import InboxScreen from "./components/InboxScreen";
import routes from "tempo-routes";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route path="/home" element={<Home />} />
          <Route path="/inbox" element={<InboxScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/google-login" element={<GoogleLoginScreen />} />
          <Route
            path="/google-signin-confirmation"
            element={<GoogleSignInConfirmation />}
          />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
      </>
    </Suspense>
  );
}

export default App;
