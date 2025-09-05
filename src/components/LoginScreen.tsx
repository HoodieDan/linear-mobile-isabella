import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { motion } from "framer-motion";
import { Mail, Key, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface LoginScreenProps {
  onBack?: () => void;
}

export default function LoginScreen({ onBack }: LoginScreenProps) {
  const navigate = useNavigate();
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate("/welcome");
    }
  };

  const handleGoogleLogin = () => {
    navigate("/google-login");
  };

  const handleEmailContinue = () => {
    if (!showEmailForm) {
      setShowEmailForm(true);
    } else {
      console.log("Email login:", { email, password });
    }
  };

  const handleSSOLogin = () => {
    console.log("SSO login clicked");
  };

  const handlePasskeyLogin = () => {
    console.log("Passkey login clicked");
  };

  return (
    <div className="w-[390px] h-[844px] bg-gray-950 flex flex-col items-center justify-center p-6 overflow-hidden mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-8"
        >
          <img
            src="/tempo-logo.png"
            alt="Tempo Logo"
            className="h-12 w-auto mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-white mb-2">
            Sign in to Tempo
          </h1>
          <p className="text-gray-400 text-sm">
            Choose your preferred sign-in method
          </p>
        </motion.div>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-4">
              <CardTitle className="text-white text-lg font-medium">
                Welcome back
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Google Login */}
              <Button
                onClick={handleGoogleLogin}
                variant="outline"
                className="w-full bg-white hover:bg-gray-100 text-gray-900 border-gray-300 font-medium"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </Button>

              {/* Email Login */}
              <div className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
                />
                {showEmailForm && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                  >
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
                    />
                  </motion.div>
                )}
                <Button
                  onClick={handleEmailContinue}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  {showEmailForm ? "Sign In" : "Continue with Email"}
                </Button>
              </div>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-700" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-gray-900 px-2 text-gray-400">Or</span>
                </div>
              </div>

              {/* SSO Login */}
              <Button
                onClick={handleSSOLogin}
                variant="outline"
                className="w-full bg-gray-800 hover:bg-gray-700 text-white border-gray-700"
              >
                <Building2 className="w-4 h-4 mr-2" />
                Continue with SSO
              </Button>

              {/* Passkey Login */}
              <Button
                onClick={handlePasskeyLogin}
                variant="outline"
                className="w-full bg-gray-800 hover:bg-gray-700 text-white border-gray-700"
              >
                <Key className="w-4 h-4 mr-2" />
                Sign in with a Passkey
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-6"
        >
          <Button
            onClick={handleBack}
            variant="ghost"
            className="text-gray-400 hover:text-white"
          >
            ← Back to Welcome
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
