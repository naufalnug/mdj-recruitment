"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Globe, Microscope, Pill, Stethoscope, Users, Trophy } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(true);

  const successStories = [
    {
      id: 1,
      category: "Medical Devices",
      title: "MedTech Leadership Transformation",
      description: "Placed Chief Technology Officer for innovative cardiac device startup, leading to successful Series B funding and FDA breakthrough designation.",
      achievements: [
        "Executive search completed",
        "8 weeks delivery",
        "Series B funding secured"
      ],
      company: "Innovative MedTech Startup",
      sector: "Medical Devices"
    },
    {
      id: 2,
      category: "Pharmaceuticals",
      title: "Pharma Manufacturing Leadership",
      description: "Placed VP of Manufacturing for global pharmaceutical company expanding biologics production, resulting in 15% efficiency improvement in manufacturing operations.",
      achievements: [
        "Executive search completed",
        "6 weeks delivery",
        "15% efficiency improvement"
      ],
      company: "Global Pharmaceutical Company",
      sector: "Pharmaceuticals"
    },
    {
      id: 3,
      category: "Biotechnology",
      title: "Gene Therapy Scale-Up",
      description: "Helped Boston gene therapy company scale from 25 to 60 employees across clinical, regulatory and R&D functions, supporting their rapid growth and pipeline advancement.",
      achievements: [
        "35 hires completed",
        "18 months partnership",
        "140% team growth achieved"
      ],
      company: "Boston Gene Therapy Company",
      sector: "Biotechnology"
    },
    {
      id: 4,
      category: "Automotive",
      title: "EV Safety Compliance",
      description: "Recruited functional safety director for electric vehicle manufacturer, establishing ISO 26262 compliance framework and accelerating market entry.",
      achievements: [
        "Leadership placement",
        "10 weeks delivery",
        "ISO 26262 certification"
      ],
      company: "Electric Vehicle OEM",
      sector: "Automotive"
    },
    {
      id: 5,
      category: "Aerospace",
      title: "Aviation Certification Excellence",
      description: "Placed certification engineer team for aircraft manufacturer, reducing EASA approval timeline by 30% through streamlined certification processes.",
      achievements: [
        "Team placement",
        "9 weeks delivery",
        "30% faster approval"
      ],
      company: "Aircraft Manufacturer",
      sector: "Aerospace"
    },
    {
      id: 6,
      category: "TIC Services",
      title: "Notified Body Expansion",
      description: "Built technical assessment team for European notified body expanding MDR capabilities, enabling 40% increase in client capacity.",
      achievements: [
        "Technical team built",
        "11 weeks delivery",
        "40% capacity increase"
      ],
      company: "European Notified Body",
      sector: "Testing & Certification"
    },
    {
      id: 7,
      category: "Oil & Gas",
      title: "ATEX Compliance Leadership",
      description: "Recruited ATEX specialist for offshore equipment manufacturer, establishing compliance framework for hazardous area equipment certification.",
      achievements: [
        "Specialist placement",
        "8 weeks delivery",
        "ATEX certification achieved"
      ],
      company: "Offshore Equipment Manufacturer",
      sector: "Oil & Gas"
    },
    {
      id: 8,
      category: "Electronics",
      title: "EMC Testing Excellence",
      description: "Placed EMC engineering team for consumer electronics company, reducing product certification timeline by 25% and ensuring global market compliance.",
      achievements: [
        "Engineering team placed",
        "12 weeks delivery",
        "25% faster certification"
      ],
      company: "Consumer Electronics Leader",
      sector: "Electronics"
    }
  ];

  // Auto-advancing logic
  useEffect(() => {
    if (!isAutoAdvancing) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % successStories.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoAdvancing, successStories.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % successStories.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + successStories.length) % successStories.length);
  };

  const toggleAutoAdvancing = () => {
    setIsAutoAdvancing(!isAutoAdvancing);
  };

  const currentStory = successStories[currentSlide];

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 py-16 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The Life Sciences and{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">TIC staffing expert</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
              Connecting world-class talent with leading biotech, pharmaceutical, medical device,
              testing, certification and inspection companies - from innovative start-ups to global industry leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300">
                <Link href="/contact?type=hiring">
                  Hire Talent <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transform hover:scale-105 transition-all duration-300">
                <Link href="/jobs">
                  Find a Role <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 px-4 bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50">
          <div className="container mx-auto text-center max-w-4xl">
            <p className="text-lg text-gray-700 mb-6">
              At MDJ, we are <strong>cross-sector recruitment specialists</strong> across regulated industries - delivering talent
              solutions from life sciences and medical devices to automotive, aerospace, oil & gas, electronics, and rail transport
              that combine speed, precision, and deep regulatory knowledge.
            </p>
            <p className="text-lg text-gray-700">
              Whether you need to fill a senior leadership role, scale a compliance team, or find specialized regulatory
              experts, we have the <strong>network, experience, and insight</strong> to deliver the
              right hire, the first time.
            </p>
          </div>
        </section>

        {/* Life Sciences Sectors Section */}
        <section className="py-16 px-4 bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Life Sciences Sectors We Cover
              </h2>
              <p className="text-xl text-gray-600">
                From breakthrough biotech to established pharmaceutical companies, we
                understand the unique demands of every life sciences discipline:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Biotech */}
              <div className="text-center bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300 border border-emerald-200 hover:border-emerald-400">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full group-hover:animate-pulse">
                  <Microscope className="w-8 h-8 text-white animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Biotech</h3>
                <p className="text-gray-600">
                  From gene therapy to biologics, connecting innovators shaping the future of medicine
                </p>
              </div>

              {/* Pharmaceuticals */}
              <div className="text-center bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300 border border-blue-200 hover:border-blue-400">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 rounded-full">
                  <Pill className="w-8 h-8 text-white animate-spin" style={{animationDuration: '3s'}} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Pharmaceuticals</h3>
                <p className="text-gray-600">
                  Drug discovery, development, and manufacturing talent across all therapeutic areas
                </p>
              </div>

              {/* Medical Devices */}
              <div className="text-center bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300 border border-purple-200 hover:border-purple-400">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-purple-400 to-purple-600 rounded-full">
                  <Stethoscope className="w-8 h-8 text-white animate-bounce" style={{animationDuration: '2s'}} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Medical Devices</h3>
                <p className="text-gray-600">
                  From implants to diagnostics, precision engineering for better patient outcomes
                </p>
              </div>
            </div>

            <div className="text-center">
              <Button variant="outline" asChild className="border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white transform hover:scale-105 transition-all duration-300">
                <Link href="/expertise">
                  Explore our Life Sciences Sectors <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Partner With MDJ Section */}
        <section className="py-16 px-4 bg-gradient-to-br from-white via-blue-50 to-purple-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Why Partner With MDJ?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Life Sciences Expertise */}
              <div className="text-center bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full group-hover:rotate-12 transition-transform duration-300">
                  <Microscope className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Life Sciences Expertise</h3>
                <p className="text-gray-600">
                  Deep knowledge across biotech, pharma, and medical devices with sector-specific insights.
                </p>
              </div>

              {/* TIC Specialist */}
              <div className="text-center bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 rounded-full group-hover:rotate-12 transition-transform duration-300">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">TIC Specialist</h3>
                <p className="text-gray-600">
                  Deep expertise in Testing, Inspection, and Certification across regulated industries and notified bodies.
                </p>
              </div>

              {/* Global Network */}
              <div className="text-center bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-purple-400 to-purple-600 rounded-full group-hover:rotate-12 transition-transform duration-300">
                  <Globe className="w-8 h-8 text-white animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Global Network</h3>
                <p className="text-gray-600">
                  Extensive talent network across key life sciences hubs in Europe, US, and Asia-Pacific.
                </p>
              </div>

              {/* Proven Success */}
              <div className="text-center bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-pink-400 to-red-500 rounded-full group-hover:rotate-12 transition-transform duration-300">
                  <Trophy className="w-8 h-8 text-white animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Proven Success</h3>
                <p className="text-gray-600">
                  Track record of placing critical talent from R&D through commercialization across life sciences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories Section */}
        <section className="py-16 px-4 bg-gradient-to-br from-green-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
              <p className="text-xl text-gray-600">Real results for regulated industry companies of all sizes</p>
              <p className="text-sm text-gray-500 mt-2">Showing {currentSlide + 1} of {successStories.length} • Auto-advancing every 5 seconds</p>
            </div>

            {/* Carousel Container */}
            <div className="relative max-w-4xl mx-auto">
              <div className="bg-white rounded-lg border border-gray-200 p-8 transition-all duration-500">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">{currentStory.category}</span>
                  </div>
                  <span className="text-gray-500 text-sm">Case Study {currentSlide + 1}</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">{currentStory.title}</h3>
                <p className="text-gray-700 mb-6">
                  {currentStory.description}
                </p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {currentStory.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="text-sm text-gray-600">{achievement}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-medium">{currentStory.company}</span>
                  <span className="text-gray-500 text-sm">{currentStory.sector}</span>
                </div>
              </div>

              {/* Carousel Navigation */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center items-center gap-2 mt-6">
              <div className="flex gap-1">
                {successStories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="ml-4 flex items-center gap-2 text-sm text-gray-600">
                <div className={`w-2 h-2 rounded-full transition-colors ${
                  isAutoAdvancing ? 'bg-green-500' : 'bg-gray-400'
                }`}></div>
                <span>{isAutoAdvancing ? 'Auto-advancing' : 'Paused'}</span>
                <button
                  onClick={toggleAutoAdvancing}
                  className="text-blue-600 hover:underline"
                >
                  {isAutoAdvancing ? 'Pause' : 'Resume'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Our Clients Section */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Clients</h2>
              <p className="text-xl text-gray-600">Trusted by leading life sciences organizations worldwide</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
              {/* Row 1 */}
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center border border-gray-300 rounded px-4">
                  <span className="text-gray-700 font-bold text-sm">SGS</span>
                </div>
                <div className="text-xs text-gray-500">Testing &<br />Certification</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-red-600 font-bold text-sm">FREELINE</span>
                </div>
                <div className="text-xs text-gray-500">Gene Therapy</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center border-2 border-blue-600 rounded px-4">
                  <span className="text-blue-600 font-bold text-sm">TÜV</span>
                </div>
                <div className="text-xs text-gray-500">Testing Services</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-blue-600 font-bold text-sm">TÜV NORD</span>
                </div>
                <div className="text-xs text-gray-500">Certification</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-teal-600 font-bold text-sm">SCARCELL</span>
                </div>
                <div className="text-xs text-gray-500">Therapeutics<br />Cell Therapy</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-red-600 font-bold text-sm">vyaire</span>
                </div>
                <div className="text-xs text-gray-500">Medical Devices</div>
              </div>

              {/* Row 2 */}
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-green-600 text-xl font-bold mr-1">+</span>
                  <span className="text-green-600 font-bold text-sm">ICHOM</span>
                </div>
                <div className="text-xs text-gray-500">Health<br />Outcomes</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-blue-600 font-bold text-sm">AVROBIO</span>
                </div>
                <div className="text-xs text-gray-500">Gene Therapy</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center bg-red-600 rounded px-4">
                  <span className="text-white font-bold text-sm">NSAI</span>
                </div>
                <div className="text-xs text-gray-500">Notified Body</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-gray-800 font-bold text-sm">GYROSCOPE</span>
                </div>
                <div className="text-xs text-gray-500">Therapeutics</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-blue-600 font-bold text-sm">IKA</span>
                </div>
                <div className="text-xs text-gray-500">Laboratory<br />Equipment</div>
              </div>
              <div className="text-center">
                <div className="h-12 mx-auto mb-2 flex items-center justify-center px-4">
                  <span className="text-purple-600 font-bold text-sm">mirus bio</span>
                </div>
                <div className="text-xs text-gray-500">Transfection</div>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-600">
                From venture-backed startups to Fortune 500 companies, we partner with
                organizations at every stage of the life sciences journey.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
          <div className="container mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Whether you&apos;re hiring your next leader or searching for your next opportunity, MDJ is ready to deliver.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" asChild className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-emerald-500 hover:from-emerald-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300">
                <Link href="/contact?type=hiring">
                  Hire Talent <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-blue-500 hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300">
                <Link href="/jobs">
                  Find a Role <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
