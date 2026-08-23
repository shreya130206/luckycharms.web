import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { WORKSHOPS } from '../data/mockData';
import { HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { Workshop } from '../types';

interface QuizQuestion {
  question: string;
  options: { text: string; trait: 'mug' | 'vase' | 'datenight' | 'paint' }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "What's your ideal weekend mood?",
    options: [
      { text: "A. Sipping iced tea from a sweet handmade mug", trait: 'mug' },
      { text: "B. Arranging fresh spring florals in pastel vases", trait: 'vase' },
      { text: "C. Laughing over drinks & shaping clay with someone special", trait: 'datenight' },
      { text: "D. Painting sweet pastel checkers and zoning out", trait: 'paint' },
    ]
  },
  {
    question: "Your pottery comfort level right now:",
    options: [
      { text: "A. Absolute beginner, but full of enthusiasm", trait: 'mug' },
      { text: "B. I adore quirky shapes and soft pastel colors", trait: 'vase' },
      { text: "C. Looking for a super fun cozy date activity", trait: 'datenight' },
      { text: "D. I just want to glaze and paint pre-fired pieces", trait: 'paint' },
    ]
  },
  {
    question: "What does your room need most?",
    options: [
      { text: "A. A strawberry blush mug with a chunky handle", trait: 'mug' },
      { text: "B. A sunshine yellow sculptural vase", trait: 'vase' },
      { text: "C. Handmade snack bowls we threw on the wheel", trait: 'datenight' },
      { text: "D. A brightly patterned ceramic jewelry dish", trait: 'paint' },
    ]
  }
];

export const WorkshopQuiz: React.FC = () => {
  const { setBookingWorkshop, setIsBookingModalOpen, triggerConfetti } = useApp();
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [recommendedWorkshop, setRecommendedWorkshop] = useState<Workshop | null>(null);

  const handleSelectOption = (trait: 'mug' | 'vase' | 'datenight' | 'paint') => {
    const updated = [...answers, trait];
    setAnswers(updated);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const mugCount = updated.filter(t => t === 'mug').length;
      const vaseCount = updated.filter(t => t === 'vase').length;
      const dateCount = updated.filter(t => t === 'datenight').length;

      let match = WORKSHOPS[0];
      if (dateCount >= 2) match = WORKSHOPS[2];
      else if (vaseCount >= 2) match = WORKSHOPS[1];
      else if (mugCount >= 1) match = WORKSHOPS[0];
      else match = WORKSHOPS[3];

      setRecommendedWorkshop(match);
      triggerConfetti();
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setRecommendedWorkshop(null);
  };

  return (
    <div className="bg-[#FFFBF8] p-6 sm:p-10 md:p-12 rounded-[36px_18px_45px_24px] border-2 border-[#3D2B28] shadow-[5px_5px_0px_#FFAAA6]">
      
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold border border-[#3D2B28] mb-2 shadow-xs">
          <HelpCircle className="w-3.5 h-3.5 text-[#FBE174]" />
          <span>3-QUESTION MATCHMAKER</span>
        </div>
        <h3 className="font-serif-display text-3xl sm:text-4xl font-black text-[#3D2B28]">
          WHICH WORKSHOP ARE YOU?
        </h3>
        <p className="font-hand text-xl text-[#FA7B93] font-bold mt-0.5">
          Find your pottery destiny in under 30 seconds
        </p>
      </div>

      {!recommendedWorkshop ? (
        <div className="max-w-2xl mx-auto bg-[#FFF0F2] p-5 sm:p-7 rounded-3xl border border-[#3D2B28]/25 shadow-[3px_3px_0px_#3D2B28]">
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold text-[#8C6D66] uppercase">
              QUESTION {currentStep + 1} OF {QUIZ_QUESTIONS.length}
            </span>
            <div className="flex gap-1.5">
              {QUIZ_QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full border border-[#3D2B28] ${
                    i <= currentStep ? 'bg-[#FA7B93]' : 'bg-white'
                  }`}
                />
              ))}
            </div>
          </div>

          <h4 className="font-serif-display text-lg sm:text-xl font-bold text-[#3D2B28] mb-5">
            {QUIZ_QUESTIONS[currentStep].question}
          </h4>

          <div className="space-y-2.5">
            {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(option.trait)}
                className="w-full text-left p-3.5 rounded-xl border border-[#3D2B28]/30 bg-white hover:bg-[#F9D342] hover:scale-[1.01] active:scale-98 transition-all font-medium text-xs sm:text-sm text-[#3D2B28] shadow-xs flex items-center justify-between group"
              >
                <span>{option.text}</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>

        </div>
      ) : (
        <div className="max-w-2xl mx-auto bg-[#FFF0F2] p-6 sm:p-8 rounded-3xl border border-[#3D2B28]/25 shadow-[3px_3px_0px_#3D2B28] text-center">
          
          <span className="text-xs font-mono font-bold bg-[#F9D342] text-[#3D2B28] px-3 py-1 rounded-full border border-[#3D2B28] inline-block mb-3">
            YOUR SOULMATE WORKSHOP FOUND!
          </span>

          <h4 className="font-serif-display text-2xl sm:text-3xl font-black text-[#3D2B28] mb-2">
            You belong in "{recommendedWorkshop.name}"
          </h4>

          <p className="font-hand text-2xl text-[#FA7B93] font-bold mb-3">
            "{recommendedWorkshop.tagline}"
          </p>

          <p className="text-xs sm:text-sm text-[#7A635E] max-w-md mx-auto mb-6">
            {recommendedWorkshop.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                setBookingWorkshop(recommendedWorkshop);
                setIsBookingModalOpen(true);
              }}
              className="px-6 py-3 rounded-full bg-[#FA7B93] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 transition-all shadow-[2px_2px_0px_#3D2B28] flex items-center gap-1.5"
            >
              <span>BOOK THIS WORKSHOP →</span>
            </button>

            <button
              onClick={handleReset}
              className="px-4 py-3 rounded-full bg-white text-[#3D2B28] font-bold text-xs sm:text-sm border border-[#3D2B28] hover:bg-[#F9D342] transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
