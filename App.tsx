
import React, { useState, useCallback } from 'react';
import { AdForm } from './components/AdForm';
import { AdDisplay } from './components/AdDisplay';
import { AdInputs } from './types';
import { generateAdCopy } from './services/geminiService';

const App: React.FC = () => {
  const [adContent, setAdContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (inputs: AdInputs) => {
    setIsLoading(true);
    setError(null);
    setAdContent('');
    
    try {
      await generateAdCopy(inputs, (chunk) => {
        setAdContent(prev => prev + chunk);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      {/* Header Section */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">AdGenius <span className="text-blue-600">AI</span></span>
          </div>
          <div className="hidden sm:block text-sm font-medium text-slate-500">
            AI-Powered Marketing Copywriter
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Stop Staring at a <span className="gradient-text">Blank Page</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Fill in the details below and let our AI craft high-converting, professional advertisement copy in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <div className="w-full">
            <AdForm onGenerate={handleGenerate} isLoading={isLoading} />
            
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-700">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <AdDisplay content={adContent} isStreaming={isLoading} />
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "High Conversion",
              desc: "Optimized prompts designed for psychological triggers.",
              icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            },
            {
              title: "Multi-Platform",
              desc: "Specialized formats for Instagram, Facebook, and more.",
              icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
            },
            {
              title: "Human Tones",
              desc: "From professional corporate to fun and quirky vibes.",
              icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon} />
                </svg>
              </div>
              <h3 className="font-bold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-200 py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} AdGenius AI. Powered by Gemini Flash.</p>
      </footer>
    </div>
  );
};

export default App;
