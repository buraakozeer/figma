import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Textarea } from './components/ui/textarea';
import { ChevronLeft, Send, Hotel, Sparkles, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import memorialLogo from 'figma:asset/5777ee2afc85e73c888dddbf992851d60ee2b78d.png';
import hospitalNight from 'figma:asset/0bd5ab645234ab00d36018f6bda254cb47c795cf.png';
import hospitalBuilding from 'figma:asset/791e25930e57e20f3acef8579c91a832e330358d.png';

interface Category {
  id: string;
  name: string;
  color: string;   // Tailwind text color class (opsiyonel)
  bgColor: string; // Tailwind bg color class (opsiyonel)
  subcategories: string[];
}

const categoryIcon: Record<string, React.ReactNode> = {
  'room-comfort': <Hotel className="w-8 h-8" />,
  'cleaning': <Sparkles className="w-8 h-8" />,
  'medical-support': <Activity className="w-8 h-8" />
};

const categories: Category[] = [
  {
    id: 'room-comfort',
    name: 'Oda Konforu ve Temizlik',
    color: 'text-white',
    bgColor: 'bg-orange-500',
    subcategories: [
      'Servis Seti',
      'Hijyen Malzemeleri',
      'Hasta Yatağı',
      'Refakatçi Yatağı',
      'Gürültü – Ses',
      'Oda Ekipman',
      'Diğer'
    ]
  },
  {
    id: 'cleaning',
    name: 'Temizlik',
    color: 'text-white',
    bgColor: 'bg-teal-600',
    subcategories: [
      'Oda Temizliği',
      'Banyo – Tuvalet Temizliği',
      'Çöplerin Alınması',
      'Çarşaf – Havlu Değişimi',
      'Yemek bulaşıklarının alınması',
      'Diğer'
    ]
  },
  {
    id: 'medical-support',
    name: 'Tıbbi Destek',
    color: 'text-white',
    bgColor: 'bg-slate-700',
    subcategories: [
      'Hemşirem ile görüşmek istiyorum.'
    ]
  }
];

function MobileApp() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSuggestionForm, setShowSuggestionForm] = useState(false);
  const [showCancelForm, setShowCancelForm] = useState(false);
  const [suggestionText, setSuggestionText] = useState<string>('');
  const [cancelReason, setCancelReason] = useState<string>('');
  const [selectedCancelCategory, setSelectedCancelCategory] = useState<string>('');
  const [clickedCategoryId, setClickedCategoryId] = useState<string | null>(null);

  const handleCategorySelect = (category: Category) => {
    // Animasyonlu kategoriler için animasyon tetikle
    if (category.id === 'medical-support' || category.id === 'cleaning' || category.id === 'room-comfort') {
      setClickedCategoryId(category.id);
      // Animasyon tamamlandıktan sonra kategori seçimini yap
      setTimeout(() => {
        setSelectedCategory(category);
        setSelectedSubcategory('');
        setClickedCategoryId(null);
      }, 600);
    } else {
      setSelectedCategory(category);
      setSelectedSubcategory('');
    }
  };

  const handleBack = () => {
    if (showSuggestionForm) {
      setShowSuggestionForm(false);
      setSuggestionText('');
    } else if (showCancelForm) {
      setShowCancelForm(false);
      setCancelReason('');
      setSelectedCancelCategory('');
    } else if (selectedSubcategory) {
      setSelectedSubcategory('');
    } else if (selectedCategory) {
      setSelectedCategory(null);
    }
  };

  const handleSubmit = () => {
    if (selectedCategory && selectedSubcategory) {
      setIsSubmitted(true);
      // TODO: burada gerçek API çağrısı yapabilirsin
      setTimeout(() => {
        setIsSubmitted(false);
        setSelectedCategory(null);
        setSelectedSubcategory('');
        setNotes('');
      }, 2000);
    }
  };

  const handleSuggestionSubmit = () => {
    if (suggestionText.trim()) {
      setIsSubmitted(true);
      // TODO: burada gerçek API çağrısı yapabilirsin
      setTimeout(() => {
        setIsSubmitted(false);
        setShowSuggestionForm(false);
        setSuggestionText('');
      }, 2000);
    }
  };

  const handleCancelSubmit = () => {
    if (selectedCancelCategory && cancelReason.trim()) {
      setIsSubmitted(true);
      // TODO: burada gerçek API çağrısı yapabilirsin
      setTimeout(() => {
        setIsSubmitted(false);
        setShowCancelForm(false);
        setCancelReason('');
        setSelectedCancelCategory('');
      }, 2000);
    }
  };

  const canSubmit = selectedCategory && selectedSubcategory;

  return (
    <div 
      className="h-full flex flex-col relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)), url(${hospitalBuilding})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-center border-b">
        <img src={memorialLogo} alt="Memorial Hospital" className="h-8 w-auto" />
      </div>

      {/* Navigation */}
      {(selectedCategory || selectedSubcategory || showSuggestionForm || showCancelForm) && (
        <div className="bg-white p-4 border-b">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="flex items-center space-x-2 p-0 h-auto [&>svg]:!size-6"
          >
            <ChevronLeft strokeWidth={2.5} />
            <span className="text-base font-medium">Geri</span>
          </Button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isSubmitted ? (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Send className="w-8 h-8 text-[#8B0000]" />
            </div>
            <h2 className="text-[#8B0000] text-center text-xl font-semibold">
              Talebiniz başarıyla gönderildi!
            </h2>
            <p className="text-gray-600 text-center text-base">
              En kısa sürede ilgilenilecektir.
            </p>
          </div>
        ) : showSuggestionForm ? (
          /* Suggestion Form */
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold text-gray-800">Öneri / Yorum</h2>
              <p className="text-base text-gray-600">Görüşlerinizi bizimle paylaşın</p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="suggestion" className="block mb-2">
                  Öneri / Yorum
                </label>
                <Textarea
                  id="suggestion"
                  placeholder="Önerilerinizi veya yorumlarınızı buraya yazabilirsiniz..."
                  value={suggestionText}
                  onChange={(e) => setSuggestionText(e.target.value)}
                  rows={6}
                  className="w-full"
                />
              </div>

              <Button
                onClick={handleSuggestionSubmit}
                disabled={!suggestionText.trim()}
                className="w-full bg-[#8B0000] hover:bg-[#7B0000] text-white [&>svg]:!size-5"
                size="lg"
              >
                <Send strokeWidth={2.5} />
                <span>Gönder</span>
              </Button>
            </div>
          </div>
        ) : showCancelForm ? (
          /* Cancel Request Form */
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold text-gray-800">Talep İptal</h2>
              <p className="text-base text-gray-600">Hangi talebi iptal etmek istiyorsunuz?</p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="cancel-category" className="block mb-2">
                  İptal Edilecek Talep Kategorisi
                </label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <Card
                      key={category.id}
                      className={`cursor-pointer transition-all ${
                        selectedCancelCategory === category.name
                          ? 'ring-2 ring-[#8B0000] bg-red-50'
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedCancelCategory(category.name)}
                    >
                      <CardContent className="p-3">
                        <p className="font-medium text-gray-800">{category.name}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="cancel-reason" className="block mb-2">
                  İptal Nedeni
                </label>
                <Textarea
                  id="cancel-reason"
                  placeholder="İptal nedeninizi açıklayabilirsiniz..."
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  rows={4}
                  className="w-full"
                />
              </div>

              <Button
                onClick={handleCancelSubmit}
                disabled={!selectedCancelCategory || !cancelReason.trim()}
                className="w-full bg-[#8B0000] hover:bg-[#7B0000] text-white [&>svg]:!size-5"
                size="lg"
              >
                <Send strokeWidth={2.5} />
                <span>İptal Talebini Gönder</span>
              </Button>
            </div>
          </div>
        ) : !selectedCategory ? (
          /* Main Categories */
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-2xl font-semibold text-gray-800">Hasta Talep Sistemi</h1>
              <p className="text-base text-gray-600">Lütfen ihtiyacınıza uygun kategoriyi seçin</p>
            </div>

            <div className="relative w-80 h-80 mx-auto">
              {/* --- GÜNCELLENEN TEKER --- */}
              <svg width="320" height="320" viewBox="0 0 320 320" className="drop-shadow-lg">
                <circle cx="160" cy="160" r="150" fill="white" stroke="#e5e7eb" strokeWidth="2" />
                {(() => {
                  const cx = 160, cy = 160, R = 140;
                  const segs = [
                    { idx: 0, start:   0, end: 120 },
                    { idx: 1, start: 120, end: 240 },
                    { idx: 2, start: 240, end: 360 },
                  ];
                  const toRad = (deg: number) => (Math.PI / 180) * deg;
                  const polar = (r: number, deg: number) => ({
                    x: cx + r * Math.cos(toRad(deg - 90)),
                    y: cy + r * Math.sin(toRad(deg - 90)),
                  });
                  const arcPath = (startDeg: number, endDeg: number) => {
                    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
                    const p2 = polar(R, startDeg);
                    const p3 = polar(R, endDeg);
                    return `
                      M ${cx} ${cy}
                      L ${p2.x} ${p2.y}
                      A ${R} ${R} 0 ${largeArc} 1 ${p3.x} ${p3.y}
                      Z
                    `;
                  };
                  const labelPoint = (startDeg: number, endDeg: number) => {
                    const mid = (startDeg + endDeg) / 2;
                    return polar(R * 0.65, mid);
                  };
                  return (
                    <>
                      {segs.map(({ idx, start, end }) => {
                        const fill = idx === 0 ? '#8B0000' : idx === 1 ? '#B22222' : '#DC143C';
                        const label = categories[idx].name;
                        const onClick = () => handleCategorySelect(categories[idx]);
                        const onKeyDown: React.KeyboardEventHandler<SVGPathElement> = (e) => {
                          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); }
                        };

                        // --- YENİ: etiket için iç yay (metin yolu) ---
                        // Temizlik kategorisi için özel konum ayarı
                        const rLabel = categories[idx].id === 'cleaning' ? 95 : 110; // etiketi merkeze değil, yay üzerine taşı
                        const toRad = (d: number) => (Math.PI/180)*d;
                        const polar = (r: number, deg: number) => ({
                          x: 160 + r * Math.cos(toRad(deg - 90)),
                          y: 160 + r * Math.sin(toRad(deg - 90)),
                        });
                        const arcForLabel = (s: number, e: number) => {
                          const mid = (s + e) / 2;
                          const needsFlip = mid > 90 && mid < 270; // alt yarımda ise yolu ters çiz
                          const largeArc = Math.abs(e - s) > 180 ? 1 : 0;

                          // yolu ters çizeceksek başlangıç ve bitişi yer değiştir + sweep=0
                          const startDeg = needsFlip ? e : s;
                          const endDeg   = needsFlip ? s : e;
                          const sweep    = needsFlip ? 0 : 1;

                          const pStart = polar(rLabel, startDeg);
                          const pEnd   = polar(rLabel, endDeg);

                          return `M ${pStart.x} ${pStart.y} A ${rLabel} ${rLabel} 0 ${largeArc} ${sweep} ${pEnd.x} ${pEnd.y}`;
                        };
                        const labelPathId = `label-arc-${idx}`;

                        // Animasyon kontrolleri
                        const isClicked = clickedCategoryId === categories[idx].id;
                        const pathElement = (
                          <path
                            d={arcPath(start, end)}
                            fill={fill}
                            className="cursor-pointer hover:opacity-90 transition-opacity focus:outline-none"
                            role="button"
                            tabIndex={0}
                            aria-label={label}
                            onClick={onClick}
                            onKeyDown={onKeyDown}
                            style={{
                              filter: isClicked ? 'brightness(1.3) drop-shadow(0 0 15px rgba(139, 0, 0, 0.8))' : undefined,
                              transform: isClicked ? 'scale(1.05)' : undefined,
                              transformOrigin: '160px 160px',
                              transition: 'all 0.3s ease-in-out'
                            }}
                          />
                        );

                        return (
                          <g key={idx}>
                            {/* Kategori animasyonları */}
                            {isClicked ? (
                              <motion.g
                                initial={{ scale: 1 }}
                                animate={
                                  categories[idx].id === 'room-comfort' ? {
                                    // Oda Konforu: Bounce efekti
                                    scale: [1, 1.2, 0.9, 1.1, 1.05],
                                    y: [0, -5, 2, -2, 0]
                                  } : categories[idx].id === 'cleaning' ? {
                                    // Temizlik: Wiggle + spin efekti
                                    rotate: [0, -10, 10, -5, 5, 0],
                                    scale: [1, 1.1, 1.05, 1.1, 1.05]
                                  } : {
                                    // Tıbbi Destek: Pulse + rotate efekti
                                    scale: [1, 1.1, 1.05, 1.1, 1.05],
                                    rotate: [0, 2, -2, 1, 0]
                                  }
                                }
                                transition={{ 
                                  duration: 0.6,
                                  ease: "easeInOut",
                                  times: [0, 0.2, 0.4, 0.6, 1]
                                }}
                                style={{ transformOrigin: '160px 160px' }}
                              >
                                {pathElement}
                              </motion.g>
                            ) : (
                              pathElement
                            )}
                            {/* segment ayırıcı */}
                            <line
                              x1={160} y1={160}
                              x2={polar(140, start).x} y2={polar(140, start).y}
                              stroke="white" strokeWidth="2" strokeOpacity="0.9"
                            />

                            {/* Temizlik kategorisi için özel yazı konumu */}
                            {categories[idx].id === 'cleaning' ? (
                              <text
                                x="160"
                                y="285"
                                fontSize="14"
                                fontWeight={700}
                                textAnchor="middle"
                                style={{ paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.35)', strokeWidth: 2 }}
                                fill="white"
                              >
                                {label}
                              </text>
                            ) : (
                              <>
                                {/* Diğer kategoriler için kavisli metin */}
                                <defs>
                                  <path id={labelPathId} d={arcForLabel(start + 8, end - 8)} /> 
                                </defs>
                                <text
                                  fontSize="14"
                                  fontWeight={700}
                                  style={{ paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.35)', strokeWidth: 2 }}
                                  fill="white"
                                >
                                  <textPath href={`#${labelPathId}`} startOffset="50%" textAnchor="middle">
                                    {label}
                                  </textPath>
                                </text>
                              </>
                            )}

                            {/* İkonlar - her segmentin ortasına */}
                            {(() => {
                              const iconMid = (start + end) / 2;
                              const iconPos = polar(90, iconMid);
                              const categoryId = categories[idx].id;
                              const isIconClicked = clickedCategoryId === categoryId;
                              
                              const iconElement = (
                                <foreignObject 
                                  x={iconPos.x - 16} 
                                  y={iconPos.y - 16} 
                                  width="32" 
                                  height="32"
                                  className="pointer-events-none"
                                >
                                  <div 
                                    style={{ 
                                      color: 'white',
                                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
                                      transform: isIconClicked ? 'scale(1.2)' : undefined,
                                      transition: 'transform 0.3s ease-in-out'
                                    }}
                                  >
                                    {React.cloneElement(categoryIcon[categoryId] as React.ReactElement, {
                                      size: 32,
                                      strokeWidth: 2.5,
                                      color: 'white'
                                    })}
                                  </div>
                                </foreignObject>
                              );

                              // Tıbbi Destek için sürekli pulse animasyonu
                              if (categoryId === 'medical-support' && !isIconClicked) {
                                return (
                                  <motion.g
                                    key={`icon-${idx}`}
                                    animate={{
                                      scale: [1, 1.2, 1, 1.1, 1],
                                    }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                      ease: "easeInOut",
                                      times: [0, 0.3, 0.5, 0.7, 1]
                                    }}
                                  >
                                    {iconElement}
                                  </motion.g>
                                );
                              }

                              // Kategori ikonları için tıklama animasyonu
                              if (isIconClicked) {
                                return (
                                  <motion.g
                                    key={`icon-${idx}`}
                                    initial={{ scale: 1 }}
                                    animate={
                                      categoryId === 'room-comfort' ? {
                                        // Oda Konforu: Bounce + glow
                                        scale: [1, 1.5, 1.3],
                                        rotate: [0, 15, 0]
                                      } : categoryId === 'cleaning' ? {
                                        // Temizlik: Shake + rotate
                                        scale: [1, 1.4, 1.3],
                                        rotate: [0, -30, 30, 0],
                                        x: [0, -2, 2, 0]
                                      } : {
                                        // Tıbbi Destek: Hızlı kalp ritmi
                                        scale: [1, 1.6, 1.2, 1.4, 1.2],
                                        opacity: [1, 0.8, 1, 0.9, 1]
                                      }
                                    }
                                    transition={{ 
                                      duration: 0.6,
                                      ease: "easeInOut"
                                    }}
                                  >
                                    {iconElement}
                                  </motion.g>
                                );
                              }
                              
                              return iconElement;
                            })()}
                          </g>
                        );
                      })}

                      {/* Merkez daire maskesi */}
                      <defs>
                        <clipPath id="centerCircle">
                          <circle cx="160" cy="160" r="55" />
                        </clipPath>
                      </defs>
                      {/* Merkez görsel */}
                      <image
                        href={hospitalNight}
                        x="105"
                        y="105"
                        width="110"
                        height="110"
                        clipPath="url(#centerCircle)"
                        preserveAspectRatio="xMidYMid slice"
                      />
                      {/* Merkez daire çerçevesi */}
                      <circle cx="160" cy="160" r="55" fill="none" stroke="white" strokeWidth="3" />
                    </>
                  );
                })()}
              </svg>
              {/* --- /GÜNCELLENEN TEKER --- */}
            </div>

            {/* Bottom Action Buttons */}
            <div className="space-y-3 mt-8">
              <Button
                onClick={() => setShowSuggestionForm(true)}
                className="w-full bg-[#bf102f] hover:bg-[#a00e28] text-white"
                size="lg"
              >
                Öneri / Yorum
              </Button>
              
              <Button
                onClick={() => setShowCancelForm(true)}
                className="w-full bg-[#bf102f] hover:bg-[#a00e28] text-white"
                size="lg"
              >
                Talep İptal
              </Button>
            </div>
          </div>
        ) : !selectedSubcategory ? (
          /* Subcategories */
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800">{selectedCategory.name}</h2>
              <p className="text-base text-gray-600">Alt kategori seçin</p>
            </div>

            <div className="space-y-3">
              {selectedCategory.subcategories.map((subcategory, index) => (
                <Card
                  key={index}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedSubcategory(subcategory)}
                >
                  <CardContent className="p-4">
                    <p className="text-base font-medium text-gray-800">{subcategory}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          /* Request Form */
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-gray-800">{selectedCategory.name}</h2>
              <p className="text-base text-gray-600 font-medium">{selectedSubcategory}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="notes" className="block mb-2 text-base font-semibold text-gray-800">
                  Ek Notlar (Opsiyonel)
                </label>
                <Textarea
                  id="notes"
                  placeholder="Talebiniz hakkında detaylı bilgi verebilirsiniz..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  className="w-full"
                />
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="w-full bg-[#8B0000] hover:bg-[#7B0000] text-white [&>svg]:!size-5"
                size="lg"
              >
                <Send strokeWidth={2.5} />
                <span>Talebimi Gönder</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="relative">
        {/* Phone Frame */}
        <div className="relative w-[375px] h-[812px] bg-black rounded-[3rem] p-2 shadow-2xl">
          {/* Screen */}
          <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
            {/* Status Bar */}
            <div className="absolute top-0 left-0 right-0 h-11 bg-white z-10 flex items-center justify-between px-6">
              <div className="flex items-center space-x-1">
                <span className="text-sm">9:41</span>
              </div>
              <div className="w-20 h-6 bg-black rounded-full"></div>
              <div className="flex items-center space-x-1">
                <div className="w-4 h-3 border border-black rounded-sm">
                  <div className="w-full h-full bg-black rounded-sm scale-75"></div>
                </div>
              </div>
            </div>

            {/* App Content */}
            <div className="absolute top-11 left-0 right-0 bottom-0 overflow-hidden">
              <MobileApp />
            </div>
          </div>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-600 rounded-full"></div>
      </div>
    </div>
  );
}
