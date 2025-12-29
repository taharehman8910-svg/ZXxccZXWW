
import React from 'react';
import { AdInputs, Platform, Tone } from '../types';

interface AdFormProps {
  onGenerate: (inputs: AdInputs) => void;
  isLoading: boolean;
}

const platforms: Platform[] = ['Instagram', 'Facebook', 'Website', 'Twitter', 'LinkedIn'];
const tones: Tone[] = ['Professional', 'Emotional', 'Fun', 'Urgent', 'Minimalist'];

export const AdForm: React.FC<AdFormProps> = ({ onGenerate, isLoading }) => {
  const [inputs, setInputs] = React.useState<AdInputs>({
    productName: '',
    targetAudience: '',
    platform: 'Instagram',
    tone: 'Professional'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputs.productName.trim() && inputs.targetAudience.trim()) {
      onGenerate(inputs);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Product or Service Name</label>
        <input
          type="text"
          required
          placeholder="e.g. ZenFlow Meditation App"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          value={inputs.productName}
          onChange={(e) => setInputs({ ...inputs, productName: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Target Audience</label>
        <input
          type="text"
          required
          placeholder="e.g. Busy professionals aged 25-40"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          value={inputs.targetAudience}
          onChange={(e) => setInputs({ ...inputs, targetAudience: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Platform</label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            value={inputs.platform}
            onChange={(e) => setInputs({ ...inputs, platform: e.target.value as Platform })}
          >
            {platforms.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Tone</label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            value={inputs.tone}
            onChange={(e) => setInputs({ ...inputs, tone: e.target.value as Tone })}
          >
            {tones.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
          isLoading 
          ? 'bg-slate-400 cursor-not-allowed' 
          : 'bg-gradient-to-r from-blue-600 to-violet-600 shadow-lg hover:shadow-blue-200'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating Magic...
          </div>
        ) : 'Generate Ad Copy'}
      </button>
    </form>
  );
};
