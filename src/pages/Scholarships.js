import React, { useState } from "react";
import {
  Search,
  Filter,
  MapPin,
  GraduationCap,
  Calendar,
  DollarSign,
  BookOpen,
} from "lucide-react";

const Scholarships = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const categories = [
    "all",
    "engineering",
    "medical",
    "arts",
    "commerce",
    "science",
    "law",
    "agriculture",
  ];

  const levels = ["all", "undergraduate", "postgraduate", "phd", "diploma"];

  const scholarships = [
    {
      id: 1,
      title: "Prime Minister's Scholarship Scheme",
      category: "engineering",
      level: "undergraduate",
      amount: "₹50,000",
      deadline: "2024-06-30",
      location: "Pan India",
      description:
        "Full scholarship for meritorious students pursuing engineering courses.",
      eligibility: "Class 12 with 80% marks, family income < ₹8 lakhs",
      organization: "Ministry of Education",
    },
    {
      id: 2,
      title: "AICTE Pragati Scholarship",
      category: "engineering",
      level: "undergraduate",
      amount: "₹30,000",
      deadline: "2024-07-15",
      location: "Pan India",
      description:
        "Scholarship for girl students pursuing technical education.",
      eligibility: "Girl students, Class 12 with 60% marks",
      organization: "AICTE",
    },
    {
      id: 3,
      title: "National Merit Scholarship",
      category: "science",
      level: "postgraduate",
      amount: "₹75,000",
      deadline: "2024-08-20",
      location: "Pan India",
      description: "Merit-based scholarship for science students.",
      eligibility: "Graduation with 75% marks, research proposal",
      organization: "CSIR",
    },
    {
      id: 4,
      title: "State Government Scholarship",
      category: "arts",
      level: "undergraduate",
      amount: "₹25,000",
      deadline: "2024-06-15",
      location: "Delhi",
      description: "State-sponsored scholarship for arts students.",
      eligibility: "Delhi resident, Class 12 with 70% marks",
      organization: "Delhi Government",
    },
    {
      id: 5,
      title: "Corporate Scholarship Program",
      category: "commerce",
      level: "postgraduate",
      amount: "₹1,00,000",
      deadline: "2024-07-30",
      location: "Mumbai",
      description: "Corporate scholarship for MBA students.",
      eligibility: "Graduation with 65% marks, CAT score > 80 percentile",
      organization: "Tata Group",
    },
    {
      id: 6,
      title: "International Exchange Scholarship",
      category: "all",
      level: "undergraduate",
      amount: "₹2,00,000",
      deadline: "2024-09-15",
      location: "International",
      description: "Study abroad opportunity for outstanding students.",
      eligibility: "Class 12 with 85% marks, English proficiency",
      organization: "Ministry of External Affairs",
    },
  ];

  const filteredScholarships = scholarships.filter((scholarship) => {
    const matchesSearch =
      scholarship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scholarship.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || scholarship.category === selectedCategory;
    const matchesLevel =
      selectedLevel === "all" || scholarship.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getDaysRemaining = (dateString) => {
    const today = new Date();
    const deadline = new Date(dateString);
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Available Scholarships
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover and apply for scholarships that match your academic profile
            and career goals
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search scholarships..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all"
                      ? "All Categories"
                      : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="input-field"
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level === "all"
                      ? "All Levels"
                      : level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredScholarships.length} scholarship
            {filteredScholarships.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Scholarships Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredScholarships.map((scholarship) => {
            const daysRemaining = getDaysRemaining(scholarship.deadline);
            const isUrgent = daysRemaining <= 7;

            return (
              <div
                key={scholarship.id}
                className="card hover:shadow-xl transition-shadow duration-300"
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {scholarship.title}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <GraduationCap className="w-4 h-4 mr-1" />
                      <span className="capitalize">{scholarship.level}</span>
                      <span className="mx-2">•</span>
                      <span className="capitalize">{scholarship.category}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">
                      {scholarship.amount}
                    </div>
                    <div className="text-sm text-gray-500">per year</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-4">{scholarship.description}</p>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{scholarship.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{formatDate(scholarship.deadline)}</span>
                  </div>
                </div>

                {/* Eligibility */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">
                    Eligibility:
                  </h4>
                  <p className="text-sm text-gray-600">
                    {scholarship.eligibility}
                  </p>
                </div>

                {/* Organization */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">
                    Organization:
                  </h4>
                  <p className="text-sm text-gray-600">
                    {scholarship.organization}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        isUrgent
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {isUrgent ? "Urgent" : `${daysRemaining} days left`}
                    </span>
                  </div>
                  <button className="btn-primary">Apply Now</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredScholarships.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No scholarships found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find more
              scholarships.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scholarships;
