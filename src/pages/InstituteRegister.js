import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Building,
  Phone,
  MapPin,
  GraduationCap,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const InstituteRegister = () => {
  const navigate = useNavigate();
  const { registerInstitute, error: authError } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    mobileNumber: "",
    instituteName: "",
    instituteCode: "",
    diseCode: "",
    address: "",
    district: "",
    state: "",
    pincode: "",
    contactPersonName: "",
    contactPersonMobile: "",
    contactPersonEmail: "",
    instituteType: "",
    affiliationBody: "",
    establishmentYear: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const instituteTypes = [
    "Government",
    "Private",
    "Semi-Government",
    "Autonomous",
    "Deemed University",
    "Central University",
    "State University",
  ];

  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Chandigarh",
    "Dadra and Nagar Haveli",
    "Daman and Diu",
    "Lakshadweep",
    "Puducherry",
    "Andaman and Nicobar Islands",
  ];

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.email) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Email is invalid";

      if (!formData.password) newErrors.password = "Password is required";
      else if (formData.password.length < 8)
        newErrors.password = "Password must be at least 8 characters";

      if (!formData.confirmPassword)
        newErrors.confirmPassword = "Please confirm your password";
      else if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Passwords do not match";

      if (!formData.mobileNumber)
        newErrors.mobileNumber = "Mobile number is required";
      else if (!/^\d{10}$/.test(formData.mobileNumber))
        newErrors.mobileNumber = "Mobile number must be 10 digits";
    }

    if (step === 2) {
      if (!formData.instituteName)
        newErrors.instituteName = "Institute name is required";
      if (!formData.instituteCode)
        newErrors.instituteCode = "Institute code is required";
      if (!formData.address) newErrors.address = "Address is required";
      if (!formData.district) newErrors.district = "District is required";
      if (!formData.state) newErrors.state = "State is required";
      if (!formData.pincode) newErrors.pincode = "Pincode is required";
      else if (!/^\d{6}$/.test(formData.pincode))
        newErrors.pincode = "Pincode must be 6 digits";
    }

    if (step === 3) {
      if (!formData.contactPersonName)
        newErrors.contactPersonName = "Contact person name is required";
      if (!formData.contactPersonMobile)
        newErrors.contactPersonMobile = "Contact person mobile is required";
      else if (!/^\d{10}$/.test(formData.contactPersonMobile))
        newErrors.contactPersonMobile = "Mobile number must be 10 digits";
      if (!formData.contactPersonEmail)
        newErrors.contactPersonEmail = "Contact person email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.contactPersonEmail))
        newErrors.contactPersonEmail = "Email is invalid";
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

    setIsLoading(true);

    try {
      await registerInstitute(formData);
      navigate("/dashboard");
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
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
          {step < 3 && (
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

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Account Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={`input-field pl-10 ${
                errors.email ? "border-red-500" : ""
              }`}
              placeholder="Enter email address"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              value={formData.mobileNumber}
              onChange={(e) => handleChange("mobileNumber", e.target.value)}
              className={`input-field pl-10 ${
                errors.mobileNumber ? "border-red-500" : ""
              }`}
              placeholder="Enter mobile number"
            />
          </div>
          {errors.mobileNumber && (
            <p className="mt-1 text-sm text-red-600">{errors.mobileNumber}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className={`input-field pl-10 pr-10 ${
                errors.password ? "border-red-500" : ""
              }`}
              placeholder="Enter password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Password must be at least 8 characters long
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className={`input-field pl-10 pr-10 ${
                errors.confirmPassword ? "border-red-500" : ""
              }`}
              placeholder="Confirm password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">
              {errors.confirmPassword}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Institute Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Institute Name
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={formData.instituteName}
              onChange={(e) => handleChange("instituteName", e.target.value)}
              className={`input-field pl-10 ${
                errors.instituteName ? "border-red-500" : ""
              }`}
              placeholder="Enter institute name"
            />
          </div>
          {errors.instituteName && (
            <p className="mt-1 text-sm text-red-600">{errors.instituteName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Institute Code
          </label>
          <div className="relative">
            <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={formData.instituteCode}
              onChange={(e) => handleChange("instituteCode", e.target.value)}
              className={`input-field pl-10 ${
                errors.instituteCode ? "border-red-500" : ""
              }`}
              placeholder="Enter institute code"
            />
          </div>
          {errors.instituteCode && (
            <p className="mt-1 text-sm text-red-600">{errors.instituteCode}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            DISE Code (Optional)
          </label>
          <input
            type="text"
            value={formData.diseCode}
            onChange={(e) => handleChange("diseCode", e.target.value)}
            className="input-field"
            placeholder="Enter DISE code"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Institute Type
          </label>
          <select
            value={formData.instituteType}
            onChange={(e) => handleChange("instituteType", e.target.value)}
            className="input-field"
          >
            <option value="">Select institute type</option>
            {instituteTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address
        </label>
        <textarea
          value={formData.address}
          onChange={(e) => handleChange("address", e.target.value)}
          className={`input-field ${errors.address ? "border-red-500" : ""}`}
          rows={3}
          placeholder="Enter complete address"
        />
        {errors.address && (
          <p className="mt-1 text-sm text-red-600">{errors.address}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            District
          </label>
          <input
            type="text"
            value={formData.district}
            onChange={(e) => handleChange("district", e.target.value)}
            className={`input-field ${errors.district ? "border-red-500" : ""}`}
            placeholder="Enter district"
          />
          {errors.district && (
            <p className="mt-1 text-sm text-red-600">{errors.district}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>
          <select
            value={formData.state}
            onChange={(e) => handleChange("state", e.target.value)}
            className={`input-field ${errors.state ? "border-red-500" : ""}`}
          >
            <option value="">Select state</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          {errors.state && (
            <p className="mt-1 text-sm text-red-600">{errors.state}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pincode
          </label>
          <input
            type="text"
            value={formData.pincode}
            onChange={(e) => handleChange("pincode", e.target.value)}
            className={`input-field ${errors.pincode ? "border-red-500" : ""}`}
            placeholder="Enter pincode"
          />
          {errors.pincode && (
            <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Affiliation Body (Optional)
          </label>
          <input
            type="text"
            value={formData.affiliationBody}
            onChange={(e) => handleChange("affiliationBody", e.target.value)}
            className="input-field"
            placeholder="Enter affiliation body"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Establishment Year (Optional)
          </label>
          <input
            type="number"
            min="1900"
            max={new Date().getFullYear()}
            value={formData.establishmentYear}
            onChange={(e) => handleChange("establishmentYear", e.target.value)}
            className="input-field"
            placeholder="Enter establishment year"
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Contact Person Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact Person Name
          </label>
          <input
            type="text"
            value={formData.contactPersonName}
            onChange={(e) => handleChange("contactPersonName", e.target.value)}
            className={`input-field ${
              errors.contactPersonName ? "border-red-500" : ""
            }`}
            placeholder="Enter contact person name"
          />
          {errors.contactPersonName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.contactPersonName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact Person Mobile
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              value={formData.contactPersonMobile}
              onChange={(e) =>
                handleChange("contactPersonMobile", e.target.value)
              }
              className={`input-field pl-10 ${
                errors.contactPersonMobile ? "border-red-500" : ""
              }`}
              placeholder="Enter mobile number"
            />
          </div>
          {errors.contactPersonMobile && (
            <p className="mt-1 text-sm text-red-600">
              {errors.contactPersonMobile}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Contact Person Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.contactPersonEmail}
            onChange={(e) => handleChange("contactPersonEmail", e.target.value)}
            className={`input-field pl-10 ${
              errors.contactPersonEmail ? "border-red-500" : ""
            }`}
            placeholder="Enter email address"
          />
        </div>
        {errors.contactPersonEmail && (
          <p className="mt-1 text-sm text-red-600">
            {errors.contactPersonEmail}
          </p>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <CheckCircle className="h-5 w-5 text-blue-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              Registration Process
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Your institute registration will be reviewed by state officers
                and then by ministry officials. You will be notified once your
                registration is approved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Institute Registration
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Register your educational institute to participate in the National
            Scholarship Portal. Complete the form below with accurate
            information.
          </p>
        </div>

        {/* Registration Form */}
        <div className="card">
          {renderStepIndicator()}

          <form onSubmit={handleSubmit}>
            {/* Step Content */}
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}

            {/* Error Display */}
            {authError && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{authError}</p>
              </div>
            )}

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

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary ml-auto"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary ml-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Submitting..." : "Submit Registration"}
                </button>
              )}
            </div>
          </form>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstituteRegister;
