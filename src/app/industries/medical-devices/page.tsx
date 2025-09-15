import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Stethoscope, Heart, Shield, Users, Award, CheckCircle,
  FileCheck, ClipboardCheck, TrendingUp, BarChart3, Star,
  Building, Globe, Target
} from "lucide-react";

export default function MedicalDevicesIndustry() {
  return (
    <>
      <Header />
      <main className="bg-gradient-to-br from-blue-50 via-white to-green-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <Stethoscope className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Medical Devices Recruitment
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Specialized recruitment for medical device companies, regulatory bodies, and notified bodies.
              From innovative medtech startups to global device manufacturers, we connect expertise with
              organizations ensuring patient safety through regulatory compliance.
            </p>
          </div>

          {/* Key Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Building className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">150+</div>
              <div className="text-blue-100 text-sm">Medical Device Companies</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Users className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-green-100 text-sm">Successful Placements</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Award className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">25+</div>
              <div className="text-purple-100 text-sm">Notified Bodies</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Star className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">98%</div>
              <div className="text-orange-100 text-sm">Client Satisfaction</div>
            </div>
          </div>

          {/* Industry Overview */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Medical Device Industry Overview</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-blue-100 mb-4 text-lg">
                  The medical device industry is experiencing unprecedented growth driven by technological innovation,
                  aging populations, and evolving regulatory landscapes. The transition to MDR/IVDR has created
                  significant demand for regulatory expertise.
                </p>
                <p className="text-blue-100 text-lg">
                  From Class I devices to complex Class III implants, we understand the unique challenges of
                  medical device development, manufacturing, and regulatory approval.
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-4">Key Regulations</h3>
                <ul className="text-blue-100 space-y-2">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> EU MDR (2017/745)</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> EU IVDR (2017/746)</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> ISO 13485:2016</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> FDA 21 CFR Part 820</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> ISO 14971 (Risk Management)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Core Roles We Recruit */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Core Roles We Recruit</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-blue-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-blue-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Regulatory Affairs</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Regulatory Affairs Directors</li>
                  <li>• MDR/IVDR Specialists</li>
                  <li>• Clinical Evaluation Managers</li>
                  <li>• Regulatory Submissions Specialists</li>
                  <li>• Post-Market Surveillance Managers</li>
                  <li>• Notified Body Liaisons</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-green-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <FileCheck className="w-6 h-6 text-green-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Quality & Compliance</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Quality Directors</li>
                  <li>• ISO 13485 Specialists</li>
                  <li>• Quality Assurance Managers</li>
                  <li>• Design Controls Engineers</li>
                  <li>• Validation & Verification Specialists</li>
                  <li>• CAPA Specialists</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-purple-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <ClipboardCheck className="w-6 h-6 text-purple-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Clinical Affairs</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Clinical Affairs Directors</li>
                  <li>• Clinical Research Associates</li>
                  <li>• Clinical Data Managers</li>
                  <li>• Biostatisticians</li>
                  <li>• Clinical Writers</li>
                  <li>• Medical Affairs Managers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-orange-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-orange-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">R&D Engineering</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• R&D Directors</li>
                  <li>• Design Engineers</li>
                  <li>• Test Engineers</li>
                  <li>• Software Engineers (SaMD)</li>
                  <li>• Human Factors Engineers</li>
                  <li>• Systems Engineers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-teal-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 text-teal-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Manufacturing</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Manufacturing Directors</li>
                  <li>• Production Managers</li>
                  <li>• Process Engineers</li>
                  <li>• Manufacturing Engineers</li>
                  <li>• Supply Chain Managers</li>
                  <li>• Operations Managers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-pink-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Globe className="w-6 h-6 text-pink-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Commercial</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Commercial Directors</li>
                  <li>• Sales Managers</li>
                  <li>• Marketing Managers</li>
                  <li>• Business Development</li>
                  <li>• Market Access Specialists</li>
                  <li>• Key Account Managers</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Device Categories */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16 border-t-4 border-green-500">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Device Categories We Cover</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 hover:bg-blue-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Cardiovascular</h4>
                <p className="text-gray-600 text-sm">Stents, pacemakers, heart valves, defibrillators</p>
              </div>

              <div className="text-center p-4 hover:bg-green-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Orthopedic</h4>
                <p className="text-gray-600 text-sm">Implants, joint replacements, surgical instruments</p>
              </div>

              <div className="text-center p-4 hover:bg-purple-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Diagnostics</h4>
                <p className="text-gray-600 text-sm">IVD devices, imaging systems, analyzers</p>
              </div>

              <div className="text-center p-4 hover:bg-orange-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Surgical</h4>
                <p className="text-gray-600 text-sm">Surgical instruments, robotics, laser systems</p>
              </div>

              <div className="text-center p-4 hover:bg-teal-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Digital Health</h4>
                <p className="text-gray-600 text-sm">SaMD, mobile health, AI/ML devices</p>
              </div>

              <div className="text-center p-4 hover:bg-pink-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Wound Care</h4>
                <p className="text-gray-600 text-sm">Dressings, healing systems, infection control</p>
              </div>

              <div className="text-center p-4 hover:bg-indigo-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Dental</h4>
                <p className="text-gray-600 text-sm">Dental implants, orthodontics, imaging</p>
              </div>

              <div className="text-center p-4 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-gray-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Hospital Equipment</h4>
                <p className="text-gray-600 text-sm">Monitors, ventilators, infusion pumps</p>
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Medical Device Market Insights</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Growing Demand</h3>
                <p className="text-amber-100 mb-4">
                  The transition to MDR/IVDR has significantly increased demand for regulatory professionals.
                  Digital health and AI/ML medical devices are creating new categories requiring specialized expertise.
                </p>
                <ul className="text-amber-100 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    300% increase in regulatory job postings
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    New competencies for SaMD and AI devices
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Growing emphasis on cybersecurity
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Future Outlook</h3>
                <p className="text-amber-100 mb-4">
                  Continued growth expected with digital health innovations, personalized medicine,
                  and increasing global harmonization of medical device regulations.
                </p>
                <ul className="text-amber-100 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Digital transformation initiatives
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Personalized medicine devices
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Global regulatory harmonization
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Ready to Advance Your Medical Device Career?</h2>
              <p className="text-xl text-blue-100 mb-6">
                Connect with our medical device recruitment specialists who understand the complexities
                of device development, regulatory approval, and market access.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                  <Link href="/contact?type=job-seeking">
                    Find Medical Device Roles
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-white text-white bg-transparent hover:bg-white hover:text-blue-600">
                  <Link href="/contact?type=hiring">
                    Hire Medical Device Talent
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
