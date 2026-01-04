import React, { useState } from "react";
import {
  Mail,
  Phone,
  MessageSquare,
  Send,
  User,
  BookOpen,
  CheckCircle,
  X,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const courses = [
    "Lok Sewa Preparation",
    "MBA/CMAT Entrance",
    "MBBS/CEE Entrance",
    "IOE Engineering",
    "BBA/BHM Entrance",
    "Banking Preparation",
    "IT & Programming",
    "Diploma Courses",
    "Language Courses",
    "Other",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);

      // Simulate sending to WhatsApp
      const whatsappMessage = `New Enquiry:\nName: ${formData.name}\nPhone: ${formData.phone}\nCourse: ${formData.course}\nMessage: ${formData.message}`;
      const whatsappUrl = `https://wa.me/9779800000000?text=${encodeURIComponent(
        whatsappMessage
      )}`;
      console.log("WhatsApp URL:", whatsappUrl);

      // Simulate sending email
      const mailto = `mailto:info@edunepal.com?subject=Course Enquiry - ${
        formData.course
      }&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage: ${formData.message}`
      )}`;
      console.log("Email URL:", mailto);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-12 text-center">
        <div className="inline-flex h-20 w-20 bg-green-100 rounded-full items-center justify-center mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          Enquiry Submitted Successfully!
        </h3>
        <p className="text-gray-600 mb-8">
          Our team will contact you within 24 hours via WhatsApp and email.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              course: "",
              message: "",
            });
          }}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Form Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
        <h3 className="text-2xl font-bold mb-2">Get Free Career Guidance</h3>
        <p className="text-blue-100">
          Fill the form below and our experts will contact you
        </p>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-1" />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="h-4 w-4 inline mr-1" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="h-4 w-4 inline mr-1" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="98XXXXXXXX"
                />
              </div>
            </div>

            {/* Course Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <BookOpen className="h-4 w-4 inline mr-1" />
                Interested Course
              </label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select a course</option>
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MessageSquare className="h-4 w-4 inline mr-1" />
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tell us about your requirements..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-2xl transition-all flex items-center justify-center"
            >
              <Send className="h-5 w-5 mr-2" />
              Submit Enquiry
            </button>
          </div>
        </form>

        {/* Quick Contact Options */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-4">Quick Contact</h4>
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="https://wa.me/9779800000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
            >
              <SiWhatsapp className="h-5 w-5 mr-2" />
              Chat on WhatsApp
            </a>
            <a
              href="mailto:info@edunepal.com"
              className="flex items-center justify-center p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <Mail className="h-5 w-5 mr-2" />
              Send Email
            </a>
          </div>
        </div>

        {/* Response Time */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            ⚡ <strong>Quick Response:</strong> We typically respond within 30
            minutes during working hours.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnquiryForm;
