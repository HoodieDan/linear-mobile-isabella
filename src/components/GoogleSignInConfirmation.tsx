import { useState } from "react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Share, Home, Inbox } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface GoogleSignInConfirmationProps {
  onCancel?: () => void;
  onContinue?: () => void;
}

export default function GoogleSignInConfirmation({
  onCancel,
  onContinue,
}: GoogleSignInConfirmationProps = {}) {
  const navigate = useNavigate();

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      console.log("Cancel clicked");
    }
  };

  const handleContinue = () => {
    if (onContinue) {
      onContinue();
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="w-[390px] h-[844px] bg-background flex flex-col mx-auto">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-6 pt-3 pb-2">
        <span className="text-foreground font-semibold text-lg">9:41</span>
        <div className="flex items-center space-x-1">
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-foreground rounded-full"></div>
            <div className="w-1 h-1 bg-foreground rounded-full"></div>
            <div className="w-1 h-1 bg-foreground rounded-full"></div>
            <div className="w-1 h-1 bg-foreground rounded-full"></div>
          </div>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 7H21L19 21H5L3 7Z"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M8 7V5C8 3 9 2 11 2H13C15 2 16 3 16 5V7"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          <div className="w-6 h-3 bg-foreground rounded-sm relative">
            <div className="w-1 h-1 bg-background rounded-full absolute right-0.5 top-1"></div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className="bg-background px-4 py-3 flex items-center justify-between border-b border-border/50">
        <div className="flex items-center space-x-6">
          <Button
            variant="ghost"
            className="text-foreground font-medium p-0 h-auto flex items-center space-x-2"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Button>
          <Button
            variant="ghost"
            className="text-muted-foreground font-medium p-0 h-auto flex items-center space-x-2 hover:text-foreground"
          >
            <Inbox className="w-4 h-4" />
            <span>Inbox</span>
          </Button>
        </div>
        <Button
          variant="ghost"
          className="text-blue-500 font-normal p-0 h-auto"
          onClick={handleCancel}
        >
          Cancel
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-8 bg-background">
        {/* Google Logo */}
        <div className="mb-6 flex justify-center">
          <svg className="w-8 h-8" viewBox="0 0 24 24">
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
        </div>

        <p className="text-center text-foreground text-sm mb-8">
          Sign in with Google
        </p>

        {/* Tempo Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
            <img
              src="/Vector.png"
              alt="Tempo"
              className="w-8 h-8 filter invert"
              onError={(e) => {
                // Fallback to text if image fails to load
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "block";
              }}
            />
            <span className="text-primary-foreground text-2xl font-bold hidden">
              T
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-normal text-foreground text-center mb-8">
          Sign in to Tempo
        </h1>

        {/* User Account */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
            <span className="text-white text-sm font-medium">J</span>
          </div>
          <span className="text-foreground text-base">
            alexsmith.mobbin@gmail.com
          </span>
        </div>

        {/* Privacy Notice */}
        <div className="mb-12">
          <p className="text-foreground text-sm text-center leading-relaxed mb-4">
            By continuing, Google will share your name, email address, language
            preference, and profile picture with Tempo. See Tempo's{" "}
            <span className="text-blue-500">Privacy Policy</span> and{" "}
            <span className="text-blue-500">Terms of Service</span>.
          </p>
          <p className="text-foreground text-sm text-center">
            You can manage Sign in with Google in your{" "}
            <span className="text-blue-500">Google Account</span>.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="flex-1 h-12 text-foreground border-border hover:bg-muted"
          >
            Cancel
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 h-12 bg-blue-500 hover:bg-blue-600 text-white"
          >
            Continue
          </Button>
        </div>
      </div>

      {/* Language Selector */}
      <div className="px-6 py-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-foreground text-sm">
            English (United States)
          </span>
          <svg
            className="w-4 h-4 text-foreground"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M6 9L12 15L18 9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Footer Links */}
      <div className="px-6 py-4 flex justify-center space-x-8">
        <span className="text-foreground text-sm">Help</span>
        <span className="text-foreground text-sm">Privacy</span>
        <span className="text-foreground text-sm">Terms</span>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-muted px-4 py-3 flex justify-between items-center">
        <Button variant="ghost" className="p-2">
          <ChevronLeft className="w-6 h-6 text-primary" />
        </Button>
        <Button variant="ghost" className="p-2">
          <ChevronRight className="w-6 h-6 text-muted-foreground" />
        </Button>
        <Button variant="ghost" className="p-2">
          <Share className="w-6 h-6 text-primary" />
        </Button>
      </div>

      {/* Home Indicator */}
      <div className="flex justify-center py-2">
        <div className="w-32 h-1 bg-foreground rounded-full"></div>
      </div>
    </div>
  );
}
