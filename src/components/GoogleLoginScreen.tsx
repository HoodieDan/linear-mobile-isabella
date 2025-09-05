import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  RefreshCw,
  Share,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface GoogleLoginScreenProps {
  onCancel?: () => void;
  onNext?: () => void;
  onTryAnotherWay?: () => void;
}

export default function GoogleLoginScreen({
  onCancel,
  onNext,
  onTryAnotherWay,
}: GoogleLoginScreenProps = {}) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      console.log("Cancel clicked");
    }
  };

  const handleNext = () => {
    if (onNext) {
      onNext();
    } else {
      window.location.href = "/google-signin-confirmation";
    }
  };

  const handleTryAnotherWay = () => {
    if (onTryAnotherWay) {
      onTryAnotherWay();
    } else {
      console.log("Try another way clicked");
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

      {/* Browser Header */}
      <div className="bg-muted px-4 py-3 flex items-center justify-between">
        <Button
          variant="ghost"
          className="text-blue-500 font-normal p-0 h-auto"
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <div className="flex items-center space-x-2 bg-card rounded-full px-3 py-1 flex-1 mx-4">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 12L11 14L15 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="9" stroke="black" strokeWidth="2" />
          </svg>
          <span className="text-sm text-muted-foreground flex-1 text-center">
            accounts.google.com
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" className="p-1 h-auto">
            <svg
              className="w-5 h-5 text-blue-500"
              viewBox="0 0 24 24"
              fill="none"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <rect
                x="7"
                y="7"
                width="10"
                height="6"
                rx="1"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </Button>
          <Button variant="ghost" className="p-1 h-auto">
            <RefreshCw className="w-5 h-5 text-blue-500" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Google Logo */}
        <div className="mb-8">
          <svg className="w-16 h-16" viewBox="0 0 24 24">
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

        {/* Welcome Title */}
        <h1 className="text-3xl font-normal text-foreground mb-8">Welcome</h1>

        {/* User Account */}
        <div className="flex items-center mb-8">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center mr-3">
            <svg
              className="w-5 h-5 text-muted-foreground"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <span className="text-foreground text-base">
            alexsmith.mobbin@gmail.com
          </span>
        </div>

        {/* Passkey Info */}
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-8">
          <div className="flex items-start">
            <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
              <span className="text-primary-foreground text-xs font-bold">
                i
              </span>
            </div>
            <p className="text-foreground text-sm leading-relaxed">
              Select &quot;Try another way&quot; to use your passkey for an
              easier, more secure sign-in
            </p>
          </div>
        </div>

        {/* Password Input */}
        <div className="mb-6">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-12 text-base bg-background text-foreground border-border rounded-md focus:border-primary focus:ring-primary"
          />
        </div>

        {/* Show Password Checkbox */}
        <div className="flex items-center mb-12">
          <Checkbox
            id="show-password"
            checked={showPassword}
            onCheckedChange={setShowPassword}
            className="mr-3"
          />
          <label htmlFor="show-password" className="text-foreground text-sm">
            Show password
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={handleTryAnotherWay}
            className="text-primary font-medium p-0 h-auto hover:text-primary/80"
          >
            Try another way
          </Button>
          <Button
            onClick={handleNext}
            className="h-12 bg-blue-500 hover:bg-blue-600 text-white px-8 font-medium"
          >
            Next
          </Button>
        </div>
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

      {/* Bottom App Bar */}
      <div className="bg-card border-t border-border px-4 py-2 flex items-center">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-red-500 rounded-sm flex items-center justify-center mr-2">
            <span className="text-white text-xs font-bold">M</span>
          </div>
          <span className="text-foreground font-medium">Gmail</span>
        </div>
        <div className="flex-1"></div>
      </div>

      {/* Home Indicator */}
      <div className="flex justify-center py-2">
        <div className="w-32 h-1 bg-foreground rounded-full"></div>
      </div>
    </div>
  );
}
