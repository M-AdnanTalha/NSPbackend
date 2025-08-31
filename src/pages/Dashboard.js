import React, { useState } from "react";
import {
  User,
  GraduationCap,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Eye,
  Edit,
  Plus,
  TrendingUp,
  Award,
  Calendar,
  DollarSign,
} from "lucide-react";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for dashboard
  const userProfile = {
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91 98765 43210",
    profileImage:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    institution: "Delhi Technological University",
    course: "B.Tech Computer Science",
    year: "3rd Year",
    cgpa: "8.7",
  };

  const applicationStats = {
    total: 5,
    pending: 2,
    approved: 2,
    rejected: 1,
  };

  const recentApplications = [
    {
      id: 1,
      scholarshipName: "Prime Minister's Scholarship Scheme",
      status: "approved",
      amount: "₹50,000",
      appliedDate: "2024-01-15",
      decisionDate: "2024-02-01",
    },
    {
      id: 2,
      scholarshipName: "AICTE Pragati Scholarship",
      status: "pending",
      amount: "₹30,000",
      appliedDate: "2024-01-20",
      decisionDate: null,
    },
    {
      id: 3,
      scholarshipName: "National Merit Scholarship",
      status: "rejected",
      amount: "₹75,000",
      appliedDate: "2024-01-10",
      decisionDate: "2024-01-25",
    },
    {
      id: 4,
      scholarshipName: "State Government Scholarship",
      status: "approved",
      amount: "₹25,000",
      appliedDate: "2024-01-05",
      decisionDate: "2024-01-20",
    },
    {
      id: 5,
      scholarshipName: "Private Foundation Grant",
      status: "pending",
      amount: "₹40,000",
      appliedDate: "2024-01-25",
      decisionDate: null,
    },
  ];

  const availableScholarships = [
    {
      id: 1,
      name: "Merit-based Engineering Scholarship",
      amount: "₹60,000",
      deadline: "2024-03-15",
      category: "Engineering",
      eligibility: "CGPA > 8.0",
    },
    {
      id: 2,
      name: "Women in STEM Scholarship",
      amount: "₹45,000",
      deadline: "2024-03-20",
      category: "STEM",
      eligibility: "Female students in STEM",
    },
    {
      id: 3,
      name: "Rural Development Scholarship",
      amount: "₹35,000",
      deadline: "2024-03-25",
      category: "General",
      eligibility: "Rural area students",
    },
  ];

  const notifications = [
    {
      id: 1,
      type: "success",
      message:
        "Your application for Prime Minister's Scholarship has been approved!",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "info",
      message:
        "New scholarship opportunities available for Computer Science students",
      time: "1 day ago",
    },
    {
      id: 3,
      type: "warning",
      message:
        "Please complete your profile information to apply for more scholarships",
      time: "2 days ago",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "text-green-600 bg-green-100";
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      case "rejected":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "info":
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      case "warning":
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Total Applications
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {applicationStats.total}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {applicationStats.pending}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-gray-900">
                {applicationStats.approved}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Rejected</p>
              <p className="text-2xl font-bold text-gray-900">
                {applicationStats.rejected}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Applications
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentApplications.slice(0, 3).map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-2 rounded-full ${getStatusColor(app.status)}`}
                  >
                    {getStatusIcon(app.status)}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {app.scholarshipName}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Applied: {app.appliedDate}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{app.amount}</p>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      app.status
                    )}`}
                  >
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              View All Applications →
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors">
              <Plus className="w-6 h-6 text-gray-400 mr-2" />
              <span className="font-medium text-gray-700">New Application</span>
            </button>
            <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors">
              <Edit className="w-6 h-6 text-gray-400 mr-2" />
              <span className="font-medium text-gray-700">Update Profile</span>
            </button>
            <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors">
              <Download className="w-6 h-6 text-gray-400 mr-2" />
              <span className="font-medium text-gray-700">
                Download Documents
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className="space-y-6">
      {/* Applications Table */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            All Applications
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Scholarship
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applied Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentApplications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {app.scholarshipName}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{app.amount}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        app.status
                      )}`}
                    >
                      {getStatusIcon(app.status)}
                      <span className="ml-1">
                        {app.status.charAt(0).toUpperCase() +
                          app.status.slice(1)}
                      </span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {app.appliedDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary-600 hover:text-primary-900">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderScholarships = () => (
    <div className="space-y-6">
      {/* Available Scholarships */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Available Scholarships
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            New opportunities you can apply for
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableScholarships.map((scholarship) => (
              <div
                key={scholarship.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">
                    {scholarship.name}
                  </h4>
                  <span className="text-sm text-gray-500">
                    {scholarship.category}
                  </span>
                </div>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="w-4 h-4 mr-2" />
                    {scholarship.amount}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    Deadline: {scholarship.deadline}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="w-4 h-4 mr-2" />
                    {scholarship.eligibility}
                  </div>
                </div>
                <button className="w-full btn-primary">Apply Now</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      {/* Profile Information */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Profile Information
          </h3>
        </div>
        <div className="p-6">
          <div className="flex items-start space-x-6">
            <img
              src={userProfile.profileImage}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={userProfile.name}
                    className="input-field"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={userProfile.email}
                    className="input-field"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={userProfile.phone}
                    className="input-field"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Institution
                  </label>
                  <input
                    type="text"
                    value={userProfile.institution}
                    className="input-field"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course
                  </label>
                  <input
                    type="text"
                    value={userProfile.course}
                    className="input-field"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CGPA
                  </label>
                  <input
                    type="text"
                    value={userProfile.cgpa}
                    className="input-field"
                    readOnly
                  />
                </div>
              </div>
              <div className="mt-6">
                <button className="btn-primary">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      {/* Notifications */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg"
              >
                {getNotificationIcon(notification.type)}
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {notification.time}
                  </p>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              Mark All as Read
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {userProfile.name}! Here's an overview of your
            scholarship applications.
          </p>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <div className="p-6">
                <div className="text-center mb-6">
                  <img
                    src={userProfile.profileImage}
                    alt="Profile"
                    className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                  />
                  <h3 className="font-semibold text-gray-900">
                    {userProfile.name}
                  </h3>
                  <p className="text-sm text-gray-600">{userProfile.course}</p>
                  <p className="text-sm text-gray-600">
                    {userProfile.institution}
                  </p>
                </div>

                <nav className="space-y-2">
                  {[
                    { id: "overview", name: "Overview", icon: TrendingUp },
                    {
                      id: "applications",
                      name: "Applications",
                      icon: FileText,
                    },
                    { id: "scholarships", name: "Scholarships", icon: Award },
                    { id: "profile", name: "Profile", icon: User },
                    {
                      id: "notifications",
                      name: "Notifications",
                      icon: AlertCircle,
                    },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? "bg-primary-100 text-primary-700"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      <span>{tab.name}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === "overview" && renderOverview()}
            {activeTab === "applications" && renderApplications()}
            {activeTab === "scholarships" && renderScholarships()}
            {activeTab === "profile" && renderProfile()}
            {activeTab === "notifications" && renderNotifications()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
