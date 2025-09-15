import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Shield, CheckCircle, Users,
  FileCheck, ClipboardCheck, Search, Target,
  TrendingUp, BarChart3, Microscope, Heart, Car, Plane,
  Truck, Factory, Monitor
} from "lucide-react";

export default function NotifiedBodies() {
  return (
    <>
      <Header />
      <main className="bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              TIC
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Specialized recruitment for Testing, Inspection, and Certification organizations across
              multiple regulated industries. From medical devices to automotive, aerospace to electronics -
              connecting expertise with TIC professionals who ensure safety, quality and regulatory compliance worldwide.
            </p>
          </div>

          {/* Regulated Industries Overview */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Regulated Industries We Serve</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-cyan-100 mb-4 text-lg">
                  Regulatory assessment bodies, Notified Bodies, and conformity assessment organizations play crucial roles
                  across numerous regulated industries, ensuring products meet safety, performance, and regulatory requirements
                  before reaching the market.
                </p>
                <p className="text-cyan-100 text-lg">
                  MDJ specializes in recruiting for these critical organizations across multiple sectors, understanding
                  the unique requirements and specialized knowledge needed for regulatory compliance roles.
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-4">Key Responsibilities</h3>
                <ul className="text-cyan-100 space-y-2">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> Conformity Assessment</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> Technical Documentation Review</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> Quality System Audits</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> Product Testing & Certification</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> Regulatory Compliance</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Industry Sectors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Microscope className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Medical Devices</h3>
              <p className="text-blue-100 mb-4">
                EU Notified Bodies for MDR/IVDR compliance, FDA auditors, and medical device regulatory specialists.
              </p>
              <ul className="text-blue-100 text-sm space-y-1">
                <li>• MDR/IVDR Compliance</li>
                <li>• ISO 13485 Systems</li>
                <li>• Clinical Evaluation</li>
                <li>• Post-Market Surveillance</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Car className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Automotive</h3>
              <p className="text-green-100 mb-4">
                Type approval bodies, crash test specialists, and automotive safety certification professionals.
              </p>
              <ul className="text-green-100 text-sm space-y-1">
                <li>• WVTA/EWVTA Approval</li>
                <li>• ISO 26262 Functional Safety</li>
                <li>• ECE Regulations</li>
                <li>• Crash Test Engineering</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Aerospace & Defence</h3>
              <p className="text-purple-100 mb-4">
                Aviation authorities, defence contractors, and aerospace certification specialists.
              </p>
              <ul className="text-purple-100 text-sm space-y-1">
                <li>• EASA/FAA Certification</li>
                <li>• AS9100 Quality Systems</li>
                <li>• Military Standards</li>
                <li>• Airworthiness Assessment</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Factory className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Oil & Gas</h3>
              <p className="text-orange-100 mb-4">
                ATEX certification, pressure equipment compliance, and offshore safety specialists.
              </p>
              <ul className="text-orange-100 text-sm space-y-1">
                <li>• ATEX/IECEx Certification</li>
                <li>• PED Compliance</li>
                <li>• API Standards</li>
                <li>• Offshore Safety Systems</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Monitor className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Electronics & ICT</h3>
              <p className="text-teal-100 mb-4">
                EMC testing, cybersecurity certification, and telecommunications compliance specialists.
              </p>
              <ul className="text-teal-100 text-sm space-y-1">
                <li>• EMC/EMI Testing</li>
                <li>• RED Directive</li>
                <li>• Cybersecurity Standards</li>
                <li>• Telecom Type Approval</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Rail & Transport</h3>
              <p className="text-indigo-100 mb-4">
                Railway interoperability, rolling stock certification, and transport safety specialists.
              </p>
              <ul className="text-indigo-100 text-sm space-y-1">
                <li>• TSI Compliance</li>
                <li>• RAMS Assessment</li>
                <li>• CENELEC Standards</li>
                <li>• Rolling Stock Approval</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Consumer Goods</h3>
              <p className="text-pink-100 mb-4">
                Product safety testing, toy safety, consumer electronics, and household appliance certification.
              </p>
              <ul className="text-pink-100 text-sm space-y-1">
                <li>• CE Marking Compliance</li>
                <li>• Toy Safety Directive</li>
                <li>• REACH Regulation</li>
                <li>• Product Safety Testing</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-emerald-500 to-green-500 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Renewable Energy</h3>
              <p className="text-emerald-100 mb-4">
                Solar panel certification, wind turbine testing, energy storage systems, and grid compliance.
              </p>
              <ul className="text-emerald-100 text-sm space-y-1">
                <li>• IEC 61215/61730 Solar</li>
                <li>• IEC 61400 Wind Systems</li>
                <li>• Battery Safety Testing</li>
                <li>• Grid Integration Standards</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-600 to-gray-700 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Nuclear</h3>
              <p className="text-slate-200 mb-4">
                Nuclear safety assessments, radioactive material testing, and nuclear facility compliance.
              </p>
              <ul className="text-slate-200 text-sm space-y-1">
                <li>• Nuclear Safety Standards</li>
                <li>• IAEA Compliance</li>
                <li>• Radiation Protection</li>
                <li>• Waste Management Systems</li>
              </ul>
            </div>
          </div>

          {/* Our Expertise Section */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Our Regulatory Expertise</h2>
            </div>
            <p className="text-emerald-100 mb-8 text-lg">
              MDJ has extensive experience recruiting for regulatory assessment organizations across multiple industries.
              We understand the unique requirements and specialized knowledge needed for these critical regulatory roles.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Key Positions</h3>
                </div>
                <ul className="text-emerald-100 space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Lead Auditors & Assessors
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Technical Reviewers
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Regulatory Affairs Managers
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Quality Management Specialists
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Certification Engineers
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Compliance Officers
                  </li>
                </ul>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <FileCheck className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Specializations</h3>
                </div>
                <ul className="text-emerald-100 space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    ISO Management Systems
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Product Testing & Certification
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Regulatory Strategy & Intelligence
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Risk Assessment & Management
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Global Market Access
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Digital Transformation
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Services for Regulated Industries */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Executive Search</h3>
              <p className="text-purple-100 mb-4">
                Senior leadership roles including Technical Directors, Compliance Heads, and Department Leaders.
              </p>
              <ul className="text-purple-100 text-sm space-y-1">
                <li>• C-Suite Executives</li>
                <li>• Technical Directors</li>
                <li>• Regulatory Directors</li>
                <li>• Business Development Leaders</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <ClipboardCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Technical Specialists</h3>
              <p className="text-pink-100 mb-4">
                Specialized technical roles requiring deep regulatory knowledge and industry expertise.
              </p>
              <ul className="text-pink-100 text-sm space-y-1">
                <li>• Lead Auditors</li>
                <li>• Certification Engineers</li>
                <li>• Test Specialists</li>
                <li>• Standards Experts</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Growth Support</h3>
              <p className="text-indigo-100 mb-4">
                Supporting organizations in scaling operations and expanding capabilities across new markets.
              </p>
              <ul className="text-indigo-100 text-sm space-y-1">
                <li>• Project Managers</li>
                <li>• Business Analysts</li>
                <li>• Training Specialists</li>
                <li>• Market Expansion</li>
              </ul>
            </div>
          </div>


          {/* Market Insights */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Market Insights</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Growing Demand</h3>
                <p className="text-amber-100 mb-4">
                  Increasing regulatory requirements across industries are driving unprecedented demand for qualified
                  professionals in conformity assessment, testing, and certification roles globally.
                </p>
                <ul className="text-amber-100 space-y-2">
                  <li className="flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Digital transformation of regulatory processes
                  </li>
                  <li className="flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    New safety standards and requirements
                  </li>
                  <li className="flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Global market access requirements
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Future Outlook</h3>
                <p className="text-amber-100 mb-4">
                  Continued growth expected with emerging technologies, sustainability requirements, and increasing
                  global harmonization of regulatory standards across all industries.
                </p>
                <ul className="text-amber-100 space-y-2">
                  <li className="flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    ESG and sustainability compliance
                  </li>
                  <li className="flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    AI and emerging technology regulations
                  </li>
                  <li className="flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Cross-industry expertise requirements
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Need Regulatory Expertise?</h2>
              <p className="text-xl text-blue-100 mb-6">
                Connect with specialized regulatory professionals who understand the complexities of compliance,
                assessment, and certification across multiple regulated industries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                  <Link href="/contact?type=hiring">
                    Hire Regulatory Talent
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-white text-white bg-transparent hover:bg-white hover:text-blue-600">
                  <Link href="/jobs">
                    Explore Opportunities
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
