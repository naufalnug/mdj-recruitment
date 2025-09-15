import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Target, Users, Globe, Award, Lightbulb, Heart, Star, Trophy } from "lucide-react";

export default function About() {
  return (
    <>
      <Header />

      <main className="bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About MDJ
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cross-sector recruitment specialists with deep expertise across regulated industries.
              Our unrelenting pursuit to find exceptional talent drives everything we do, connecting
              world-class professionals with innovative companies that shape the future.
            </p>
          </div>

          {/* Company Overview */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Our Mission</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-blue-100 mb-4">
                  At MDJ, we are cross-sector experts specializing in regulated industries where compliance,
                  innovation, and safety are paramount. From life sciences and medical devices to automotive,
                  aerospace, oil & gas, electronics, and rail transport - we understand the unique challenges
                  and requirements across these critical sectors.
                </p>
                <p className="text-blue-100">
                  Our unrelenting pursuit to find exceptional talent sets us apart. We don't just fill
                  positions; we identify transformational professionals who drive innovation, ensure
                  compliance, and accelerate commercial success across regulated industries.
                </p>
              </div>
              <div>
                <p className="text-blue-100 mb-4">
                  We work with innovative start-ups, scale-up companies, notified bodies, testing organizations,
                  and global industry leaders to identify candidates who can navigate complex regulatory
                  landscapes while delivering breakthrough results.
                </p>
                <p className="text-blue-100">
                  With offices serving both UK and US markets, we have the global reach and deep sector
                  knowledge to support organizations across multiple regulated industries worldwide.
                  Our relentless commitment to excellence ensures every placement exceeds expectations.
                </p>
              </div>
            </div>
          </div>

          {/* Cross-Sector Expertise Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16 border-t-4 border-green-500">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Cross-Sector Expertise</h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                Our unrelenting pursuit to find exceptional talent spans multiple regulated industries,
                where precision, compliance, and innovation are not just expectations - they're necessities.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">BIO</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Life Sciences</h4>
                <p className="text-gray-600 text-xs">Biotech, Pharma, Medical Devices</p>
              </div>

              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">AUTO</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Automotive</h4>
                <p className="text-gray-600 text-xs">Type Approval, Functional Safety</p>
              </div>

              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">AERO</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Aerospace</h4>
                <p className="text-gray-600 text-xs">Aviation, Defence, Space</p>
              </div>

              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">O&G</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Oil & Gas</h4>
                <p className="text-gray-600 text-xs">ATEX, PED, Offshore</p>
              </div>

              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">ICT</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Electronics</h4>
                <p className="text-gray-600 text-xs">EMC, RED, Cybersecurity</p>
              </div>

              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">RAIL</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Rail Transport</h4>
                <p className="text-gray-600 text-xs">TSI, RAMS, CENELEC</p>
              </div>

              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">CONS</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Consumer Goods</h4>
                <p className="text-gray-600 text-xs">Product Safety, CE Marking</p>
              </div>

              <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">REN</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Renewable Energy</h4>
                <p className="text-gray-600 text-xs">Solar, Wind, Energy Storage</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg p-6 text-white text-center">
              <div className="flex items-center justify-center mb-4">
                <Award className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">Our Unrelenting Pursuit</h3>
              </div>
              <p className="text-amber-100 text-lg">
                We don't stop at good enough. Our relentless drive to find exceptional talent means we dig deeper,
                look wider, and work harder to identify professionals who don't just meet requirements - they exceed them.
                Every placement is a testament to our unwavering commitment to excellence.
              </p>
            </div>
          </div>

          {/* Core Values Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-green-100 text-sm">Embracing cutting-edge technologies and forward-thinking approaches</p>
            </div>

            <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Integrity</h3>
              <p className="text-orange-100 text-sm">Building trust through honest, transparent, and ethical practices</p>
            </div>

            <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-purple-100 text-sm">Delivering exceptional results that exceed expectations</p>
            </div>

            <div className="bg-gradient-to-br from-teal-400 to-cyan-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Success</h3>
              <p className="text-teal-100 text-sm">Achieving outstanding outcomes for clients and candidates</p>
            </div>
          </div>


        </div>
      </main>
      <Footer />
    </>
  );
}
