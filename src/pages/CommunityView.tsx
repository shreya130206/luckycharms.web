import React, { useState } from 'react';
import { COMMUNITY_CREATIONS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Sparkles, Heart, Upload, Trophy, MessageCircle } from 'lucide-react';

export const CommunityView: React.FC = () => {
  const { triggerConfetti } = useApp();
  const [likesState, setLikesState] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    COMMUNITY_CREATIONS.forEach(c => { initial[c.id] = c.likes; });
    return initial;
  });

  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const toggleLike = (id: string) => {
    if (hasLiked[id]) {
      setLikesState(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setHasLiked(prev => ({ ...prev, [id]: false }));
    } else {
      setLikesState(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setHasLiked(prev => ({ ...prev, [id]: true }));
      triggerConfetti();
    }
  };

  const handleSubmitPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionSuccess(true);
    triggerConfetti();
    setTimeout(() => {
      setShowSubmitModal(false);
      setSubmissionSuccess(false);
    }, 2500);
  };

  return (
    <div className="py-12 md:py-20 bg-[#FFF8E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#78C9D9] text-[#222222] font-mono text-xs font-bold mb-3 border border-[#222222] sticker-shadow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MUDDY SQUAD HALL OF FAME</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-black text-[#222222] tracking-tight">
            THE COMMUNITY.
          </h1>
          <p className="font-hand text-2xl text-[#E94468] font-bold mt-1">
            "Customer masterpieces, wonky creations & studio legends."
          </p>
        </div>

        {/* Monthly Clay Challenge Banner */}
        <div className="bg-[#FAF6EE] p-6 sm:p-8 rounded-[36px_20px_40px_24px] border-3 border-[#222222] shadow-[6px_6px_0px_#222222] mb-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F5C84C] border-2 border-[#222222] flex items-center justify-center text-2xl flex-shrink-0 shadow-[2px_2px_0px_#222222]">
              🏆
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold bg-[#F05A78] text-white px-2.5 py-0.5 rounded-full uppercase">
                AUGUST CHALLENGE
              </span>
              <h3 className="font-serif-display text-xl sm:text-2xl font-black text-[#222222] mt-1">
                "The Most Dramatically Over-Engineered Handle"
              </h3>
              <p className="text-xs text-[#555555]">
                Submit your mug creations. Winner gets ₹5,000 studio credit and a Skutt glaze kit!
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-6 py-3 rounded-full bg-[#222222] text-[#FFF8E8] font-bold text-xs sm:text-sm border-2 border-[#222222] hover:bg-[#F05A78] hover:text-white transition-all shadow-[3px_3px_0px_#F5C84C] flex items-center gap-2 whitespace-nowrap"
          >
            <Upload className="w-4 h-4" />
            <span>SUBMIT YOUR CREATION</span>
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMUNITY_CREATIONS.map((creation) => (
            <div
              key={creation.id}
              className="bg-[#FAF6EE] p-4 rounded-3xl border-3 border-[#222222] shadow-[4px_4px_0px_#222222] flex flex-col justify-between"
            >
              <div>
                <div className={`overflow-hidden aspect-square ${creation.shapeClass} border-2 border-[#222222] mb-3 bg-white relative`}>
                  <img
                    src={creation.image}
                    alt={creation.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-[#FFF8E8] text-[#222222] px-2 py-0.5 rounded-full font-mono text-[10px] font-bold border border-[#222222]">
                    {creation.handle}
                  </div>
                </div>

                <h4 className="font-serif-display text-base font-bold text-[#222222]">
                  {creation.title}
                </h4>

                <p className="font-hand text-base text-[#555555] mt-0.5 leading-snug">
                  "{creation.caption}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#222222]/15 flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] bg-[#FFF8E8] px-2 py-0.5 rounded border border-[#222222]">
                  {creation.workshopAttended || 'Studio Open Hours'}
                </span>

                <button
                  onClick={() => toggleLike(creation.id)}
                  className={`flex items-center gap-1 font-bold text-xs px-2.5 py-1 rounded-full border transition-all ${
                    hasLiked[creation.id]
                      ? 'bg-[#F05A78] text-white border-[#222222]'
                      : 'bg-white text-[#F05A78] border-[#222222] hover:bg-[#FFF8E8]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${hasLiked[creation.id] ? 'fill-white' : 'fill-[#F05A78]'}`} />
                  <span>{likesState[creation.id]}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Submitting Creations */}
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <div
              onClick={() => setShowSubmitModal(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <div className="relative w-full max-w-md bg-[#FFF8E8] rounded-3xl border-3 border-[#222222] shadow-2xl p-6 z-10">
              <h3 className="font-serif-display text-2xl font-black text-[#222222] mb-1">
                SHOW OFF YOUR CREATION
              </h3>
              <p className="font-hand text-xl text-[#E94468] font-bold mb-4">
                "We love seeing where your ceramics live."
              </p>

              {submissionSuccess ? (
                <div className="text-center py-8 space-y-3">
                  <div className="text-5xl animate-bounce">🎉</div>
                  <h4 className="font-serif-display text-xl font-bold text-[#222222]">
                    Submissions Received!
                  </h4>
                  <p className="text-xs text-[#555555]">
                    Our studio curation team will approve and feature it on the Hall of Fame shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitPhoto} className="space-y-4 text-xs">
                  <div>
                    <label className="font-bold block mb-1">Your Name / Instagram Handle</label>
                    <input
                      type="text"
                      required
                      placeholder="@claylover"
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Piece Title / Nickname</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. The Screaming Matchbox"
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Photo Upload (or URL)</label>
                    <input
                      type="text"
                      required
                      placeholder="Paste image link or upload"
                      defaultValue="https://images.openai.com/static-rsc-4/ldaczL-H6IbIHw0jJeE4kBNmE5md4ViO1vfFftixEiiL3m_o_W9iZSH_YjSyFldF7-8G-ZZ3Fw_NnfJARMHyCESMlfVTDF8gOAR9nubpgnQvjY-giXgzuM4dX0Y9hxmGcd7P63nFyIVIoXTvy2i4y8e4mmXhBQh1CpnUa7aOApwufwapTYCZzWbKeKQMgqD-?purpose=fullsize"
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Tell us the story of this piece:</label>
                    <textarea
                      rows={3}
                      placeholder="Was it an accident on the wheel that turned into art?"
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowSubmitModal(false)}
                      className="flex-1 py-2.5 rounded-full border-2 border-[#222222] bg-white font-bold"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-full bg-[#F05A78] text-white border-2 border-[#222222] font-bold shadow-[2px_2px_0px_#222222]"
                    >
                      SUBMIT NOW →
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
