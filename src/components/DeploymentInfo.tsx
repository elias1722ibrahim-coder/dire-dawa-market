import React from 'react';
import { ExternalLink, Rocket, Globe, ShieldCheck } from 'lucide-react';

export const DeploymentInfo: React.FC = () => {
  return (
    <div className="bg-green-50 border-t border-green-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-green-900 sm:text-4xl">
            Deploy Your Market Website for Free
          </h2>
          <p className="mt-4 text-xl text-green-700">
            Follow these simple steps to go live with a custom domain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Rocket className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">1. Choose Hosting</h3>
            <p className="text-gray-600 mb-4">
              Vercel or Netlify offer free hosting for React apps with automatic builds from GitHub.
            </p>
            <a 
              href="https://vercel.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-green-600 font-medium hover:text-green-700"
            >
              Go to Vercel <ExternalLink className="ml-1" size={16} />
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Globe className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">2. Custom Domain</h3>
            <p className="text-gray-600 mb-4">
              Use a free subdomain like <code className="bg-gray-100 px-1 rounded">yourmarket.vercel.app</code> or connect a domain from Freenom or DuckDNS.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheck className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">3. SSL Included</h3>
            <p className="text-gray-600 mb-4">
              Free platforms provide automatic SSL certificates (HTTPS) for your domain security.
            </p>
          </div>
        </div>

        <div className="mt-12 p-6 bg-green-900 rounded-2xl text-white text-center">
          <h4 className="text-xl font-bold mb-4">Ready to Launch?</h4>
          <p className="mb-6 opacity-90">Check the <code className="bg-green-800 px-2 py-1 rounded">DEPLOYMENT.md</code> file in the project root for technical instructions.</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-white text-green-900 px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-colors"
          >
            Back to Top
          </button>
        </div>
      </div>
    </div>
  );
};