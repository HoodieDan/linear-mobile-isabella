import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface WelcomeScreenProps {
  onGetStarted?: () => void;
}

export default function WelcomeScreen({
  onGetStarted = () => {},
}: WelcomeScreenProps) {
  const navigate = useNavigate();

  return (
    <div className="w-[390px] h-[844px] bg-gray-950 flex flex-col items-center justify-center p-6 overflow-hidden mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-8"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <img src="/tempo-logo.png" alt="Tempo Logo" className="h-16 w-auto" />
        </motion.div>

        {/* Welcome Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome to Tempo
          </h1>
          <p className="text-gray-400 text-lg max-w-md mx-auto leading-relaxed">
            Build faster with AI
          </p>
        </motion.div>

        {/* Get Started Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Button
            onClick={() => {
              onGetStarted();
              // Navigate to login screen
              navigate("/login");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-medium rounded-lg transition-colors duration-200"
            size="lg"
          >
            Get Started
          </Button>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl" />
        </motion.div>
      </motion.div>
    </div>
  );
}
