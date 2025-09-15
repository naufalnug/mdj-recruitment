import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Car, Shield, Zap, Users, Award, CheckCircle,
  FileCheck, ClipboardCheck, TrendingUp, BarChart3, Star,
  Building, Globe, Target, Cog
} from "lucide-react";

export default function AutomotiveIndustry() {
  return (
    <>
      <Header />
      <main className="bg-gradient-to-br from-green-50 via-white to-blue-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Car className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Automotive Industry Recruitment
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Specialized recruitment for automotive OEMs, suppliers, and regulatory bodies.
              From traditional vehicle manufacturers to electric vehicle startups, we connect expertise with
              organizations driving the future of mobility through safety, compliance, and innovation.
            </p>
          </div>

          {/* Key Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Building className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">200+</div>
              <div className="text-green-100 text-sm">Automotive Companies</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Users className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">800+</div>
              <div className="text-blue-100 text-sm">Successful Placements</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Award className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">15+</div>
              <div className="text-purple-100 text-sm">Technical Services</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Star className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">97%</div>
              <div className="text-orange-100 text-sm">Client Satisfaction</div>
            </div>
          </div>

          {/* Industry Overview */}
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Automotive Industry Overview</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-green-100 mb-4 text-lg">
                  The automotive industry is undergoing the largest transformation in its history.
                  Electrification, autonomous driving, and connectivity are reshaping vehicle development
                  and creating unprecedented demand for specialized talent.
                </p>
                <p className="text-green-100 text-lg">
                  From traditional mechanical engineering to software development and functional safety,
                  we understand the evolving skill requirements across the automotive value chain.
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-4">Key Standards & Regulations</h3>
                <ul className="text-green-100 space-y-2">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> WVTA/EWVTA Type Approval</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> ISO 26262 Functional Safety</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> ECE Regulations</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> Euro NCAP & IIHS</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> IATF 16949 Quality</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Core Roles We Recruit */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Core Roles We Recruit</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-green-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-green-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Functional Safety</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Functional Safety Engineers</li>
                  <li>• ISO 26262 Specialists</li>
                  <li>• Safety Architects</li>
                  <li>• HARA Analysts</li>
                  <li>• Safety Validation Engineers</li>
                  <li>• ASIL Assessment Specialists</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-blue-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <FileCheck className="w-6 h-6 text-blue-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Type Approval & Compliance</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Type Approval Engineers</li>
                  <li>• Homologation Specialists</li>
                  <li>• Regulatory Affairs Managers</li>
                  <li>• Technical Services Liaisons</li>
                  <li>• Global Compliance Managers</li>
                  <li>• Certification Engineers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-purple-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <ClipboardCheck className="w-6 h-6 text-purple-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Vehicle Testing</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Test Engineers</li>
                  <li>• Crash Test Specialists</li>
                  <li>• Emissions Testing Engineers</li>
                  <li>• Durability Test Engineers</li>
                  <li>• Validation Engineers</li>
                  <li>• Test Facility Managers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-orange-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Zap className="w-6 h-6 text-orange-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Electrification</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Battery Engineers</li>
                  <li>• Electric Drivetrain Engineers</li>
                  <li>• Charging Infrastructure Specialists</li>
                  <li>• High Voltage Safety Engineers</li>
                  <li>• Thermal Management Engineers</li>
                  <li>• Power Electronics Engineers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-teal-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Cog className="w-6 h-6 text-teal-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">ADAS & Autonomous</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• ADAS Engineers</li>
                  <li>• Computer Vision Engineers</li>
                  <li>• Sensor Fusion Engineers</li>
                  <li>• Algorithm Developers</li>
                  <li>• V&V Engineers (ADAS)</li>
                  <li>• Simulation Engineers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-pink-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-pink-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Quality & Manufacturing</h3>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Quality Directors</li>
                  <li>• IATF 16949 Specialists</li>
                  <li>• Manufacturing Engineers</li>
                  <li>• Process Engineers</li>
                  <li>• Supplier Quality Engineers</li>
                  <li>• Production Managers</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Vehicle Categories */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16 border-t-4 border-blue-500">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Vehicle Categories We Cover</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 hover:bg-green-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Passenger Cars</h4>
                <p className="text-gray-600 text-sm">Sedans, hatchbacks, SUVs, crossovers</p>
              </div>

              <div className="text-center p-4 hover:bg-blue-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Electric Vehicles</h4>
                <p className="text-gray-600 text-sm">BEV, PHEV, hybrid powertrains</p>
              </div>

              <div className="text-center p-4 hover:bg-purple-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Commercial Vehicles</h4>
                <p className="text-gray-600 text-sm">Trucks, buses, delivery vehicles</p>
              </div>

              <div className="text-center p-4 hover:bg-orange-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Cog className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Motorcycles</h4>
                <p className="text-gray-600 text-sm">Two-wheelers, three-wheelers</p>
              </div>

              <div className="text-center p-4 hover:bg-teal-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Agricultural</h4>
                <p className="text-gray-600 text-sm">Tractors, harvesters, farm equipment</p>
              </div>

              <div className="text-center p-4 hover:bg-pink-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Construction</h4>
                <p className="text-gray-600 text-sm">Excavators, loaders, construction vehicles</p>
              </div>

              <div className="text-center p-4 hover:bg-indigo-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Off-Highway</h4>
                <p className="text-gray-600 text-sm">Mining, forestry, specialized vehicles</p>
              </div>

              <div className="text-center p-4 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-12 h-12 bg-gray-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Recreational</h4>
                <p className="text-gray-600 text-sm">ATVs, snowmobiles, recreational vehicles</p>
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Automotive Market Insights</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Industry Transformation</h3>
                <p className="text-emerald-100 mb-4">
                  The automotive industry is experiencing the most significant transformation since the invention
                  of the internal combustion engine. Electrification, connectivity, and automation are creating
                  entirely new job categories and skill requirements.
                </p>
                <ul className="text-emerald-100 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    500% increase in EV-related positions
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Growing demand for software engineers
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Functional safety expertise critical
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Future Skills</h3>
                <p className="text-emerald-100 mb-4">
                  The automotive workforce of the future will require a blend of traditional automotive knowledge
                  with new skills in software, electronics, and data analytics.
                </p>
                <ul className="text-emerald-100 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Software-defined vehicles
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Cybersecurity for vehicles
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    AI and machine learning
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Drive Your Automotive Career Forward</h2>
              <p className="text-xl text-green-100 mb-6">
                Connect with our automotive recruitment specialists who understand the evolving landscape
                of vehicle development, safety systems, and emerging mobility technologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-green-600 hover:bg-gray-100 font-semibold">
                  <Link href="/contact?type=job-seeking">
                    Find Automotive Roles
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-white text-white bg-transparent hover:bg-white hover:text-green-600">
                  <Link href="/contact?type=hiring">
                    Hire Automotive Talent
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
