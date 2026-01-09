
import { GoogleGenAI } from "@google/genai";
import { 
  ChevronRight, Clock, Coffee, Facebook, Heart, Instagram, 
  MapPin, Menu, MessageCircle, Moon, Phone, Send, Smile, Sparkles, Star, User, X, Zap 
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { GALLERY_IMAGES, MENU_ITEMS, TESTIMONIALS } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'Tea' | 'Snacks'>('all');
  const [aiSuggestion, setAiSuggestion] = useState<string>("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string>("");

  const filteredMenu = activeTab === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab || (activeTab === 'Tea' && item.category === 'Special'));

  const getAiRecommendation = async (mood: string) => {
    setIsLoadingAi(true);
    setSelectedMood(mood);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `मी सध्या ${mood} मनस्थितीत आहे. आरोग्य अमृततुल्य चहा, मोहोळच्या मेनुमधून (ज्यात अमृततुल्य चहा, ५ रुपयांचे बिस्कीट, जयशंकर फूड्सचा मका चिवडा आणि मुद्दा शेंगा चटणी आहे) मला काय योग्य ठरेल? एक मजेशीर आणि उत्साहवर्धक मराठी संदेश लिहा (३०-४० शब्द). मोहोळच्या भाषेचा लहेजा वापरा.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { temperature: 0.9 }
      });
      setAiSuggestion(response.text || "तुमच्या मुडसाठी एक कप अमृततुल्य चहा आणि ५ रुपयांचे बिस्कीट सर्वोत्तम आहे!");
    } catch (error) {
      console.error(error);
      setAiSuggestion("तुमच्यासाठी आमचा स्पेशल अमृततुल्य चहा आणि जयशंकर स्पेशल चिवडा नेहमीच तयार आहे!");
    } finally {
      setIsLoadingAi(false);
    }
  };

  const openWhatsApp = (itemName?: string) => {
    const phone = "919623226719"; 
    const message = itemName 
      ? `नमस्कार, मला आरोग्य अमृततुल्य चहा, मोहोळ मधून '${itemName}' ऑर्डर करायचा आहे.`
      : `नमस्कार, मला आरोग्य अमृततुल्य चहा, मोहोळ मधून ऑर्डर करायची आहे.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const instagramUrl = "https://www.instagram.com/aarogya_tea_mohol?igsh=MWZlZnI3enZsYnEyaQ==";

  return (
    <div className="min-h-screen flex flex-col bg-[#fffbf5] font-['Mukta']">
      {/* Floating WhatsApp Button */}
      <button 
        onClick={() => openWhatsApp()}
        className="fixed bottom-6 right-6 z-[60] bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
      >
        <MessageCircle size={24} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold whitespace-nowrap">व्हॉट्सॲप ऑर्डर</span>
      </button>

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-red-800 to-red-950 rounded-2xl text-white shadow-lg shadow-red-100">
                <Coffee size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-stone-950 leading-none">
                  आरोग्य <span className="text-red-950">अमृततुल्य</span> चहा
                </span>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 font-bold">मोहोळ शाखा</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-10">
              {['मुख्य', 'मेन्यू', 'झलक', 'संपर्क'].map((link, i) => (
                <a 
                  key={i} 
                  href={`#${['home', 'menu', 'gallery', 'contact'][i]}`} 
                  className="text-stone-800 hover:text-red-950 font-bold transition-colors text-lg"
                >
                  {link}
                </a>
              ))}
              <button 
                onClick={() => openWhatsApp()}
                className="bg-red-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-red-950 transition-all shadow-xl shadow-red-100"
              >
                ऑर्डर करा
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-stone-950 p-2 bg-stone-100 rounded-xl">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-100 p-6 space-y-5 shadow-2xl animate-in slide-in-from-top duration-300">
            {['मुख्य', 'मेन्यू', 'झलक', 'संपर्क'].map((link, i) => (
              <a 
                key={i}
                href={`#${['home', 'menu', 'gallery', 'contact'][i]}`} 
                onClick={() => setIsMenuOpen(false)} 
                className="block text-xl text-stone-950 font-bold border-b border-stone-50 pb-2"
              >
                {link}
              </a>
            ))}
            <button 
              onClick={() => openWhatsApp()}
              className="w-full bg-red-900 text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
            >
              व्हॉट्सॲप ऑर्डर
            </button>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1544787210-2211d44b505b?auto=format&fit=crop&q=80&w=1920" 
              className="w-full h-full object-cover brightness-[0.4]"
              alt="Tea Background"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#fffbf5] via-transparent to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-red-900/40 backdrop-blur-md border border-red-400/30 rounded-full text-white text-sm font-black uppercase tracking-widest">
                  <Heart size={14} fill="currentColor" className="text-red-500" /> I ❤️ MOHOL
                </div>
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-amber-900/40 backdrop-blur-md border border-amber-400/30 rounded-full text-white text-sm font-black uppercase tracking-widest">
                  <Clock size={14} className="text-amber-500" /> ताजेपणाची हमी
                </div>
              </div>
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-black text-white leading-tight">
                  आरोग्य <span className="text-red-400">अमृततुल्य</span>
                </h1>
                <h2 className="text-3xl md:text-5xl font-bold text-amber-100 drop-shadow-lg italic">
                  मोहोळची खरी चहाची ओळख!
                </h2>
              </div>
              <p className="text-xl md:text-2xl text-stone-300 font-medium max-w-xl leading-relaxed">
                अस्सल मसाल्यांचा दरवळ आणि निरोगी आरोग्यासाठी खास चहा. सोबत जयशंकर फूड्सचा चिवडा आणि अवघ्या ५ रुपयांत बिस्कीट!
              </p>
              <div className="flex flex-wrap gap-5 pt-4">
                <a href="#menu" className="bg-red-800 text-white px-10 py-5 rounded-3xl font-black text-xl hover:bg-red-900 transition-all shadow-2xl shadow-red-900/40 flex items-center gap-3 group">
                  मेन्यू पहा <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex flex-col gap-2">
                  <a href="tel:+918888794340" className="bg-white/10 backdrop-blur-lg text-white border border-white/20 px-8 py-3 rounded-2xl font-black text-lg hover:bg-white/20 transition-all flex items-center gap-3">
                    <Phone size={20} /> ८८८८७ ९४३४०
                  </a>
                  <a href="tel:+919623226719" className="bg-white/10 backdrop-blur-lg text-white border border-white/20 px-8 py-3 rounded-2xl font-black text-lg hover:bg-white/20 transition-all flex items-center gap-3">
                    <Phone size={20} /> ९६२३२ २६७१९
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Recommendation Section */}
        <section className="py-12 relative z-20 px-4">
          <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl p-8 md:p-12 border border-red-50 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -z-10 opacity-50"></div>
            
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-red-100 text-red-900 rounded-2xl">
                    <Sparkles size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-stone-950">टी-सॉमेलियर (AI)</h3>
                    <p className="text-stone-600 font-bold">तुमचा आजचा मुड कसा आहे?</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'fresh', label: 'ताजेतवाने', icon: <Smile className="text-green-600" /> },
                    { id: 'tired', label: 'थकलेला', icon: <Moon className="text-blue-600" /> },
                    { id: 'happy', label: 'आनंदी', icon: <Heart className="text-red-700" /> },
                    { id: 'focus', label: 'अभ्यास/काम', icon: <Zap className="text-amber-600" /> }
                  ].map((m) => (
                    <button 
                      key={m.id}
                      onClick={() => getAiRecommendation(m.label)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all font-bold ${selectedMood === m.label ? 'border-red-950 bg-red-50 text-red-950' : 'border-stone-100 text-stone-600 hover:border-red-200'}`}
                    >
                      {m.icon}
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className={`p-8 rounded-[2rem] h-full flex flex-col justify-center min-h-[180px] transition-all ${aiSuggestion ? 'bg-stone-50 border-2 border-dashed border-stone-200' : 'bg-red-950 text-white'}`}>
                  {isLoadingAi ? (
                    <div className="flex flex-col items-center gap-4 animate-pulse">
                      <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <p className="font-bold text-center">मोहोळचा स्पेशल सल्ला तयार होत आहे...</p>
                    </div>
                  ) : aiSuggestion ? (
                    <div className="space-y-4">
                      <p className="text-xl font-bold text-stone-950 leading-relaxed italic">"{aiSuggestion}"</p>
                      <button 
                        onClick={() => openWhatsApp()}
                        className="text-red-950 font-black flex items-center gap-2 hover:gap-3 transition-all underline underline-offset-4"
                      >
                        आत्ताच ऑर्डर करा <ChevronRight size={18} />
                      </button>
                    </div>
                  ) : (
                    <div className="text-center space-y-2">
                      <Coffee size={48} className="mx-auto opacity-40 mb-2" />
                      <p className="text-xl font-black">शिफारस मिळवण्यासाठी मुड निवडा!</p>
                      <p className="text-sm opacity-80">५ रुपयांचे बिस्कीट आणि अमृततुल्य चहा - भारी कॉम्बिनेशन!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-24 bg-[#fffbf5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-6">
              <h2 className="text-5xl font-black text-stone-950 leading-tight">आमचा मेन्यू</h2>
              <div className="w-20 h-2 bg-red-800 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {MENU_ITEMS.map(item => (
                <div key={item.id} className="group bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-stone-100 flex flex-col h-full">
                  <div className="h-56 overflow-hidden relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-red-950 font-black px-4 py-1 rounded-xl text-xl shadow-lg">
                      ₹{item.price}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow text-center">
                    <h3 className="text-2xl font-black text-stone-950 mb-4">{item.name}</h3>
                    <div className="mt-auto">
                      <button 
                        onClick={() => openWhatsApp(item.name)}
                        className="w-full bg-stone-900 text-white font-black py-3 rounded-xl hover:bg-red-950 transition-all flex items-center justify-center gap-2 group/btn"
                      >
                        ऑर्डर करा <MessageCircle size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-stone-50 rounded-[3rem] p-12 md:p-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black text-stone-950">भेट द्या</h2>
                  <p className="text-xl text-stone-600 font-medium italic">आरोग्य अमृततुल्य चहा - मोहोळ</p>
                </div>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="p-4 bg-red-100 text-red-900 rounded-2xl shadow-sm">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h4 className="font-black text-xl text-stone-950">पत्ता:</h4>
                      <p className="text-lg text-stone-800 font-medium">गावडे हॉस्पिटल शेजारी, मोहोळ, ४१३२१३.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="p-4 bg-red-100 text-red-900 rounded-2xl shadow-sm">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h4 className="font-black text-xl text-stone-950">संपर्क:</h4>
                      <a href="tel:+918888794340" className="text-lg text-stone-800 font-medium hover:text-red-950 block">+९१ ८८८८७ ९४३४०</a>
                      <a href="tel:+919623226719" className="text-lg text-stone-800 font-medium hover:text-red-950 block">+९१ ९६२३२ २६७१९</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="p-4 bg-red-100 text-red-900 rounded-2xl shadow-sm">
                      <Clock size={28} />
                    </div>
                    <div>
                      <h4 className="font-black text-xl text-stone-950">वेळ:</h4>
                      <p className="text-lg text-stone-800 font-medium">सकाळी ६:०० ते रात्री १०:०० (रोज)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 border-4 border-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15215.111166710497!2d75.6441355!3d17.8227092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5d9326e5e89d1%3A0x7d0e3a652f1e6f4b!2sMohol%2C%20Maharashtra%20413213!5e0!3m2!1sen!2sin!4v1715456345678!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
            <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex items-center gap-3">
                <Coffee size={36} className="text-red-700" />
                <span className="text-3xl font-black text-white leading-none">
                  आरोग्य <span className="text-red-700">अमृततुल्य</span> चहा
                </span>
              </div>
              <p className="text-lg font-medium text-stone-500 max-w-sm">आरोग्यदायी चव, अस्सल परंपरा! मोहोळची नंबर १ ओळख. (स्थापना: २०२५)</p>
              <div className="flex gap-4">
                <a href={instagramUrl} target="_blank" className="hover:text-red-600 transition-colors"><Instagram size={24} /></a>
                <a href="#" className="hover:text-blue-600 transition-colors"><Facebook size={24} /></a>
              </div>
            </div>

            <div className="space-y-8 flex flex-col items-center text-center">
              <h4 className="text-white text-xl font-black uppercase tracking-widest border-b-2 border-red-800 pb-2 inline-block">संचालक</h4>
              <div className="grid gap-6">
                <div className="flex flex-col items-center gap-2">
                  <div className="p-2 bg-red-950/30 rounded-full">
                    <User size={28} className="text-red-700" />
                  </div>
                  <span className="text-xl font-black text-stone-100">प्रो. बिरुदेव शिंदे पाटील</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="p-2 bg-red-950/30 rounded-full">
                    <User size={28} className="text-red-700" />
                  </div>
                  <span className="text-xl font-black text-stone-100">विठ्ठल शिंदे पाटील</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-10">
              <div className="text-center md:text-right space-y-4 pt-6 border-t border-stone-800 w-full">
                <p className="text-lg font-bold text-stone-300">© २०२५ आरोग्य अमृततुल्य चहा, मोहोळ.</p>
                <p className="text-sm opacity-50 uppercase tracking-[0.2em] font-black">Tea & Snacks - Mohol</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
