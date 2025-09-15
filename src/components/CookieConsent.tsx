"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Cookie, X, Settings } from "lucide-react";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookieConsent', JSON.stringify({
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
      timestamp: new Date().toISOString()
    }));
    setShowBanner(false);
    setShowSettings(false);
  };

  const acceptNecessary = () => {
    localStorage.setItem('cookieConsent', JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
      timestamp: new Date().toISOString()
    }));
    setShowBanner(false);
    setShowSettings(false);
  };



  if (!showBanner) return null;

  return (
    <>
      {/* Cookie Consent Banner */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-blue-500 shadow-lg z-50 p-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Cookie className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">We use cookies to enhance your experience</h3>
                <p className="text-sm text-gray-600">
                  We use cookies to improve website functionality, remember your preferences, and analyze site traffic.
                  Some cookies are essential for the site to work properly.{" "}
                  <Link href="/terms-of-service" className="text-blue-600 hover:text-blue-800 underline">
                    Learn more in our Cookie Policy
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSettings(true)}
                className="text-gray-700 border-gray-300 hover:bg-gray-50"
              >
                <Settings className="w-4 h-4 mr-2" />
                Customize
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={acceptNecessary}
                className="text-gray-700 border-gray-300 hover:bg-gray-50"
              >
                Essential Only
              </Button>
              <Button
                size="sm"
                onClick={acceptAll}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Accept All
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Cookie Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Cookie Preferences</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                <p className="text-gray-600">
                  Choose which cookies you want to accept. You can change these settings at any time.
                </p>

                <CookieCategory
                  title="Strictly Necessary Cookies"
                  description="These cookies are essential for the website to function properly and cannot be disabled."
                  enabled={true}
                  disabled={true}
                />

                <CookieCategory
                  title="Performance Cookies"
                  description="These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously."
                  enabled={true}
                  disabled={false}
                />

                <CookieCategory
                  title="Functional Cookies"
                  description="These cookies enable enhanced functionality and personalization, such as remembering your preferences."
                  enabled={false}
                  disabled={false}
                />

                <CookieCategory
                  title="Marketing Cookies"
                  description="These cookies are used to deliver relevant advertisements and track the effectiveness of our marketing campaigns."
                  enabled={false}
                  disabled={false}
                />
              </div>

              <div className="flex gap-3 mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={acceptNecessary}
                  className="flex-1"
                >
                  Essential Only
                </Button>
                <Button
                  onClick={acceptAll}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Accept All
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CookieCategory({ title, description, enabled, disabled }: {
  title: string;
  description: string;
  enabled: boolean;
  disabled: boolean;
}) {
  const [isEnabled, setIsEnabled] = useState(enabled);

  return (
    <div className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg">
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      <div className="flex-shrink-0">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={isEnabled}
            disabled={disabled}
            onChange={(e) => setIsEnabled(e.target.checked)}
            className="sr-only"
          />
          <div className={`relative w-11 h-6 rounded-full transition-colors ${
            isEnabled ? 'bg-blue-600' : 'bg-gray-300'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
            <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
              isEnabled ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </div>
        </label>
      </div>
    </div>
  );
}
