import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, Cookie, FileText } from "lucide-react";

export default function TermsOfService() {
  return (
    <>
      <Header />

      <main className="bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Terms of Service & Cookie Policy
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Please read these terms carefully before using our website and services.
            </p>
          </div>

          {/* Cookie Policy Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-l-4 border-blue-500">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                <Cookie className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Cookie Policy</h2>
                <p className="text-gray-600">MDJ Partnered Solutions Ltd</p>
                <p className="text-sm text-gray-500">Effective Date: 1/1/2020</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">1. What Are Cookies?</h3>
                <p className="text-gray-700">
                  Cookies are small text files stored on your device by websites you visit. They help websites function, enhance user experience, and provide analytical data.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2. How We Use Cookies</h3>
                <p className="text-gray-700 mb-3">We use cookies to:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Improve website functionality</li>
                  <li>Remember your preferences</li>
                  <li>Collect analytics data via tools like Google Analytics</li>
                  <li>Enhance website security</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Types of Cookies We Use</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li><strong>Strictly Necessary Cookies:</strong> Essential for website operation (e.g., navigation, login sessions)</li>
                  <li><strong>Performance Cookies:</strong> Collect anonymous data on how users interact with the website</li>
                  <li><strong>Functionality Cookies:</strong> Remember your preferences (e.g., language, region)</li>
                  <li><strong>Targeting/Advertising Cookies:</strong> Used for marketing and tracking (only used with user consent)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Third-Party Cookies</h3>
                <p className="text-gray-700 mb-3">Some cookies may be set by third-party services we use, such as:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Google Analytics</li>
                  <li>Embedded videos or social media content</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  These third parties have their own privacy policies and may use the data independently.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Managing Cookies</h3>
                <p className="text-gray-700">
                  You can manage or delete cookies via your browser settings. You can also opt out of certain cookies by adjusting your preferences using a cookie consent banner on our site.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Changes to This Policy</h3>
                <p className="text-gray-700">
                  We may update this Cookie Policy periodically. The updated version will be posted on our website with the effective date.
                </p>
              </div>
            </div>
          </div>

          {/* Website Terms of Use Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-purple-500">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Website Terms of Use</h2>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Acceptance of Terms</h3>
                <p className="text-gray-700">
                  By using this website, you agree to comply with and be bound by these Terms of Use. If you do not agree, please do not use the site.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Website Access</h3>
                <p className="text-gray-700">
                  Access to our website is provided "as is" and "as available." We may suspend, withdraw, or restrict access at any time without notice.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Intellectual Property</h3>
                <p className="text-gray-700">
                  All content on this website, including text, graphics, logos, and software, is the property of MDJ Partnered Solutions Ltd or its licensors. You may not reproduce or distribute content without our written permission.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Use of the Website</h3>
                <p className="text-gray-700 mb-3">You agree not to:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Use the site for unlawful purposes</li>
                  <li>Attempt to gain unauthorised access to the website or server</li>
                  <li>Transmit harmful code (e.g. viruses, malware)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Links to Other Websites</h3>
                <p className="text-gray-700">
                  Our website may contain links to third-party websites. We are not responsible for the content or privacy practices of these sites.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Disclaimer</h3>
                <p className="text-gray-700">
                  We make reasonable efforts to ensure the accuracy of the information on our website, but we make no warranties or representations of any kind.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Limitation of Liability</h3>
                <p className="text-gray-700">
                  We are not liable for any loss or damage arising from your use of the website or reliance on any content.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Changes to Terms</h3>
                <p className="text-gray-700">
                  We may revise these Terms at any time. Continued use of the website after changes constitutes your acceptance.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Governing Law</h3>
                <p className="text-gray-700">
                  These Terms are governed by the laws of England and Wales. Any disputes will be subject to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Contact Us</h3>
                <p className="text-gray-700 mb-3">For questions about these Terms, contact:</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700"><strong>Email:</strong> Martin@mdj-ltd.com</p>
                  <p className="text-gray-700"><strong>Address:</strong> 92 Friern Gardens, Wickford, SS120HD</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
