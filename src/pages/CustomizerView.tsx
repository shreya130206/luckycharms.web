import React from 'react';
import { BuildYourOwnCeramic } from '../components/BuildYourOwnCeramic';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CustomizerView: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="py-8 md:py-12 bg-[#FAF6EE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <button
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-2 text-xs font-bold font-mono text-[#555555] hover:text-[#222222] bg-[#FFF8E8] px-4 py-2 rounded-full border border-[#222222] shadow-[2px_2px_0px_#222222]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO HOME</span>
        </button>
      </div>

      <BuildYourOwnCeramic />
    </div>
  );
};
