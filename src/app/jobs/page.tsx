"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";
import { Search, MapPin, Clock, Building2, Star } from "lucide-react";

// Job data matching the deployed version exactly
const jobs = [
  {
    id: 1,
    title: "Senior Clinical Writer - Medical Devices",
    company: "Medical Device Consultancy",
    location: "New York, USA",
    type: "Permanent",
    department: "Regulatory & Quality",
    salary: "$110,000 - $130,000",
    posted: "Just posted",
    description: "Lead clinical writing activities for FDA 510(k) and PMA submissions. Develop clinical study protocols, clinical evaluation reports, and regulatory documentation for Class II and Class III medical devices across cardiovascular, orthopedic, and surgical specialties...",
    featured: true,
    tags: ["Medical Device Consultancy", "New York, USA", "Just posted"]
  },
  {
    id: 2,
    title: "Clinical Writer - Medical Devices",
    company: "Global Medical Device Consultancy",
    location: "Munich, Germany",
    type: "Permanent",
    department: "Regulatory & Quality",
    salary: "€70,000 - €90,000 DOE",
    posted: "Just posted",
    description: "Compile Clinical Evaluation Reports (CERs) in accordance with client requirements and EU MDR standards. Support regulatory submissions for innovative medical device technologies across multiple therapeutic areas...",
    featured: true,
    tags: ["Global Medical Device Consultancy", "Munich, Germany", "Just posted"]
  },
  {
    id: 3,
    title: "Principal Clinical Data Manager",
    company: "Global Pharmaceutical Company",
    location: "Frankfurt, Germany",
    type: "Permanent",
    department: "Regulatory & Quality",
    salary: "€85,000 - €110,000",
    posted: "Just posted",
    description: "Lead clinical data management activities for Phase III oncology trials. Oversee data integrity, database design, and regulatory submissions for novel immunotherapy programs...",
    featured: true,
    tags: ["Global Pharmaceutical Company", "Frankfurt, Germany", "Just posted"]
  },
  {
    id: 4,
    title: "Senior Regulatory Affairs Manager",
    company: "Leading Medical Device Company",
    location: "London, UK",
    type: "Permanent",
    department: "Regulatory & Quality",
    salary: "£60,000 - £80,000",
    posted: "2 days ago",
    description: "Lead regulatory strategy for Class II medical devices through EU MDR compliance...",
    featured: true,
    tags: ["Leading Medical Device Company", "London, UK", "2 days ago"]
  },
  {
    id: 5,
    title: "Cell Therapy Process Development Scientist",
    company: "Gene Therapy Biotech",
    location: "Cambridge, UK",
    type: "Permanent",
    department: "Gene & Cell Therapy",
    salary: "£55,000 - £75,000",
    posted: "1 day ago",
    description: "Drive manufacturing process development for autologous CAR-T cell therapies...",
    featured: true,
    tags: ["Gene Therapy Biotech", "Cambridge, UK", "1 day ago"]
  },
  {
    id: 6,
    title: "Clinical Research Associate - Cardiovascular",
    company: "Global MedTech Leader",
    location: "Amsterdam, Netherlands",
    type: "Contract",
    department: "Cardiovascular",
    salary: "€450 per day",
    posted: "3 days ago",
    description: "Lead clinical trials for innovative heart valve technology...",
    featured: false,
    tags: ["Global MedTech Leader", "Amsterdam, Netherlands", "3 days ago"]
  },
  {
    id: 7,
    title: "Oncology Clinical Development Director",
    company: "Big Pharma",
    location: "Basel, Switzerland",
    type: "Permanent",
    department: "Oncology Therapeutics",
    salary: "CHF 130,000 - CHF 160,000",
    posted: "5 days ago",
    description: "Lead global clinical development strategy for novel immunooncology pipeline...",
    featured: true,
    tags: ["Big Pharma", "Basel, Switzerland", "5 days ago"]
  },
  {
    id: 8,
    title: "Biomarker Strategy Manager",
    company: "Precision Medicine Startup",
    location: "Berlin, Germany",
    type: "Permanent",
    department: "Biomarkers & Diagnostics",
    salary: "€70,000 - €90,000",
    posted: "4 days ago",
    description: "Develop companion diagnostic strategy for targeted cancer therapeutics...",
    featured: false,
    tags: ["Precision Medicine Startup", "Berlin, Germany", "4 days ago"]
  },
  {
    id: 9,
    title: "Vaccine Manufacturing Science Director",
    company: "Global Vaccine Company",
    location: "Dublin, Ireland",
    type: "Permanent",
    department: "Vaccines & Immunotherapy",
    salary: "€90,000 - €120,000",
    posted: "1 week ago",
    description: "Lead manufacturing science for novel mRNA vaccine platform...",
    featured: false,
    tags: ["Global Vaccine Company", "Dublin, Ireland", "1 week ago"]
  },
  {
    id: 10,
    title: "Rare Disease Clinical Affairs Manager",
    company: "Orphan Drug Specialist",
    location: "Paris, France",
    type: "Permanent",
    department: "Rare Diseases",
    salary: "€65,000 - €85,000",
    posted: "6 days ago",
    description: "Manage global clinical strategy for pediatric rare disease program...",
    featured: false,
    tags: ["Orphan Drug Specialist", "Paris, France", "6 days ago"]
  },
  {
    id: 11,
    title: "CNS Translational Medicine Director",
    company: "Neuroscience Biotech",
    location: "Copenhagen, Denmark",
    type: "Permanent",
    department: "CNS & Neurodegeneration",
    salary: "DKK 750,000 - DKK 950,000",
    posted: "2 days ago",
    description: "Lead translational research for Alzheimer's disease therapeutics...",
    featured: true,
    tags: ["Neuroscience Biotech", "Copenhagen, Denmark", "2 days ago"]
  },
  {
    id: 12,
    title: "Digital Health Software Engineer",
    company: "HealthTech Scale-up",
    location: "Remote (EU)",
    type: "Permanent",
    department: "Digital Health",
    salary: "€70,000 - €90,000",
    posted: "1 day ago",
    description: "Develop FDA-compliant SaMD solutions for chronic disease management...",
    featured: false,
    tags: ["HealthTech Scale-up", "Remote (EU)", "1 day ago"]
  },
  {
    id: 13,
    title: "Quality Systems Specialist",
    company: "European Notified Body",
    location: "Milan, Italy",
    type: "Contract",
    department: "Regulatory & Quality",
    salary: "€500 per day",
    posted: "1 week ago",
    description: "Support ISO 13485 auditing and quality management system implementation...",
    featured: false,
    tags: ["European Notified Body", "Milan, Italy", "1 week ago"]
  }
];

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all-locations");
  const [jobTypeFilter, setJobTypeFilter] = useState("all-types");
  const [disciplineFilter, setDisciplineFilter] = useState("all-disciplines");

  // Filter jobs based on search and filters
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = locationFilter === "all-locations" ||
                           job.location.toLowerCase().includes(locationFilter.toLowerCase());

    const matchesJobType = jobTypeFilter === "all-types" || job.type === jobTypeFilter;

    const matchesDiscipline = disciplineFilter === "all-disciplines" ||
                             job.department === disciplineFilter;

    return matchesSearch && matchesLocation && matchesJobType && matchesDiscipline;
  });

  return (
    <>
      <Header />

      <main className="bg-gray-50 min-h-screen">
        {/* Hero Section */}
        <div className="bg-white">
          <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Find Your Perfect
              <br />
              <span className="text-blue-600">Life Sciences Role</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Explore exciting opportunities in biotech, pharma, and medical device companies across Europe and beyond. From gene therapy to regulatory affairs, find roles that match your expertise.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search jobs, companies, or keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Location Filter */}
              <div>
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-locations">Location</SelectItem>
                    <SelectItem value="london">London</SelectItem>
                    <SelectItem value="berlin">Berlin</SelectItem>
                    <SelectItem value="boston">Boston</SelectItem>
                    <SelectItem value="cambridge">Cambridge</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Job Type Filter */}
              <div>
                <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Job Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">Job Type</SelectItem>
                    <SelectItem value="Permanent">Permanent</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Temporary">Temporary</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Discipline Filter */}
              <div>
                <Select value={disciplineFilter} onValueChange={setDisciplineFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Discipline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-disciplines">All Disciplines</SelectItem>
                    <SelectItem value="Regulatory & Quality">Regulatory & Quality</SelectItem>
                    <SelectItem value="Clinical Research">Clinical Research</SelectItem>
                    <SelectItem value="Gene & Cell Therapy">Gene & Cell Therapy</SelectItem>
                    <SelectItem value="Cardiovascular">Cardiovascular</SelectItem>
                    <SelectItem value="Oncology Therapeutics">Oncology Therapeutics</SelectItem>
                    <SelectItem value="Digital Health">Digital Health</SelectItem>
                    <SelectItem value="Rare Diseases">Rare Diseases</SelectItem>
                    <SelectItem value="Medical Writing">Medical Writing</SelectItem>
                    <SelectItem value="Biostatistics">Biostatistics</SelectItem>
                    <SelectItem value="Drug Safety">Drug Safety/Pharmacovigilance</SelectItem>
                    <SelectItem value="Manufacturing & CMC">Manufacturing & CMC</SelectItem>
                    <SelectItem value="Product Development">Product Development</SelectItem>
                    <SelectItem value="Medical Affairs">Medical Affairs</SelectItem>
                    <SelectItem value="Business Development">Business Development</SelectItem>
                    <SelectItem value="Testing & Certification">Testing & Certification</SelectItem>
                    <SelectItem value="Notified Body Services">Notified Body Services</SelectItem>
                    <SelectItem value="Conformity Assessment">Conformity Assessment</SelectItem>
                    <SelectItem value="Product Compliance">Product Compliance</SelectItem>
                    <SelectItem value="Technical Documentation">Technical Documentation</SelectItem>
                    <SelectItem value="Risk Management">Risk Management</SelectItem>
                    <SelectItem value="Standards Development">Standards Development</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Results Count and Advanced Filters */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              {filteredJobs.length} jobs found
            </p>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              <Star className="h-4 w-4" />
              Advanced Filters
            </button>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                      {job.featured && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                          ⭐ Featured
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.posted}
                      </span>
                    </div>

                    <div className="mb-3">
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded font-medium">
                        {job.department}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4 line-clamp-2">{job.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Button className="bg-gray-900 hover:bg-gray-800 text-white">
                          Apply Now →
                        </Button>
                        <Button variant="outline" className="border-gray-300">
                          Save Job
                        </Button>
                      </div>
                      <Button variant="link" className="text-blue-600 p-0">
                        View Full Details
                      </Button>
                    </div>
                  </div>

                  <div className="text-right ml-6">
                    <div className="text-lg font-semibold text-gray-900 mb-1">
                      {job.salary}
                    </div>
                    <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded">
                      {job.type}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Jobs */}
          <div className="text-center mt-8">
            <Button variant="outline" className="bg-white border-gray-300">
              Load More Jobs
            </Button>
          </div>

          <div className="text-center mt-4 text-sm text-gray-500">
            Showing {filteredJobs.length} of {filteredJobs.length} jobs
          </div>

          {/* Never Miss the Perfect Opportunity */}
          <div className="mt-16 bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5 0 1.93-1.57 3.5-3.5 3.5s-3.5-1.57-3.5-3.5C8.5 7.57 10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
                </svg>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Never Miss the Perfect Opportunity
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Set up job alerts and be the first to know about new Life Sciences roles that match your criteria
            </p>

            <div className="max-w-md mx-auto space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Create Job Alert</h3>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select discipline" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="regulatory">Regulatory & Quality</SelectItem>
                  <SelectItem value="clinical">Clinical Research</SelectItem>
                  <SelectItem value="gene-therapy">Gene & Cell Therapy</SelectItem>
                  <SelectItem value="cardiovascular">Cardiovascular</SelectItem>
                  <SelectItem value="oncology">Oncology Therapeutics</SelectItem>
                  <SelectItem value="digital-health">Digital Health</SelectItem>
                  <SelectItem value="rare-diseases">Rare Diseases</SelectItem>
                  <SelectItem value="medical-writing">Medical Writing</SelectItem>
                  <SelectItem value="biostatistics">Biostatistics</SelectItem>
                  <SelectItem value="drug-safety">Drug Safety/Pharmacovigilance</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing & CMC</SelectItem>
                  <SelectItem value="product-development">Product Development</SelectItem>
                  <SelectItem value="medical-affairs">Medical Affairs</SelectItem>
                  <SelectItem value="business-development">Business Development</SelectItem>
                  <SelectItem value="testing-certification">Testing & Certification</SelectItem>
                  <SelectItem value="notified-body">Notified Body Services</SelectItem>
                  <SelectItem value="conformity-assessment">Conformity Assessment</SelectItem>
                  <SelectItem value="product-compliance">Product Compliance</SelectItem>
                  <SelectItem value="technical-documentation">Technical Documentation</SelectItem>
                  <SelectItem value="risk-management">Risk Management</SelectItem>
                  <SelectItem value="standards-development">Standards Development</SelectItem>
                </SelectContent>
              </Select>
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white">
                Create Alert
              </Button>
            </div>
          </div>

          {/* Not Finding the Right Role Section */}
          <div className="mt-16 bg-blue-600 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Not Finding the Right Role?</h2>
            <p className="text-xl mb-8 opacity-90">
              Register with us and let our specialist recruiters help you find the perfect Life Sciences opportunity that matches your skills and career goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" asChild className="bg-white text-blue-600 border-white hover:bg-gray-50">
                <Link href="/contact">Register with Us</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-white border-white hover:bg-white hover:text-blue-600">
                <Link href="/contact">Speak to a Recruiter</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
