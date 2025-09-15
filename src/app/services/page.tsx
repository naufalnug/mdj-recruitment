import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Clock, UserCheck, Shield, Target, Search, Settings, CheckCircle } from "lucide-react";

export default function Services() {
  return (
    <>
      <Header />

      <main className="bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Comprehensive recruitment solutions across regulated industries including life sciences,
              medical devices, automotive, aerospace, oil & gas, electronics, and rail transport.
              From innovative start-ups to global industry leaders.
            </p>
          </div>

          {/* Main Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Executive Search</h2>
              </div>
              <p className="text-blue-100 mb-6">
                Specialized executive recruitment for senior leadership positions across all regulated industries.
                We identify and place C-suite executives, VPs, and senior directors who drive innovation,
                compliance, and commercial success in complex regulatory environments.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-blue-50">Life Sciences & Medical Devices</h4>
                  <ul className="text-blue-100 space-y-1 text-sm">
                    <li>• Chief Executive Officers</li>
                    <li>• Chief Scientific Officers</li>
                    <li>• VP of R&D</li>
                    <li>• Regulatory Directors</li>
                    <li>• Quality Directors</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-blue-50">Industrial & Technical</h4>
                  <ul className="text-blue-100 space-y-1 text-sm">
                    <li>• Technical Directors</li>
                    <li>• Engineering Directors</li>
                    <li>• Compliance Directors</li>
                    <li>• Operations Directors</li>
                    <li>• Commercial Leadership</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                  <UserCheck className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Permanent Placement</h2>
              </div>
              <p className="text-green-100 mb-6">
                Full-time recruitment services spanning multiple regulated industries, from research and development
                through manufacturing and compliance. Our deep sector knowledge ensures perfect matches
                between specialized candidates and complex regulatory roles.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-green-50">Technical & Engineering</h4>
                  <ul className="text-green-100 space-y-1 text-sm">
                    <li>• R&D Engineers</li>
                    <li>• Design Engineers</li>
                    <li>• Test Engineers</li>
                    <li>• Manufacturing Engineers</li>
                    <li>• Software Engineers</li>
                    <li>• Process Engineers</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-green-50">Regulatory & Quality</h4>
                  <ul className="text-green-100 space-y-1 text-sm">
                    <li>• Regulatory Affairs Specialists</li>
                    <li>• Quality Assurance Managers</li>
                    <li>• Compliance Officers</li>
                    <li>• Audit Specialists</li>
                    <li>• Documentation Specialists</li>
                    <li>• Standards Specialists</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Contract Staffing</h2>
              </div>
              <p className="text-purple-100 mb-6">
                Flexible staffing solutions for project-based and temporary positions across all regulated
                industries. Perfect for product launches, certification projects, audits, and strategic
                initiatives requiring specialized expertise.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-purple-50">Project Specialists</h4>
                  <ul className="text-purple-100 space-y-1 text-sm">
                    <li>• Clinical Trial Specialists</li>
                    <li>• Certification Engineers</li>
                    <li>• Interim Management</li>
                    <li>• Technical Writers</li>
                    <li>• Project Managers</li>
                    <li>• Validation Specialists</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-purple-50">Industry-Specific</h4>
                  <ul className="text-purple-100 space-y-1 text-sm">
                    <li>• Automotive Testing</li>
                    <li>• Aerospace Certification</li>
                    <li>• Oil & Gas Inspectors</li>
                    <li>• EMC Test Engineers</li>
                    <li>• Rail Safety Assessors</li>
                    <li>• Medical Device Auditors</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-lg shadow-lg p-8 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Regulatory Consulting</h2>
              </div>
              <p className="text-orange-100 mb-6">
                Strategic partnerships with specialized consultancies to deliver comprehensive talent solutions
                for complex, time-driven regulatory programmes across multiple industries. We combine recruitment
                expertise with deep regulatory consulting capabilities.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-orange-50">Regulatory Services</h4>
                  <ul className="text-orange-100 space-y-1 text-sm">
                    <li>• FDA/EMA Submissions</li>
                    <li>• CE Marking Support</li>
                    <li>• ISO Implementation</li>
                    <li>• Audit Preparation</li>
                    <li>• Gap Analysis</li>
                    <li>• Training & Development</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-orange-50">Industry Expertise</h4>
                  <ul className="text-orange-100 space-y-1 text-sm">
                    <li>• Medical Device Consulting</li>
                    <li>• Automotive Type Approval</li>
                    <li>• Aerospace Certification</li>
                    <li>• ATEX/IECEx Compliance</li>
                    <li>• EMC/EMI Testing</li>
                    <li>• Rail Interoperability</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Process Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16 border-t-4 border-blue-500">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Process</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Search className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Discovery</h3>
                <p className="text-gray-600">
                  In-depth consultation to understand your specific regulatory requirements, industry standards, and strategic objectives.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Search</h3>
                <p className="text-gray-600">
                  Comprehensive candidate identification using our extensive network across multiple regulated industries and targeted research.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Assessment</h3>
                <p className="text-gray-600">
                  Rigorous evaluation of technical competencies, regulatory knowledge, industry certifications, and cultural fit.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Placement</h3>
                <p className="text-gray-600">
                  Seamless onboarding support and ongoing relationship management to ensure long-term success across all regulatory environments.
                </p>
              </div>
            </div>
          </div>

          {/* Industry Sectors We Serve */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16 border-t-4 border-green-500">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Industries We Serve</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div className="p-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">BIO</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Biotechnology</h4>
                <p className="text-gray-600 text-xs">Gene Therapy, Cell Therapy</p>
              </div>

              <div className="p-4">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xs">RX</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Pharma</h4>
                <p className="text-gray-600 text-xs">Drug Development, cGMP</p>
              </div>

              <div className="p-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-sm">MED</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Medical Devices</h4>
                <p className="text-gray-600 text-xs">MDR/IVDR, ISO 13485</p>
              </div>

              <div className="p-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-sm">AUTO</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Automotive</h4>
                <p className="text-gray-600 text-xs">Type Approval, ISO 26262</p>
              </div>

              <div className="p-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-sm">AERO</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Aerospace</h4>
                <p className="text-gray-600 text-xs">EASA/FAA, AS9100</p>
              </div>

              <div className="p-4">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-sm">O&G</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Oil & Gas</h4>
                <p className="text-gray-600 text-xs">ATEX, PED, API</p>
              </div>

              <div className="p-4">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-sm">ICT</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Electronics</h4>
                <p className="text-gray-600 text-xs">EMC, RED, Cybersecurity</p>
              </div>

              <div className="p-4">
                <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-sm">RAIL</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Rail Transport</h4>
                <p className="text-gray-600 text-xs">TSI, RAMS, CENELEC</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Ready to Find Your Next Hire?</h2>
              <p className="text-xl text-blue-100 mb-6">
                Let&apos;s discuss how we can support your talent acquisition needs with our specialized expertise
                across all regulated industries.
              </p>
              <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                <Link href="/contact?type=hiring">
                  Start Your Search Today
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
