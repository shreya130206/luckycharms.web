import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ShoppingBag, Wand2, RefreshCw, Check } from 'lucide-react';
import { CustomCeramicDesign, Product } from '../types';
import { motion } from 'motion/react';

const SHAPES = [
  { id: 'wavy-mug', name: 'Wavy Mug', basePrice: 1650, icon: '☕️' },
  { id: 'blob-vase', name: 'Blob Vase', basePrice: 2400, icon: '🏺' },
  { id: 'chubby-planter', name: 'Chubby Planter', basePrice: 1950, icon: '🪴' },
  { id: 'sculptural-holder', name: 'Candle Totem', basePrice: 1450, icon: '🕯️' },
  { id: 'cloud-dish', name: 'Cloud Dish', basePrice: 950, icon: '☁️' },
] as const;

const COLORS = [
  { name: 'Bubblegum Pink', hex: '#F05A78', bg: 'bg-[#F05A78]' },
  { name: 'Butter Yellow', hex: '#F5C84C', bg: 'bg-[#F5C84C]' },
  { name: 'Sky Blue', hex: '#78C9D9', bg: 'bg-[#78C9D9]' },
  { name: 'Matcha Green', hex: '#7FBF72', bg: 'bg-[#7FBF72]' },
  { name: 'Lavender Drip', hex: '#D0B3E8', bg: 'bg-[#D0B3E8]' },
  { name: 'Terracotta Splash', hex: '#F39A45', bg: 'bg-[#F39A45]' },
];

const EXPRESSIONS = [
  { id: 'moody', label: 'Moody Pout ಠ_ಠ' },
  { id: 'derpy', label: 'Derpy Smile (•‿•)' },
  { id: 'sleepy', label: 'Sleepy Eyes (－_－)' },
  { id: 'wobbly-wink', label: 'Wobbly Wink (◕‿-)' },
  { id: 'pure-joy', label: 'Pure Joy ٩(◕‿◕)۶' },
  { id: 'none', label: 'Clean Zen Minimal' },
] as const;

const FEATURES = [
  { id: 'wavy-handles', label: 'Wavy Ear Handles (+₹200)', extra: 200 },
  { id: 'mushroom-knob', label: 'Mushroom Cap Finial (+₹250)', extra: 250 },
  { id: 'polka-dots', label: 'Handpainted Polka Dots (+₹150)', extra: 150 },
  { id: 'star-decals', label: 'Tiny Yellow Star Decals (+₹150)', extra: 150 },
  { id: 'none', label: 'Standard Surface (+₹0)', extra: 0 },
] as const;

