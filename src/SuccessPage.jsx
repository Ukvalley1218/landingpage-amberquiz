import React from 'react';
import { CheckCircle2, DollarSign, Building2, Key, FileText, Calendar, Mail, Phone } from 'lucide-react';
import logo from './assets/logo.png';
import { useNavigate } from 'react-router-dom';

const SuccessPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={logo} alt="Logo" className="w-48 h-auto" />
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full p-5">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center leading-tight">
            Assessment Complete!
          </h1>

          {/* Subtitle */}
          <p className="text-gray-600 text-base sm:text-lg text-center mb-8">
            Thank you for completing your private investor assessment. Your responses have been successfully submitted.
          </p>

          {/* Status Card */}
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl p-6 mb-8 border-2 border-yellow-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-yellow-400 rounded-full p-2">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-gray-900 font-bold text-lg">What Happens Next?</h3>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              Our investment team will review your assessment and contact you within <span className="font-bold">24 hours</span> to discuss how AMBER aligns with your investment goals.
            </p>
          </div>

          {/* Investment Highlights */}
          <div className="bg-black rounded-2xl p-6 mb-8">
            <h3 className="text-white font-bold text-lg mb-5 text-center">AMBER Investment Highlights</h3>
            
            <div className="space-y-4">
              {/* Annual Income */}
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-gray-400 text-xs mb-1">Annual Income Potential</p>
                  <p className="text-white font-bold text-base">AED 6M (6% Gross Rental Yield)</p>
                </div>
              </div>

              {/* Asset Type */}
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-gray-400 text-xs mb-1">Asset Type</p>
                  <p className="text-white font-bold text-base">Fully Leased G+8 Tower</p>
                </div>
              </div>

              {/* Ownership */}
              <div className="flex items-start gap-3">
                <Key className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-gray-400 text-xs mb-1">Ownership</p>
                  <p className="text-white font-bold text-base">Freehold Ownership</p>
                </div>
              </div>

              {/* Lease Status */}
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-gray-400 text-xs mb-1">Lease Status</p>
                  <p className="text-white font-bold text-base">100% Occupied</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <h3 className="text-gray-900 font-bold text-base mb-4 text-center">Need Immediate Assistance?</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-yellow-500" />
                <a href="mailto:support@1XL.com" className="hover:text-yellow-600 transition-colors">
                 support@1XL.com
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-3 text-gray-700">
                <Phone className="w-5 h-5 text-yellow-500" />
                <a href="tel:+971 55 055 1234" className="hover:text-yellow-600 transition-colors">
                  +971 55 055 1234
                </a>
              </div>
            </div>
          </div>

          {/* Key Benefits */}
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 mb-8">
            <h3 className="text-white font-bold text-base mb-4">Why Investors Choose AMBER</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Institutional-grade asset with proven track record
                </p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Prime location in Dubai's premium business district
                </p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Professional asset management with quarterly reporting
                </p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2"></div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Diversified tenant mix across corporate sectors
                </p>
              </li>
            </ul>
          </div>

          {/* Action Button */}
          <button
onClick={() => window.location.href = 'https://amber.lp.infra.1xl.com'}            className="w-full cursor-pointer bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold text-base sm:text-lg py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg mb-4"
          >
            Return to Home
          </button>

          {/* Footer Note */}
          <p className="text-gray-500 text-xs text-center leading-relaxed">
            Your information is secure and confidential. We will only use it to provide you with investment information.
          </p>
        </div>

        {/* Bottom Disclaimer */}
        <p className="text-gray-400 text-center text-xs mt-6 max-w-lg mx-auto">
          Investment involves risk. Past performance does not guarantee future results. Please consult with a financial advisor before making investment decisions.
        </p>
      </div>
    </div>
  );
};

export default SuccessPage;