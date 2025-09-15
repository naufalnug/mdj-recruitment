import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Plane, Shield, Star, Users, Award, CheckCircle,
  FileCheck, ClipboardCheck, TrendingUp, BarChart3, Zap,
  Building, Globe, Target, Cog, Rocket
} from "lucide-react";

export default function AerospaceDefenceIndustry() {
  return (
    <>
      <Header />
      <main className="bg-gradient-to-br from-purple-50 via-white to-blue-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Plane className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Aerospace & Defence Recruitment
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Specialized recruitment for aerospace manufacturers, defence contractors, and aviation authorities.
              From commercial aviation to space exploration and military systems, we connect expertise with
              organizations advancing flight safety, airworthiness, and national security.
            </p>
          </div>

          {/* Key Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Building className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">120+</div>
              <div className="text-purple-100 text-sm">Aerospace Companies</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Users className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">600+</div>
              <div className="text-blue-100 text-sm">Successful Placements</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Award className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">30+</div>
              <div className="text-green-100 text-sm">Aviation Authorities</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Star className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">99%</div>
              <div className="text-orange-100 text-sm">Security Clearance Success</div>
            </div>
          </div>

          {/* Industry Overview */}
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Aerospace & Defence Industry Overview</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-purple-100 mb-4 text-lg">
                  The aerospace and defence industry operates under the most stringent safety and security requirements.
                  From commercial aircraft certification to military system validation, every component must meet
                  exacting standards for airworthiness and mission-critical performance.
                </p>
                <p className="text-purple-100 text-lg">
                  With growing investments in space exploration, unmanned systems, and next-generation defence
                  technologies, the industry requires specialized talent across engineering, certification, and compliance.
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-4">Key Standards & Regulations</h3>
                <ul className="text-purple-100 space-y-2">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> EASA Part 21/145/147</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> FAA Part 25/121/135</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> AS9100 Quality</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> DO-178C Software</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> MIL-STD Standards</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Core Roles We Recruit */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Core Roles We Recruit</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-purple-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-purple-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Airworthiness & Certification</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Certification Engineers</li>
                  <li>• Airworthiness Engineers</li>
                  <li>• Type Certification Specialists</li>
                  <li>• Flight Test Engineers</li>
                  <li>• Compliance Managers</li>
                  <li>• Aviation Authority Liaisons</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-blue-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <FileCheck className="w-6 h-6 text-blue-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Quality & Safety Systems</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• AS9100 Quality Managers</li>
                  <li>• Safety Assessment Engineers</li>
                  <li>• Quality Assurance Specialists</li>
                  <li>• Risk Assessment Managers</li>
                  <li>• Audit Specialists</li>
                  <li>• Configuration Management</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-green-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Cog className="w-6 h-6 text-green-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Systems Engineering</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Systems Engineers</li>
                  <li>• Avionics Engineers</li>
                  <li>• Software Engineers (DO-178C)</li>
                  <li>• Hardware Engineers</li>
                  <li>• Integration Engineers</li>
                  <li>• V&V Engineers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-orange-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Rocket className="w-6 h-6 text-orange-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Propulsion & Structures</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Propulsion Engineers</li>
                  <li>• Structural Engineers</li>
                  <li>• Materials Engineers</li>
                  <li>• Stress Engineers</li>
                  <li>• Thermal Engineers</li>
                  <li>• Aerodynamics Engineers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-teal-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-teal-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Defence & Security</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Defence Engineers</li>
                  <li>• Security Clearance Specialists</li>
                  <li>• Military Systems Engineers</li>
                  <li>• Cybersecurity Engineers</li>
                  <li>• Electronic Warfare Specialists</li>
                  <li>• Intelligence Analysts</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-pink-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <ClipboardCheck className="w-6 h-6 text-pink-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Test & Validation</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Test Engineers</li>
                  <li>• Flight Test Engineers</li>
                  <li>• Ground Test Engineers</li>
                  <li>• Validation Engineers</li>
                  <li>• Environmental Test Specialists</li>
                  <li>• Test Facility Managers</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Aerospace Categories */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16 border-t-4 border-purple-500">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Aerospace & Defence Sectors</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 hover:bg-purple-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Plane className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Commercial Aviation</h4>
                <p className="text-gray-600 text-sm">Airliners, business jets, cargo aircraft</p>
              </div>

              <div className="text-center p-4 hover:bg-blue-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Military Aircraft</h4>
                <p className="text-gray-600 text-sm">Fighter jets, transport, helicopters</p>
              </div>

              <div className="text-center p-4 hover:bg-green-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Space Systems</h4>
                <p className="text-gray-600 text-sm">Satellites, launch vehicles, space stations</p>
              </div>

              <div className="text-center p-4 hover:bg-orange-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Unmanned Systems</h4>
                <p className="text-gray-600 text-sm">UAV, drones, autonomous systems</p>
              </div>

              <div className="text-center p-4 hover:bg-teal-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Cog className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Engines & Propulsion</h4>
                <p className="text-gray-600 text-sm">Jet engines, turboprops, electric propulsion</p>
              </div>

              <div className="text-center p-4 hover:bg-pink-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Avionics</h4>
                <p className="text-gray-600 text-sm">Flight controls, navigation, communication</p>
              </div>

              <div className="text-center p-4 hover:bg-indigo-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Ground Support</h4>
                <p className="text-gray-600 text-sm">Ground equipment, support systems</p>
              </div>

              <div className="text-center p-4 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-gray-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">MRO Services</h4>
                <p className="text-gray-600 text-sm">Maintenance, repair, overhaul</p>
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Aerospace & Defence Market Insights</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Industry Growth</h3>
                <p className="text-indigo-100 mb-4">
                  The aerospace and defence industry is experiencing robust growth driven by increasing air travel,
                  space commercialization, and modernization of defence systems. New technologies like electric
                  aircraft and autonomous systems are creating demand for specialized talent.
                </p>
                <ul className="text-indigo-100 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    40% growth in space sector jobs
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Increased demand for cybersecurity
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Software expertise critical
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Future Technologies</h3>
                <p className="text-indigo-100 mb-4">
                  The industry is rapidly adopting advanced technologies including artificial intelligence,
                  quantum computing, and sustainable aviation fuels, creating new career opportunities
                  for professionals with cutting-edge skills.
                </p>
                <ul className="text-indigo-100 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Electric and hybrid aircraft
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Autonomous flight systems
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Space tourism and exploration
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Launch Your Aerospace Career to New Heights</h2>
              <p className="text-xl text-purple-100 mb-6">
                Connect with our aerospace and defence recruitment specialists who understand the complex
                requirements of airworthiness, security clearances, and mission-critical systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-purple-600 hover:bg-gray-100 font-semibold">
                  <Link href="/contact?type=job-seeking">
                    Find Aerospace Roles
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-white text-white bg-transparent hover:bg-white hover:text-purple-600">
                  <Link href="/contact?type=hiring">
                    Hire Aerospace Talent
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