export const BuildYourOwnCeramic: React.FC = () => {
  const { addToCart, formatPrice, triggerConfetti } = useApp();

  const [design, setDesign] = useState<CustomCeramicDesign>({
    shape: 'wavy-mug',
    colorName: 'Bubblegum Pink',
    colorHex: '#F05A78',
    expression: 'moody',
    feature: 'wavy-handles',
    customText: 'OOF!'
  });

  const selectedShapeObj = SHAPES.find(s => s.id === design.shape) || SHAPES[0];
  const selectedFeatureObj = FEATURES.find(f => f.id === design.feature) || FEATURES[0];
  const totalPrice = selectedShapeObj.basePrice + selectedFeatureObj.extra;

  const handleCreateCustomOrder = () => {
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: `Custom ${selectedShapeObj.name} (${design.colorName})`,
      slug: `custom-${design.shape}`,
      tagline: `Hand-built custom piece stamped with "${design.customText || 'OOF'}"`,
      description: `Custom sculpted ${selectedShapeObj.name} in ${design.colorName} with ${design.expression} expression and ${selectedFeatureObj.label}. Will be thrown, glazed, and fired at our Bengaluru studio in 21 days.`,
      price: totalPrice,
      category: design.shape === 'wavy-mug' ? 'mugs' : design.shape === 'blob-vase' ? 'vases' : 'home-objects',
      images: [
        'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize'
      ],
      thumbnail: 'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize',
      material: 'Custom stoneware with satin glaze',
      dimensions: 'Custom Studio Dimensions',
      careInstructions: 'Dishwasher safe. Handmade with love.',
      stock: 1,
      rating: 5.0,
      reviewsCount: 1,
      badge: 'ONE OF ONE',
      color: design.colorHex,
      moodTag: 'Custom Piece'
    };

    addToCart(customProduct);
    triggerConfetti();
  };

  const handleRandomize = () => {
    const randomShape = SHAPES[Math.floor(Math.random() * SHAPES.length)].id;
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    const randomExp = EXPRESSIONS[Math.floor(Math.random() * EXPRESSIONS.length)].id;
    const randomFeat = FEATURES[Math.floor(Math.random() * FEATURES.length)].id;
    const phrases = ['CHAOS', 'HOT STUFF', 'POTTERY QUEEN', 'MONDAY MOOD', 'OOF!'];
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];

    setDesign({
      shape: randomShape,
      colorName: randomColor.name,
      colorHex: randomColor.hex,
      expression: randomExp,
      feature: randomFeat,
      customText: randomPhrase
    });
    triggerConfetti();
  };

  return (
    <section className="py-16 md:py-24 bg-[#FFF8E8] border-b-3 border-[#222222] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5C84C] text-[#222222] font-mono text-xs font-bold border border-[#222222] mb-3 sticker-shadow">
            <Sparkles className="w-3.5 h-3.5 text-[#F05A78]" />
            <span>INTERACTIVE CLAY LAB</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#222222] tracking-tight">
            BUILD YOUR OWN WEIRD CERAMIC.
          </h2>
          <p className="font-hand text-xl sm:text-2xl text-[#E94468] font-bold mt-1">
            Pick your shape, glaze, expression & stamp text. We sculpt it for real!
          </p>
        </div>

        {/* Builder Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Controls Column */}
          <div className="lg:col-span-6 bg-[#FAF6EE] p-6 sm:p-8 rounded-3xl border-3 border-[#222222] shadow-[6px_6px_0px_#222222] space-y-6">
            
            {/* Step 1: Shape */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#222222] mb-2">
                1. Select Silhouette
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SHAPES.map((shape) => (
                  <button
                    key={shape.id}
                    onClick={() => setDesign({ ...design, shape: shape.id })}
                    className={`p-3 rounded-2xl border-2 border-[#222222] text-left transition-all flex flex-col justify-between ${
                      design.shape === shape.id
                        ? 'bg-[#222222] text-[#FFF8E8] shadow-[2px_2px_0px_#F05A78]'
                        : 'bg-white text-[#222222] hover:bg-[#F5C84C]/30'
                    }`}
                  >
                    <span className="text-xl mb-1">{shape.icon}</span>
                    <span className="text-xs font-bold">{shape.name}</span>
                    <span className="text-[10px] opacity-75 font-mono">{formatPrice(shape.basePrice)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Glaze Color */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#222222] mb-2">
                2. Dip Glaze Color: <span className="font-sans font-bold text-[#F05A78]">{design.colorName}</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {COLORS.map((col) => (
                  <button
                    key={col.name}
                    onClick={() => setDesign({ ...design, colorName: col.name, colorHex: col.hex })}
                    className={`w-9 h-9 rounded-full border-2 border-[#222222] ${col.bg} transition-transform hover:scale-110 flex items-center justify-center ${
                      design.colorName === col.name ? 'ring-3 ring-[#222222] scale-110' : ''
                    }`}
                    title={col.name}
                  >
                    {design.colorName === col.name && (
                      <Check className="w-4 h-4 text-white drop-shadow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Expression */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#222222] mb-2">
                3. Ceramic Facial Expression
              </label>
              <div className="grid grid-cols-2 gap-2">
                {EXPRESSIONS.map((exp) => (
                  <button
                    key={exp.id}
                    onClick={() => setDesign({ ...design, expression: exp.id })}
                    className={`p-2.5 rounded-xl border-2 border-[#222222] text-xs font-bold transition-all text-left ${
                      design.expression === exp.id
                        ? 'bg-[#F05A78] text-white shadow-[2px_2px_0px_#222222]'
                        : 'bg-white text-[#222222] hover:bg-[#FFF8E8]'
                    }`}
                  >
                    {exp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Special Addon */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#222222] mb-2">
                4. Funky Ceramic Details
              </label>
              <div className="space-y-1.5">
                {FEATURES.map((feat) => (
                  <button
                    key={feat.id}
                    onClick={() => setDesign({ ...design, feature: feat.id })}
                    className={`w-full p-2.5 rounded-xl border-2 border-[#222222] text-xs font-bold flex items-center justify-between transition-all ${
                      design.feature === feat.id
                        ? 'bg-[#78C9D9] text-[#222222] shadow-[2px_2px_0px_#222222]'
                        : 'bg-white text-[#222222] hover:bg-[#FFF8E8]'
                    }`}
                  >
                    <span>{feat.label}</span>
                    {feat.extra > 0 && <span className="font-mono">+{formatPrice(feat.extra)}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Custom Stamp Text */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#222222] mb-1.5">
                5. Bottom Hand-Stamped Text / Initials (Max 14 chars)
              </label>
              <input
                type="text"
                maxLength={14}
                value={design.customText}
                onChange={(e) => setDesign({ ...design, customText: e.target.value.toUpperCase() })}
                placeholder="e.g. HOT STUFF, OOF, MAYA"
                className="w-full bg-white px-4 py-2.5 rounded-xl border-2 border-[#222222] text-sm font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#F05A78]"
              />
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={handleRandomize}
                className="px-4 py-2 rounded-full bg-[#FFF8E8] text-[#222222] font-bold text-xs border-2 border-[#222222] hover:bg-[#F5C84C] transition-colors flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Randomize Chaos</span>
              </button>
            </div>

          </div>

          {/* Right Live Preview Canvas */}
          <div className="lg:col-span-6 bg-[#FFF8E8] p-6 sm:p-8 rounded-3xl border-3 border-[#222222] shadow-[6px_6px_0px_#F05A78] flex flex-col justify-between min-h-[520px]">
            
            <div className="flex items-center justify-between border-b-2 border-[#222222] pb-3">
              <span className="text-xs font-mono font-bold tracking-widest text-[#222222]">
                LIVE KILN SIMULATOR
              </span>
              <span className="font-hand text-lg text-[#F05A78] font-bold">
                100% Unique Sculpture
              </span>
            </div>

            {/* SVG / Visual Ceramic Preview */}
            <div className="my-8 flex flex-col items-center justify-center relative py-6">
              
              <motion.div 
                animate={{ 
                  rotate: [0, 1.5, -1.5, 0],
                  y: [0, -4, 0] 
                }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="relative flex items-center justify-center"
              >
                {/* SVG Visual Representation */}
                <svg width="240" height="240" viewBox="0 0 240 240" className="drop-shadow-xl overflow-visible">
                  {/* Outer Wavy Handle if selected */}
                  {design.feature === 'wavy-handles' && (
                    <path
                      d="M 175,70 C 225,85 225,145 175,160 C 205,145 205,85 175,70"
                      fill={design.colorHex}
                      stroke="#222222"
                      strokeWidth="4"
                    />
                  )}

                  {/* Base Ceramic Body */}
                  {design.shape === 'wavy-mug' && (
                    <path
                      d="M 60,60 Q 50,110 55,160 Q 60,195 120,195 Q 180,195 185,160 Q 190,110 180,60 Z"
                      fill={design.colorHex}
                      stroke="#222222"
                      strokeWidth="5"
                    />
                  )}

                  {design.shape === 'blob-vase' && (
                    <path
                      d="M 85,45 Q 60,90 45,130 Q 35,190 120,190 Q 205,190 195,130 Q 180,90 155,45 Z"
                      fill={design.colorHex}
                      stroke="#222222"
                      strokeWidth="5"
                    />
                  )}

                  {design.shape === 'chubby-planter' && (
                    <path
                      d="M 50,75 Q 40,180 120,185 Q 200,180 190,75 Z"
                      fill={design.colorHex}
                      stroke="#222222"
                      strokeWidth="5"
                    />
                  )}

                  {design.shape === 'sculptural-holder' && (
                    <g>
                      <circle cx="120" cy="70" r="30" fill={design.colorHex} stroke="#222222" strokeWidth="4" />
                      <rect x="100" y="95" width="40" height="40" rx="8" fill={design.colorHex} stroke="#222222" strokeWidth="4" />
                      <ellipse cx="120" cy="165" rx="55" ry="25" fill={design.colorHex} stroke="#222222" strokeWidth="4" />
                    </g>
                  )}

                  {design.shape === 'cloud-dish' && (
                    <path
                      d="M 60,130 C 40,110 50,80 80,85 C 95,65 135,60 155,80 C 185,75 200,105 185,130 C 200,155 175,185 145,175 C 120,190 85,180 75,165 C 50,165 45,145 60,130 Z"
                      fill={design.colorHex}
                      stroke="#222222"
                      strokeWidth="5"
                    />
                  )}

                  {/* Polka Dots feature */}
                  {design.feature === 'polka-dots' && (
                    <g fill="#FFF8E8" stroke="#222222" strokeWidth="2">
                      <circle cx="90" cy="90" r="6" />
                      <circle cx="150" cy="95" r="7" />
                      <circle cx="80" cy="140" r="5" />
                      <circle cx="145" cy="145" r="6" />
                      <circle cx="115" cy="160" r="8" />
                    </g>
                  )}

                  {/* Stars feature */}
                  {design.feature === 'star-decals' && (
                    <g fill="#F5C84C" stroke="#222222" strokeWidth="2">
                      <polygon points="90,80 93,88 101,88 95,93 97,101 90,96 83,101 85,93 79,88 87,88" />
                      <polygon points="150,130 152,136 158,136 153,140 155,146 150,142 145,146 147,140 142,136 148,136" />
                    </g>
                  )}

                  {/* Mushroom knob feature */}
                  {design.feature === 'mushroom-knob' && (
                    <g>
                      <path d="M 100,45 Q 120,20 140,45 Z" fill="#E94468" stroke="#222222" strokeWidth="3" />
                      <rect x="115" y="45" width="10" height="15" fill="#FFF8E8" stroke="#222222" strokeWidth="2" />
                    </g>
                  )}

                  {/* Facial Expression Overlays */}
                  {design.expression === 'moody' && (
                    <g stroke="#222222" strokeWidth="3" fill="none">
                      <path d="M 95,105 L 110,110" />
                      <path d="M 145,105 L 130,110" />
                      <circle cx="102" cy="118" r="3" fill="#222222" />
                      <circle cx="138" cy="118" r="3" fill="#222222" />
                      <path d="M 105,142 Q 120,132 135,142" />
                    </g>
                  )}

                  {design.expression === 'derpy' && (
                    <g stroke="#222222" strokeWidth="3" fill="none">
                      <circle cx="98" cy="115" r="4" fill="#222222" />
                      <circle cx="142" cy="115" r="6" fill="#222222" />
                      <path d="M 105,135 Q 120,150 135,135" />
                      <path d="M 120,143 Q 125,153 130,143" fill="#F05A78" />
                    </g>
                  )}

                  {design.expression === 'sleepy' && (
                    <g stroke="#222222" strokeWidth="3" fill="none">
                      <path d="M 95,115 Q 105,122 115,115" />
                      <path d="M 125,115 Q 135,122 145,115" />
                      <path d="M 110,138 L 130,138" />
                    </g>
                  )}

                  {design.expression === 'wobbly-wink' && (
                    <g stroke="#222222" strokeWidth="3" fill="none">
                      <circle cx="98" cy="115" r="4" fill="#222222" />
                      <path d="M 130,115 Q 140,108 150,115" />
                      <path d="M 105,135 Q 120,152 135,135" />
                    </g>
                  )}

                  {design.expression === 'pure-joy' && (
                    <g stroke="#222222" strokeWidth="3" fill="none">
                      <path d="M 92,118 Q 102,108 112,118" />
                      <path d="M 128,118 Q 138,108 148,118" />
                      <path d="M 100,135 Q 120,160 140,135 Z" fill="#E94468" />
                    </g>
                  )}

                  {/* Hand-stamped text at base */}
                  {design.customText && (
                    <text
                      x="120"
                      y="178"
                      textAnchor="middle"
                      fill="#222222"
                      fontSize="10"
                      fontWeight="bold"
                      fontFamily="monospace"
                      letterSpacing="2"
                    >
                      {design.customText}
                    </text>
                  )}
                </svg>

                {/* Floating Tag */}
                <div className="absolute -bottom-3 -right-2 bg-[#F5C84C] text-[#222222] font-hand text-lg font-bold px-3 py-1 rounded-full border-2 border-[#222222] rotate-3 shadow-[2px_2px_0px_#222222]">
                  {selectedShapeObj.name}
                </div>
              </motion.div>

            </div>

            {/* Price Breakdown and Order Button */}
            <div className="pt-4 border-t-2 border-[#222222]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#777777] uppercase block">
                    ESTIMATED PRODUCTION TIME: 21 DAYS
                  </span>
                  <span className="font-mono text-2xl font-black text-[#222222]">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-[#7FBF72] bg-[#7FBF72]/15 px-2.5 py-1 rounded-full border border-[#7FBF72]">
                    Includes Kiln Firing & Glazes
                  </span>
                </div>
              </div>

              <button
                onClick={handleCreateCustomOrder}
                className="w-full py-4 rounded-full bg-[#F05A78] text-white font-bold text-base border-3 border-[#222222] hover:bg-[#E94468] hover:scale-[1.02] active:scale-98 transition-all shadow-[4px_4px_0px_#222222] flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>ORDER THIS CUSTOM CREATION →</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
