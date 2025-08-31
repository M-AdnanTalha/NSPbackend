import React, { useState } from "react";
import {
  CheckCircle,
  Upload,
  FileText,
  User,
  GraduationCap,
  Award,
} from "lucide-react";

const Apply = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    },
    academicInfo: {
      currentInstitution: "",
      course: "",
      yearOfStudy: "",
      cgpa: "",
      previousInstitution: "",
      achievements: "",
    },
    documents: {
      photo: null,
      idProof: null,
      academicRecords: null,
      incomeCertificate: null,
      casteCertificate: null,
    },
    scholarshipDetails: {
      selectedScholarship: "",
      amount: "",
      purpose: "",
      essay: "",
    },
  });

  const [errors, setErrors] = useState({});

  const scholarshipOptions = [
    { id: 1, name: "Prime Minister's Scholarship Scheme", amount: "₹50,000" },
    { id: 2, name: "AICTE Pragati Scholarship", amount: "₹30,000" },
    { id: 3, name: "National Merit Scholarship", amount: "₹75,000" },
  ];

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));

    // Clear error when user starts typing
    if (errors[`${section}.${field}`]) {
      setErrors((prev) => ({
        ...prev,
        [`${section}.${field}`]: "",
      }));
    }
  };

  const handleFileUpload = (field, file) => {
    setFormData((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [field]: file,
      },
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      const { personalInfo } = formData;
      if (!personalInfo.firstName)
        newErrors["personalInfo.firstName"] = "First name is required";
      if (!personalInfo.lastName)
        newErrors["personalInfo.lastName"] = "Last name is required";
      if (!personalInfo.email)
        newErrors["personalInfo.email"] = "Email is required";
      if (!personalInfo.phone)
        newErrors["personalInfo.phone"] = "Phone is required";
      if (!personalInfo.address)
        newErrors["personalInfo.address"] = "Address is required";
    }

    if (step === 2) {
      const { academicInfo } = formData;
      if (!academicInfo.currentInstitution)
        newErrors["academicInfo.currentInstitution"] =
          "Current institution is required";
      if (!academicInfo.course)
        newErrors["academicInfo.course"] = "Course is required";
      if (!academicInfo.cgpa)
        newErrors["academicInfo.cgpa"] = "CGPA is required";
    }

    if (step === 3) {
      const { documents } = formData;
      if (!documents.photo) newErrors["documents.photo"] = "Photo is required";
      if (!documents.idProof)
        newErrors["documents.idProof"] = "ID proof is required";
      if (!documents.academicRecords)
        newErrors["documents.academicRecords"] =
          "Academic records are required";
    }

    if (step === 4) {
      const { scholarshipDetails } = formData;
      if (!scholarshipDetails.selectedScholarship)
        newErrors["scholarshipDetails.selectedScholarship"] =
          "Please select a scholarship";
      if (!scholarshipDetails.essay)
        newErrors["scholarshipDetails.essay"] = "Essay is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(currentStep)) {
      return;
    }

    // Submit application logic here
    console.log("Application submitted:", formData);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {step < currentStep ? <CheckCircle className="w-5 h-5" /> : step}
          </div>
          {step < 4 && (
            <div
              className={`w-16 h-1 mx-2 ${
                step < currentStep ? "bg-primary-600" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Personal Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name
          </label>
          <input
            type="text"
            value={formData.personalInfo.firstName}
            onChange={(e) =>
              handleChange("personalInfo", "firstName", e.target.value)
            }
            className={`input-field ${
              errors["personalInfo.firstName"] ? "border-red-500" : ""
            }`}
            placeholder="Enter first name"
          />
          {errors["personalInfo.firstName"] && (
            <p className="mt-1 text-sm text-red-600">
              {errors["personalInfo.firstName"]}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name
          </label>
          <input
            type="text"
            value={formData.personalInfo.lastName}
            onChange={(e) =>
              handleChange("personalInfo", "lastName", e.target.value)
            }
            className={`input-field ${
              errors["personalInfo.lastName"] ? "border-red-500" : ""
            }`}
            placeholder="Enter last name"
          />
          {errors["personalInfo.lastName"] && (
            <p className="mt-1 text-sm text-red-600">
              {errors["personalInfo.lastName"]}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            value={formData.personalInfo.email}
            onChange={(e) =>
              handleChange("personalInfo", "email", e.target.value)
            }
            className={`input-field ${
              errors["personalInfo.email"] ? "border-red-500" : ""
            }`}
            placeholder="Enter email address"
          />
          {errors["personalInfo.email"] && (
            <p className="mt-1 text-sm text-red-600">
              {errors["personalInfo.email"]}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone
          </label>
          <input
            type="tel"
            value={formData.personalInfo.phone}
            onChange={(e) =>
              handleChange("personalInfo", "phone", e.target.value)
            }
            className={`input-field ${
              errors["personalInfo.phone"] ? "border-red-500" : ""
            }`}
            placeholder="Enter phone number"
          />
          {errors["personalInfo.phone"] && (
            <p className="mt-1 text-sm text-red-600">
              {errors["personalInfo.phone"]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address
        </label>
        <textarea
          value={formData.personalInfo.address}
          onChange={(e) =>
            handleChange("personalInfo", "address", e.target.value)
          }
          className={`input-field ${
            errors["personalInfo.address"] ? "border-red-500" : ""
          }`}
          rows={3}
          placeholder="Enter your complete address"
        />
        {errors["personalInfo.address"] && (
          <p className="mt-1 text-sm text-red-600">
            {errors["personalInfo.address"]}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City
          </label>
          <input
            type="text"
            value={formData.personalInfo.city}
            onChange={(e) =>
              handleChange("personalInfo", "city", e.target.value)
            }
            className="input-field"
            placeholder="Enter city"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>
          <input
            type="text"
            value={formData.personalInfo.state}
            onChange={(e) =>
              handleChange("personalInfo", "state", e.target.value)
            }
            className="input-field"
            placeholder="Enter state"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pincode
          </label>
          <input
            type="text"
            value={formData.personalInfo.pincode}
            onChange={(e) =>
              handleChange("personalInfo", "pincode", e.target.value)
            }
            className="input-field"
            placeholder="Enter pincode"
          />
        </div>
      </div>
    </div>
  );

  const renderAcademicInfo = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Academic Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Institution
          </label>
          <input
            type="text"
            value={formData.academicInfo.currentInstitution}
            onChange={(e) =>
              handleChange("academicInfo", "currentInstitution", e.target.value)
            }
            className={`input-field ${
              errors["academicInfo.currentInstitution"] ? "border-red-500" : ""
            }`}
            placeholder="Enter institution name"
          />
          {errors["academicInfo.currentInstitution"] && (
            <p className="mt-1 text-sm text-red-600">
              {errors["academicInfo.currentInstitution"]}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Course
          </label>
          <input
            type="text"
            value={formData.academicInfo.course}
            onChange={(e) =>
              handleChange("academicInfo", "course", e.target.value)
            }
            className={`input-field ${
              errors["academicInfo.course"] ? "border-red-500" : ""
            }`}
            placeholder="Enter course name"
          />
          {errors["academicInfo.course"] && (
            <p className="mt-1 text-sm text-red-600">
              {errors["academicInfo.course"]}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Year of Study
          </label>
          <select
            value={formData.academicInfo.yearOfStudy}
            onChange={(e) =>
              handleChange("academicInfo", "yearOfStudy", e.target.value)
            }
            className="input-field"
          >
            <option value="">Select year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            CGPA
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="10"
            value={formData.academicInfo.cgpa}
            onChange={(e) =>
              handleChange("academicInfo", "cgpa", e.target.value)
            }
            className={`input-field ${
              errors["academicInfo.cgpa"] ? "border-red-500" : ""
            }`}
            placeholder="Enter CGPA (0-10)"
          />
          {errors["academicInfo.cgpa"] && (
            <p className="mt-1 text-sm text-red-600">
              {errors["academicInfo.cgpa"]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Academic Achievements
        </label>
        <textarea
          value={formData.academicInfo.achievements}
          onChange={(e) =>
            handleChange("academicInfo", "achievements", e.target.value)
          }
          className="input-field"
          rows={3}
          placeholder="List your academic achievements, awards, and recognitions"
        />
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Required Documents
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profile Photo
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload("photo", e.target.files[0])}
                className="hidden"
                id="photo-upload"
              />
              <label htmlFor="photo-upload" className="cursor-pointer">
                <span className="text-sm text-gray-600">
                  Click to upload photo
                </span>
              </label>
            </div>
            {formData.documents.photo && (
              <p className="text-sm text-green-600 mt-2">
                ✓ {formData.documents.photo.name}
              </p>
            )}
            {errors["documents.photo"] && (
              <p className="mt-1 text-sm text-red-600">
                {errors["documents.photo"]}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ID Proof
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFileUpload("idProof", e.target.files[0])}
                className="hidden"
                id="id-proof-upload"
              />
              <label htmlFor="id-proof-upload" className="cursor-pointer">
                <span className="text-sm text-gray-600">
                  Click to upload ID proof
                </span>
              </label>
            </div>
            {formData.documents.idProof && (
              <p className="text-sm text-green-600 mt-2">
                ✓ {formData.documents.idProof.name}
              </p>
            )}
            {errors["documents.idProof"] && (
              <p className="mt-1 text-sm text-red-600">
                {errors["documents.idProof"]}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Academic Records
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  handleFileUpload("academicRecords", e.target.files[0])
                }
                className="hidden"
                id="academic-records-upload"
              />
              <label
                htmlFor="academic-records-upload"
                className="cursor-pointer"
              >
                <span className="text-sm text-gray-600">
                  Click to upload academic records
                </span>
              </label>
            </div>
            {formData.documents.academicRecords && (
              <p className="text-sm text-green-600 mt-2">
                ✓ {formData.documents.academicRecords.name}
              </p>
            )}
            {errors["documents.academicRecords"] && (
              <p className="mt-1 text-sm text-red-600">
                {errors["documents.academicRecords"]}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Income Certificate (Optional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  handleFileUpload("incomeCertificate", e.target.files[0])
                }
                className="hidden"
                id="income-certificate-upload"
              />
              <label
                htmlFor="income-certificate-upload"
                className="cursor-pointer"
              >
                <span className="text-sm text-gray-600">
                  Click to upload income certificate
                </span>
              </label>
            </div>
            {formData.documents.incomeCertificate && (
              <p className="text-sm text-green-600 mt-2">
                ✓ {formData.documents.incomeCertificate.name}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderScholarshipDetails = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Scholarship Details
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Scholarship
        </label>
        <select
          value={formData.scholarshipDetails.selectedScholarship}
          onChange={(e) =>
            handleChange(
              "scholarshipDetails",
              "selectedScholarship",
              e.target.value
            )
          }
          className={`input-field ${
            errors["scholarshipDetails.selectedScholarship"]
              ? "border-red-500"
              : ""
          }`}
        >
          <option value="">Choose a scholarship</option>
          {scholarshipOptions.map((scholarship) => (
            <option key={scholarship.id} value={scholarship.id}>
              {scholarship.name} - {scholarship.amount}
            </option>
          ))}
        </select>
        {errors["scholarshipDetails.selectedScholarship"] && (
          <p className="mt-1 text-sm text-red-600">
            {errors["scholarshipDetails.selectedScholarship"]}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Purpose of Scholarship
        </label>
        <textarea
          value={formData.scholarshipDetails.purpose}
          onChange={(e) =>
            handleChange("scholarshipDetails", "purpose", e.target.value)
          }
          className="input-field"
          rows={3}
          placeholder="Explain how this scholarship will help you achieve your educational goals"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Personal Essay
        </label>
        <textarea
          value={formData.scholarshipDetails.essay}
          onChange={(e) =>
            handleChange("scholarshipDetails", "essay", e.target.value)
          }
          className={`input-field ${
            errors["scholarshipDetails.essay"] ? "border-red-500" : ""
          }`}
          rows={6}
          placeholder="Write a compelling essay about your background, achievements, and why you deserve this scholarship (500-1000 words)"
        />
        {errors["scholarshipDetails.essay"] && (
          <p className="mt-1 text-sm text-red-600">
            {errors["scholarshipDetails.essay"]}
          </p>
        )}
        <p className="mt-1 text-xs text-gray-500">
          Word count:{" "}
          {
            formData.scholarshipDetails.essay
              .split(" ")
              .filter((word) => word.length > 0).length
          }
          /1000
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Apply for Scholarship
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete your scholarship application by filling out the form below.
            Make sure to provide accurate information and upload all required
            documents.
          </p>
        </div>

        {/* Application Form */}
        <div className="card">
          {renderStepIndicator()}

          <form onSubmit={handleSubmit}>
            {/* Step Content */}
            {currentStep === 1 && renderPersonalInfo()}
            {currentStep === 2 && renderAcademicInfo()}
            {currentStep === 3 && renderDocuments()}
            {currentStep === 4 && renderScholarshipDetails()}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 border-t border-gray-200">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-secondary"
                >
                  Previous
                </button>
              )}

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary ml-auto"
                >
                  Next
                </button>
              ) : (
                <button type="submit" className="btn-primary ml-auto">
                  Submit Application
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Apply;
