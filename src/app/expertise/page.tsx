import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Microscope, Beaker, Stethoscope, Brain, Heart, Zap,
  Cpu, Database, BarChart3, Users, Award, Target,
  Rocket, Shield, Globe, TrendingUp, CheckCircle, Star
} from "lucide-react";

export default function Expertise() {
  return (
    <>
      <Header />

      <main className="bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Life Sciences Sectors
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Deep knowledge across biotech, pharmaceutical, and medical devices with sector-specific insights
              that enable us to understand your unique requirements and identify the perfect candidates for
              today&apos;s most challenging scientific roles.
            </p>
          </div>

          {/* Key Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Users className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-blue-100 text-sm">Successful Placements</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Award className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">25+</div>
              <div className="text-green-100 text-sm">Years Combined Experience</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Target className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">95%</div>
              <div className="text-purple-100 text-sm">Success Rate</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
              <Globe className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">15+</div>
              <div className="text-orange-100 text-sm">Countries Served</div>
            </div>
          </div>

          {/* Biotechnology Section */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Microscope className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Biotechnology Excellence</h2>
            </div>
            <p className="text-emerald-100 mb-8 text-lg">
              From gene therapy to biologics, we connect innovators shaping the future of medicine. Our expertise
              spans cutting-edge therapeutic areas and emerging biotechnologies that are revolutionizing healthcare.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Brain className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Research & Development</h3>
                </div>
                <ul className="text-emerald-100 space-y-2 text-sm">
                  <li>• Gene & Cell Therapy</li>
                  <li>• Immunotherapy & CAR-T</li>
                  <li>• Biologics Development</li>
                  <li>• Protein Engineering</li>
                  <li>• Biomarker Discovery</li>
                  <li>• Computational Biology</li>
                  <li>• Synthetic Biology</li>
                  <li>• CRISPR & Gene Editing</li>
                </ul>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Beaker className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Manufacturing & Operations</h3>
                </div>
                <ul className="text-emerald-100 space-y-2 text-sm">
                  <li>• Biomanufacturing</li>
                  <li>• Process Development</li>
                  <li>• Quality Control & Assurance</li>
                  <li>• Supply Chain Management</li>
                  <li>• Facility Operations</li>
                  <li>• Technology Transfer</li>
                  <li>• Validation & Compliance</li>
                  <li>• Continuous Manufacturing</li>
                </ul>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Commercial & Strategy</h3>
                </div>
                <ul className="text-emerald-100 space-y-2 text-sm">
                  <li>• Market Access</li>
                  <li>• Business Development</li>
                  <li>• Portfolio Management</li>
                  <li>• Commercial Strategy</li>
                  <li>• Investor Relations</li>
                  <li>• Partnership Development</li>
                  <li>• Launch Excellence</li>
                  <li>• Health Economics</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pharmaceuticals Section */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Pharmaceutical Leadership</h2>
            </div>
            <p className="text-blue-100 mb-8 text-lg">
              Drug discovery, development, and manufacturing talent across all therapeutic areas. We understand
              the complex regulatory landscape and clinical development requirements of modern pharmaceutical companies.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Zap className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Drug Development</h3>
                </div>
                <ul className="text-blue-100 space-y-2 text-sm">
                  <li>• Clinical Research</li>
                  <li>• Drug Discovery</li>
                  <li>• Preclinical Studies</li>
                  <li>• Clinical Operations</li>
                  <li>• Biostatistics</li>
                  <li>• Data Management</li>
                  <li>• Clinical Data Sciences</li>
                  <li>• Pharmacovigilance</li>
                  <li>• Medical Affairs</li>
                  <li>• Phase I-IV Trials</li>
                </ul>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Regulatory Affairs</h3>
                </div>
                <ul className="text-blue-100 space-y-2 text-sm">
                  <li>• FDA Submissions</li>
                  <li>• EMA Compliance</li>
                  <li>• Regulatory Strategy</li>
                  <li>• Medical Writing</li>
                  <li>• CMC Regulatory</li>
                  <li>• Global Submissions</li>
                  <li>• Regulatory Intelligence</li>
                  <li>• MHRA Liaison</li>
                  <li>• Health Canada</li>
                  <li>• PMDA Japan</li>
                </ul>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <BarChart3 className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Manufacturing Excellence</h3>
                </div>
                <ul className="text-blue-100 space-y-2 text-sm">
                  <li>• API Manufacturing</li>
                  <li>• Formulation Development</li>
                  <li>• Quality Assurance</li>
                  <li>• cGMP Operations</li>
                  <li>• Analytical Development</li>
                  <li>• Tech Transfer</li>
                  <li>• Continuous Improvement</li>
                  <li>• Solid Dosage Forms</li>
                  <li>• Sterile Manufacturing</li>
                  <li>• Packaging & Labeling</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Medical Devices Section */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Medical Device Innovation</h2>
            </div>
            <p className="text-purple-100 mb-8 text-lg">
              From implants to diagnostics, precision engineering for better patient outcomes. We specialize in
              recruiting for innovative medical device companies developing next-generation healthcare technologies.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Cpu className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Engineering & R&D</h3>
                </div>
                <ul className="text-purple-100 space-y-2 text-sm">
                  <li>• R&D Engineering</li>
                  <li>• Design Controls</li>
                  <li>• Product Development</li>
                  <li>• Technical Writing</li>
                  <li>• Systems Engineering</li>
                  <li>• Software Development</li>
                  <li>• Human Factors</li>
                  <li>• Mechanical Engineering</li>
                  <li>• Electrical Engineering</li>
                  <li>• Materials Science</li>
                </ul>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Quality & Compliance</h3>
                </div>
                <ul className="text-purple-100 space-y-2 text-sm">
                  <li>• ISO 13485</li>
                  <li>• FDA 510(k)</li>
                  <li>• CE Marking (MDR)</li>
                  <li>• Quality Systems</li>
                  <li>• MDR Compliance</li>
                  <li>• Risk Management</li>
                  <li>• Post-Market Surveillance</li>
                  <li>• Design Controls</li>
                  <li>• CAPA Systems</li>
                  <li>• Supplier Management</li>
                </ul>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Database className="w-6 h-6 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Clinical & Commercial</h3>
                </div>
                <ul className="text-purple-100 space-y-2 text-sm">
                  <li>• Clinical Affairs</li>
                  <li>• Clinical Research</li>
                  <li>• Market Access</li>
                  <li>• Sales Engineering</li>
                  <li>• Field Applications</li>
                  <li>• Customer Success</li>
                  <li>• Training & Education</li>
                  <li>• Health Economics</li>
                  <li>• Reimbursement</li>
                  <li>• Product Marketing</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Emerging Technologies Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16 border-t-4 border-orange-500">
            <div className="flex items-center mb-6">
              <Rocket className="w-8 h-8 text-orange-500 mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Emerging Technologies</h2>
            </div>
            <p className="text-gray-600 mb-8 text-lg">
              We stay at the forefront of life sciences innovation, recruiting for cutting-edge technologies
              that are reshaping healthcare and therapeutic development.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Digital Health</h3>
                <p className="text-cyan-100 text-sm">AI/ML, digital therapeutics, health informatics, wearables</p>
              </div>

              <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Precision Medicine</h3>
                <p className="text-green-100 text-sm">Genomics, personalized therapy, companion diagnostics</p>
              </div>

              <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Advanced Therapies</h3>
                <p className="text-purple-100 text-sm">CAR-T, tissue engineering, regenerative medicine</p>
              </div>

              <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-lg p-6 text-white text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Digital Innovation</h3>
                <p className="text-orange-100 text-sm">Laboratory automation, IoT, blockchain, robotics</p>
              </div>
            </div>
          </div>

          {/* Therapeutic Areas */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg p-8 mb-16 text-white">
            <h2 className="text-3xl font-bold mb-6 text-center">Therapeutic Areas We Cover</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Oncology</div>
                <div className="text-indigo-100 text-sm">Cancer therapeutics, immuno-oncology</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Neurology</div>
                <div className="text-indigo-100 text-sm">CNS disorders, Alzheimer&apos;s, Parkinson&apos;s</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Cardiology</div>
                <div className="text-indigo-100 text-sm">Heart disease, cardiovascular devices</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Rare Diseases</div>
                <div className="text-indigo-100 text-sm">Orphan drugs, genetic disorders</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Infectious Disease</div>
                <div className="text-indigo-100 text-sm">Vaccines, antivirals, antibiotics</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Immunology</div>
                <div className="text-indigo-100 text-sm">Autoimmune disorders, transplantation</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Dermatology</div>
                <div className="text-indigo-100 text-sm">Skin disorders, cosmeceuticals</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Ophthalmology</div>
                <div className="text-indigo-100 text-sm">Eye diseases, vision restoration</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Respiratory</div>
                <div className="text-indigo-100 text-sm">Asthma, COPD, pulmonary diseases</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Endocrinology</div>
                <div className="text-indigo-100 text-sm">Diabetes, hormone therapies</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Gastroenterology</div>
                <div className="text-indigo-100 text-sm">GI disorders, liver diseases</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Women&apos;s Health</div>
                <div className="text-indigo-100 text-sm">Fertility, maternal health, gynecology</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Pediatrics</div>
                <div className="text-indigo-100 text-sm">Children&apos;s health, neonatal care</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Pain Management</div>
                <div className="text-indigo-100 text-sm">Chronic pain, analgesics</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Mental Health</div>
                <div className="text-indigo-100 text-sm">Depression, anxiety, psychiatry</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-lg font-semibold mb-2">Orthopedics</div>
                <div className="text-indigo-100 text-sm">Bone health, joint replacement</div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-lg p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Need Specialized Talent?</h2>
              <p className="text-xl text-teal-100 mb-6">
                Our deep expertise across life sciences sectors enables us to find the right professionals
                for your most challenging and specialized roles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-teal-600 hover:bg-gray-100 font-semibold">
                  <Link href="/contact?type=hiring">
                    Discuss Your Needs
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-teal-600 text-teal-600 bg-white hover:bg-teal-600 hover:text-white">
                  <Link href="/jobs">
                    View Current Opportunities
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
