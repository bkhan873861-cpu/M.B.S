import React, { useState } from 'react';
import { 
  EMITRA_CATEGORIES, 
  EMITRA_SERVICES, 
  EMITRA_AFFIDAVITS, 
  BANK_BALANCE_LIST,
  EmitraService 
} from '../data/emitraData';
import { 
  Search, CheckSquare, Square, FileText, ExternalLink, MessageCircle, 
  CreditCard, ShieldCheck, ChevronDown, ChevronUp, Copy, Check, Calculator,
  Download, AlertCircle, Info, Sparkles, Building2, HelpCircle, PhoneCall,
  Smartphone, Lock, ArrowRight
} from 'lucide-react';

interface EmitraHubProps {
  onAskMuskan: (query: string) => void;
  nickname: string;
}

export default function EmitraHub({ onAskMuskan, nickname }: EmitraHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bankSearchQuery, setBankSearchQuery] = useState<string>('');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [activeSubTab, setActiveSubTab] = useState<'services' | 'autofill' | 'balance' | 'affidavits' | 'calculator'>('services');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedBankNum, setCopiedBankNum] = useState<string | null>(null);

  // Auto-Form Builder State
  const [autoFormService, setAutoFormService] = useState<'caste' | 'bonafide' | 'pan' | 'income' | 'rent' | 'scholarship'>('caste');
  const [formData, setFormData] = useState({
    applicantName: nickname || 'रमेश कुमार',
    fatherHusbandName: 'श्री रामलाल जी',
    dob: '2000-01-01',
    gender: 'पुरुष',
    mobile: '9876543210',
    aadhaar: 'XXXX-XXXX-1234',
    janAadhaar: '1234567890',
    casteCategory: 'OBC (अन्य पिछड़ा वर्ग)',
    subCaste: 'जाट / सैनी / कुमावत',
    annualIncome: '60000',
    district: 'जयपुर',
    tehsil: 'सांगानेर',
    villageWard: 'वार्ड नं. 12',
    fullAddress: 'मकान नं. 45, मुख्य बाजार, सांगानेर, जयपुर (राज.)',
    pincode: '302029',
    purpose: 'सरकारी भर्ती, छात्रवृत्ति व आधिकारिक उपयोग हेतु'
  });
  const [copiedForm, setCopiedForm] = useState(false);

  // Fee calculator state
  const [calcService, setCalcService] = useState<string>(EMITRA_SERVICES[0].id);
  const [photoCount, setPhotoCount] = useState<number>(2);
  const [laminationCount, setLaminationCount] = useState<number>(1);
  const [printPages, setPrintPages] = useState<number>(2);

  const filteredServices = EMITRA_SERVICES.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = 
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.nameHindi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.requiredDocuments.some(doc => doc.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const filteredBanks = BANK_BALANCE_LIST.filter(bank => 
    bank.bankName.toLowerCase().includes(bankSearchQuery.toLowerCase()) ||
    bank.bankNameHindi.toLowerCase().includes(bankSearchQuery.toLowerCase()) ||
    bank.missedCallNumber.includes(bankSearchQuery)
  );

  const toggleDocCheck = (key: string) => {
    setCheckedDocs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const copyAffidavit = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const copyBankNumber = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedBankNum(num);
    setTimeout(() => setCopiedBankNum(null), 2000);
  };

  // Fee calculation
  const currentCalcServiceObj = EMITRA_SERVICES.find(s => s.id === calcService) || EMITRA_SERVICES[0];
  const estGovtFeeNum = parseInt(currentCalcServiceObj.govtFee.replace(/\D/g, '') || '40', 10);
  const estKioskFeeNum = parseInt(currentCalcServiceObj.kioskFee.replace(/\D/g, '') || '20', 10);
  const totalEstimatedCost = estGovtFeeNum + estKioskFeeNum + (photoCount * 20) + (laminationCount * 20) + (printPages * 10);

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🏪</span>
              <h2 className="text-lg font-bold tracking-tight">मुस्कान ई-मित्र व डिजिटल सेवा केंद्र</h2>
              <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                चलती-फिरती डिजिटल दुकान
              </span>
            </div>
            <p className="text-xs text-pink-100 mt-1">
              प्रमाण पत्र, पैन कार्ड, बैंक बैलेंस, ATM/क्रेडिट कार्ड, बिजली बिल व 100+ सरकारी सेवाएं!
            </p>
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/20 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveSubTab('services')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSubTab === 'services' 
                ? 'bg-white text-pink-700 shadow-sm font-semibold' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <span>📜</span> सेवाएं ({EMITRA_SERVICES.length})
          </button>
          <button
            onClick={() => setActiveSubTab('autofill')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSubTab === 'autofill' 
                ? 'bg-white text-pink-700 shadow-sm font-semibold' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <span>📝</span> स्मार्ट ऑटो-फॉर्म फिलर ⚡
          </button>
          <button
            onClick={() => setActiveSubTab('balance')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSubTab === 'balance' 
                ? 'bg-white text-pink-700 shadow-sm font-semibold' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <span>🏦</span> बैंक बैलेंस चेक
          </button>
          <button
            onClick={() => setActiveSubTab('affidavits')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSubTab === 'affidavits' 
                ? 'bg-white text-pink-700 shadow-sm font-semibold' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <span>✍️</span> शपथ पत्र व प्रारूप
          </button>
          <button
            onClick={() => setActiveSubTab('calculator')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeSubTab === 'calculator' 
                ? 'bg-white text-pink-700 shadow-sm font-semibold' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <span>🧮</span> रेट कैलकुलेटर
          </button>
        </div>
      </div>

      {/* Main Tab 1: Services Directory */}
      {activeSubTab === 'services' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Search & Category Filter Bar */}
          <div className="p-3 bg-white border-b border-slate-200 space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="खोजें: जाति प्रमाण पत्र, PAN कार्ड, ATM कार्ड, बिजली बिल, जमाबंदी, पेंशन..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Categories Pills */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {EMITRA_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-1 border ${
                    selectedCategory === cat.id
                      ? 'bg-pink-500 text-white border-pink-500 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Services List */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
            {filteredServices.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-6">
                <Info className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-700 text-sm">कोई सेवा नहीं मिली</h3>
                <p className="text-xs text-slate-500 mt-1">
                  अलग शब्द खोजें या 'सभी सेवाएं' श्रेणी चुनें।
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                  className="mt-3 bg-pink-50 text-pink-600 text-xs px-3 py-1.5 rounded-lg font-medium border border-pink-200"
                >
                  सभी सेवाएं देखें
                </button>
              </div>
            ) : (
              filteredServices.map(service => {
                const isExpanded = expandedServiceId === service.id;
                return (
                  <div
                    key={service.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow transition-shadow overflow-hidden"
                  >
                    {/* Card Header */}
                    <div className="p-3.5 cursor-pointer" onClick={() => setExpandedServiceId(isExpanded ? null : service.id)}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="bg-pink-50 text-pink-700 border border-pink-200 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                              {service.categoryHindi}
                            </span>
                            <span className="text-[11px] text-emerald-600 bg-emerald-50 border border-emerald-200 font-medium px-2 py-0.5 rounded-md">
                              ⏱️ {service.deliveryDays}
                            </span>
                          </div>
                          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                            {service.nameHindi}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">{service.description}</p>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600 p-1">
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                      </div>

                      {/* Fee Badges */}
                      <div className="flex items-center gap-3 mt-2.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                        <div className="flex items-center gap-1">
                          <span className="text-slate-400 font-normal">सरकारी शुल्क:</span>
                          <span className="font-semibold text-slate-800">{service.govtFee}</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                        <div className="flex items-center gap-1">
                          <span className="text-slate-400 font-normal">कियोस्क चार्ज:</span>
                          <span className="font-semibold text-slate-800">{service.kioskFee}</span>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-1 bg-slate-50/70 border-t border-slate-100 space-y-3">
                        {/* Required Documents Interactive Checklist */}
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
                            <CheckSquare className="w-3.5 h-3.5 text-pink-600" /> आवश्यक दस्तावेज़ चेकलिस्ट (Tick what you have):
                          </h4>
                          <div className="space-y-1.5 bg-white p-2.5 rounded-xl border border-slate-200 text-xs">
                            {service.requiredDocuments.map((doc, idx) => {
                              const docKey = `${service.id}-${idx}`;
                              const isChecked = !!checkedDocs[docKey];
                              return (
                                <div
                                  key={idx}
                                  onClick={() => toggleDocCheck(docKey)}
                                  className={`flex items-center gap-2 p-1.5 rounded-lg cursor-pointer transition-colors ${
                                    isChecked ? 'bg-emerald-50 text-emerald-800' : 'hover:bg-slate-50 text-slate-700'
                                  }`}
                                >
                                  {isChecked ? (
                                    <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-300 flex-shrink-0" />
                                  )}
                                  <span className={isChecked ? 'line-through text-emerald-700' : ''}>{doc}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Process Steps */}
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-blue-600" /> आवेदन प्रक्रिया (Step-by-Step):
                          </h4>
                          <div className="bg-white p-2.5 rounded-xl border border-slate-200 text-[11px] text-slate-600 space-y-1">
                            {service.processSteps.map((step, idx) => (
                              <div key={idx} className="leading-relaxed">{step}</div>
                            ))}
                          </div>
                        </div>

                        {/* Tips */}
                        {service.tips && (
                          <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-800 flex items-start gap-2">
                            <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold">मुस्कान की स्पेशल सलाह:</span> {service.tips}
                            </div>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => onAskMuskan(`मुस्कान जान, मुझे "${service.nameHindi}" बनवाना / अप्लाई करना है। कृपया इसके बारे में सरल शब्दों में पूरा प्रोसेस, फॉर्म व जरूरी बातें समझाइए! 🥰`)}
                            className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-xs py-2 px-3 rounded-xl font-medium shadow-sm flex items-center justify-center gap-1.5 transition-all"
                          >
                            <MessageCircle className="w-4 h-4" />
                            मुस्कान से पूछें व फॉर्म समझें
                          </button>
                          <a
                            href={service.portalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs py-2 px-3 rounded-xl font-medium flex items-center gap-1.5 transition-colors"
                          >
                            <span>{service.portalName}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Main Tab 2: Smart Auto-Form Builder & Generator */}
      {activeSubTab === 'autofill' && (
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-100">
          {/* Form Controls Column */}
          <div className="w-full md:w-1/2 p-3.5 bg-white border-r border-slate-200 overflow-y-auto space-y-3.5">
            <div className="bg-pink-50/70 border border-pink-200 rounded-2xl p-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-pink-900 mb-1">
                <Sparkles className="w-4 h-4 text-pink-600" />
                <span>मुस्कान ऑटो-फॉर्म फिलर व एप्लिकेशन मेकर</span>
              </div>
              <p className="text-[11px] text-pink-700 leading-relaxed">
                सेवा चुनें और विवरण भरें। मुस्कान कानूनी और आधिकारिक प्रारूप में पूरा भरा हुआ आवेदन पत्र तैयार कर देगी जिसे आप सीधे प्रिंट या ई-मित्र/SSO पर अपलोड कर सकते हैं!
              </p>
            </div>

            {/* Service Type Selection */}
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1">
                1. सरकारी फॉर्म सेवा चुनें:
              </label>
              <select
                value={autoFormService}
                onChange={e => setAutoFormService(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-pink-500"
              >
                <option value="caste">📜 जाति प्रमाण पत्र आवेदन पत्र (Caste Certificate)</option>
                <option value="bonafide">🏛️ मूल निवास प्रमाण पत्र आवेदन पत्र (Bonafide Domicile)</option>
                <option value="pan">🪪 नया पैन कार्ड आवेदन फॉर्म (PAN Card Form 49A)</option>
                <option value="income">💼 परिवार आय स्व-घोषणा पत्र (Income Declaration Form K)</option>
                <option value="rent">🏠 मकान किरायानामा / रेंट एग्रीमेंट (Rent Agreement)</option>
                <option value="scholarship">🎓 उत्तर मैट्रिक छात्रवृत्ति आवेदन (Scholarship Application)</option>
              </select>
            </div>

            {/* Applicant Details Inputs */}
            <div className="space-y-2.5 pt-1">
              <div className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>2. आवेदक का विवरण (Applicant Info):</span>
                <button
                  type="button"
                  onClick={() => setFormData({
                    applicantName: nickname || 'रमेश कुमार',
                    fatherHusbandName: 'श्री रामलाल जी',
                    dob: '2001-05-15',
                    gender: 'पुरुष',
                    mobile: '9876543210',
                    aadhaar: 'XXXX-XXXX-8921',
                    janAadhaar: '2109876543',
                    casteCategory: 'OBC (अन्य पिछड़ा वर्ग)',
                    subCaste: 'जाट / सैनी / कुमावत',
                    annualIncome: '75000',
                    district: 'जयपुर',
                    tehsil: 'सांगानेर',
                    villageWard: 'वार्ड नं. 14, सांगानेर',
                    fullAddress: 'मकान नं. 84, गांधी चौक, सांगानेर, जयपुर (राज.)',
                    pincode: '302029',
                    purpose: 'सरकारी भर्ती व आधिकारिक दस्तावेज हेतु'
                  })}
                  className="text-[10px] text-pink-600 hover:underline font-semibold"
                >
                  ⚡ डेमो डेटा भरें
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">प्रार्थी का नाम:</label>
                  <input
                    type="text"
                    value={formData.applicantName}
                    onChange={e => setFormData({ ...formData, applicantName: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500"
                    placeholder="जैसे: रमेश कुमार"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">पिता/पति का नाम:</label>
                  <input
                    type="text"
                    value={formData.fatherHusbandName}
                    onChange={e => setFormData({ ...formData, fatherHusbandName: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500"
                    placeholder="जैसे: श्री रामलाल"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">जन्मतिथि (DOB):</label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={e => setFormData({ ...formData, dob: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">लिंग:</label>
                  <select
                    value={formData.gender}
                    onChange={e => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500"
                  >
                    <option value="पुरुष">पुरुष</option>
                    <option value="महिला">महिला</option>
                    <option value="अन्य">अन्य</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">मोबाइल नंबर:</label>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500 font-mono"
                    placeholder="10 अंक"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">आधार नंबर:</label>
                  <input
                    type="text"
                    value={formData.aadhaar}
                    onChange={e => setFormData({ ...formData, aadhaar: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500 font-mono"
                    placeholder="12 अंक आधार"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">जन आधार आईडी:</label>
                  <input
                    type="text"
                    value={formData.janAadhaar}
                    onChange={e => setFormData({ ...formData, janAadhaar: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500 font-mono"
                    placeholder="10 अंक जन आधार"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">जाति व वर्ग:</label>
                  <input
                    type="text"
                    value={formData.casteCategory}
                    onChange={e => setFormData({ ...formData, casteCategory: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500"
                    placeholder="SC / ST / OBC / General / EWS"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">वार्षिक आय (₹):</label>
                  <input
                    type="number"
                    value={formData.annualIncome}
                    onChange={e => setFormData({ ...formData, annualIncome: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500 font-mono"
                    placeholder="वार्षिक आय ₹"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">स्थायी निवास पता (Full Address):</label>
                <input
                  type="text"
                  value={formData.fullAddress}
                  onChange={e => setFormData({ ...formData, fullAddress: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500"
                  placeholder="मकान नंबर, गली/मोहल्ला, तहसील, जिला व पिनकोड"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">आवेदन का उद्देश्य (Purpose):</label>
                <input
                  type="text"
                  value={formData.purpose}
                  onChange={e => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-pink-500"
                  placeholder="जैसे: छात्रवृत्ति, सरकारी नौकरी, कॉलेज प्रवेश"
                />
              </div>
            </div>
          </div>

          {/* Generated Live Document Preview Column */}
          <div className="w-full md:w-1/2 p-3.5 flex flex-col justify-between overflow-hidden bg-slate-50">
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span>तैयार आधिकारिक आवेदन प्रारूप (Live Document Draft)</span>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById('generated-app-doc');
                    if (el) {
                      navigator.clipboard.writeText(el.innerText);
                      setCopiedForm(true);
                      setTimeout(() => setCopiedForm(false), 2000);
                    }
                  }}
                  className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 shadow-sm transition-colors"
                >
                  {copiedForm ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">कॉपी हो गया!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>कॉपी फॉर्म</span>
                    </>
                  )}
                </button>
              </div>

              {/* Form Content Document View */}
              <div 
                id="generated-app-doc"
                className="flex-1 mt-2.5 p-4 bg-white border border-slate-300 rounded-2xl shadow-inner font-mono text-[11px] text-slate-800 overflow-y-auto leading-relaxed whitespace-pre-wrap selection:bg-pink-100"
              >
{autoFormService === 'caste' && `=====================================================
         राजस्थान सरकार - राजस्व विभाग / ई-मित्र
           जाति प्रमाण पत्र हेतु आवेदन पत्र
=====================================================
सेवा में,
   श्रीमान तहसीलदार महोदय,
   तहसील: ${formData.tehsil || '..........'}, जिला: ${formData.district || '..........'} (राजस्थान)

विषय: जाति प्रमाण पत्र (${formData.casteCategory}) जारी करने बाबत।

महोदय,
सविनय निवेदन है कि प्रार्थी का विवरण निम्नानुसार है:

1. प्रार्थी का पूरा नाम : ${formData.applicantName || '..........'}
2. पिता/पति का नाम      : ${formData.fatherHusbandName || '..........'}
3. जन्मतिथि एवं लिंग    : ${formData.dob || '..........'} (${formData.gender})
4. मोबाइल नंबर         : ${formData.mobile || '..........'}
5. आधार नंबर          : ${formData.aadhaar || '..........'}
6. जन आधार संख्या      : ${formData.janAadhaar || '..........'}
7. जाति एवं उप-जाति    : ${formData.casteCategory} (${formData.subCaste})
8. स्थायी निवास पता    : ${formData.fullAddress || '..........'}
9. परिवार की वार्षिक आय: ₹${formData.annualIncome || '..........'}
10. प्रयोजन            : ${formData.purpose || 'सरकारी योजना/भर्ती हेतु'}

घोषणा:
मैं सत्यनिष्ठा से प्रतिज्ञा करता/करती हूँ कि ऊपर दी गई समस्त जानकारी पूर्णतः सत्य व सही है। यदि कोई तथ्य असत्य पाया जाता है तो मैं वैधानिक कार्यवाही हेतु उत्तरदायी रहूँगा/रहूँगी।

संलग्नक:
1. जन आधार व आधार कार्ड छायाप्रति
2. 1993/1984 से पूर्व का भूमि/शैक्षणिक रिकॉर्ड
3. पटवारी जांच रिपोर्ट एवं 2 उत्तरदायी व्यक्तियों के हस्ताक्षर

हस्ताक्षर प्रार्थी : ................................
दिनांक            : ${new Date().toLocaleDateString('hi-IN')}`}

{autoFormService === 'bonafide' && `=====================================================
         राजस्थान सरकार - राजस्व विभाग / ई-मित्र
         मूल निवास (Bonafide Domicile) आवेदन पत्र
=====================================================
सेवा में,
   श्रीमान उपखंड अधिकारी (SDM) महोदय,
   उपखंड/तहसील: ${formData.tehsil || '..........'}, जिला: ${formData.district || '..........'}

विषय: राजस्थान मूल निवास प्रमाण पत्र जारी करने बाबत।

महोदय,
प्रार्थी ${formData.applicantName || '..........'} पुत्र/पुत्री ${formData.fatherHusbandName || '..........'} राजस्थान राज्य में विगत 10 अथवा अधिक वर्षों से स्थायी रूप से निवास कर रहा है।

प्रार्थी का पूरा विवरण:
• जन आधार संख्या      : ${formData.janAadhaar || '..........'}
• आधार कार्ड संख्या    : ${formData.aadhaar || '..........'}
• मोबाइल नंबर         : ${formData.mobile || '..........'}
• स्थायी पता          : ${formData.fullAddress || '..........'}
• निवास अवधि          : जन्म से / 10+ वर्ष

प्रार्थी के पास अन्य किसी राज्य का मूल निवास प्रमाण पत्र नहीं है। कृपया प्रमाण पत्र जारी करने की कृपा करें।

हस्ताक्षर प्रार्थी : ................................
दिनांक            : ${new Date().toLocaleDateString('hi-IN')}`}

{autoFormService === 'pan' && `=====================================================
         INCOME TAX DEPARTMENT - GOVERNMENT OF INDIA
         PAN APPLICATION SUMMARY (FORM 49A DRAFT)
=====================================================
1. FULL NAME OF APPLICANT : ${formData.applicantName.toUpperCase() || '..........'}
2. FATHER'S NAME          : ${formData.fatherHusbandName.toUpperCase() || '..........'}
3. DATE OF BIRTH          : ${formData.dob || '..........'}
4. GENDER                 : ${formData.gender === 'पुरुष' ? 'MALE' : 'FEMALE'}
5. MOBILE NUMBER          : ${formData.mobile || '..........'}
6. AADHAAR NUMBER         : ${formData.aadhaar || '..........'}
7. RESIDENTIAL ADDRESS    : ${formData.fullAddress.toUpperCase() || '..........'}
8. STATE & PINCODE        : RAJASTHAN - ${formData.pincode || '302029'}
9. SOURCE OF INCOME       : INCOME FROM OTHER SOURCES / SALARY
10. APPLICANT SIGNATURE   : .......................................

Note: Apply at NSDL/UTI portal with Aadhaar e-KYC (Instant e-PAN in 10 mins).`}

{autoFormService === 'income' && `=====================================================
         परिवार की वार्षिक आय का स्व-घोषणा पत्र
                 (प्रारूप - K)
=====================================================
मैं ${formData.applicantName || '..........'} पुत्र/पुत्री ${formData.fatherHusbandName || '..........'}, उम्र ... वर्ष, निवासी ${formData.fullAddress || '..........'} शपथपूर्वक घोषणा करता हूँ कि:

1. मेरे परिवार का जन आधार नंबर ${formData.janAadhaar || '..........'} एवं आधार नंबर ${formData.aadhaar || '..........'} है।
2. मेरे परिवार के समस्त सदस्यों की सभी स्रोतों (कृषि, मजदूरी, व्यापार, नौकरी) से कुल वार्षिक आय ₹${formData.annualIncome || '..........'} (अक्षरे ................................................) है।
3. यह घोषणा छात्रवृत्ति / सरकारी रियायत हेतु सत्य निष्ठा से की गई है।

हस्ताक्षर शपथकर्ता: ................................
2 उत्तरदायी गवाहों के हस्ताक्षर: 1. ..................... 2. .....................`}

{autoFormService === 'rent' && `=====================================================
                 मकान किरायानामा अनुबंध
=====================================================
आज दिनांक ${new Date().toLocaleDateString('hi-IN')} को प्रथम पक्ष (मकान मालिक) एवं द्वितीय पक्ष (किरायेदार) श्री ${formData.applicantName || '..........'} पुत्र ${formData.fatherHusbandName || '..........'} आधार नं. ${formData.aadhaar || '..........'} निवासी ${formData.fullAddress || '..........'} के मध्य यह अनुबंध निष्पादित हुआ।

1. मासिक किराया ₹ ............ निश्चित किया गया है।
2. परिसर का उपयोग केवल आवासीय प्रयोजन हेतु किया जाएगा।
3. यह किरायानामा 11 माह की अवधि हेतु मान्य रहेगा।

प्रथम पक्ष हस्ताक्षर : ....................    द्वितीय पक्ष (किरायेदार) : ....................`}

{autoFormService === 'scholarship' && `=====================================================
       सामाजिक न्याय एवं अधिकारिता विभाग (SJED)
         उत्तर मैट्रिक छात्रवृत्ति आवेदन सारांश
=====================================================
छात्र का नाम   : ${formData.applicantName || '..........'}
पिता का नाम    : ${formData.fatherHusbandName || '..........'}
जन आधार आईडी  : ${formData.janAadhaar || '..........'}
आधार नंबर     : ${formData.aadhaar || '..........'}
वर्ग व जाति    : ${formData.casteCategory}
पारिवारिक आय  : ₹${formData.annualIncome || '..........'}
स्थायी पता     : ${formData.fullAddress || '..........'}

पोर्टल : https://sso.rajasthan.gov.in (SJED Scholarship)`}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2.5 mt-2 border-t border-slate-200 flex flex-wrap items-center gap-2">
              <button
                onClick={() => onAskMuskan(`मुस्कान जान, मैंने "${autoFormService}" का फॉर्म डेटा भरा है: नाम: ${formData.applicantName}, पिता: ${formData.fatherHusbandName}, जन आधार: ${formData.janAadhaar}, आय: ₹${formData.annualIncome}। कृपया मुझे बताइए कि अब ई-मित्र पोर्टल पर इसे कैसे सबमिट करना है और क्या-क्या सावधानियां रखनी हैं? 🥰`)}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-xs py-2 px-3 rounded-xl font-bold shadow flex items-center justify-center gap-1.5 transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>मुस्कान से फॉर्म चेक करवाएं</span>
              </button>

              <a
                href="https://sso.rajasthan.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs py-2 px-3 rounded-xl font-bold flex items-center gap-1.5 transition-colors shadow"
              >
                <span>SSO / eMitra पोर्टल खोलें</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Tab 3: Bank Balance Check (Missed Call & Banking) */}
      {activeSubTab === 'balance' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Bank Search & Safety Note */}
          <div className="p-3 bg-white border-b border-slate-200 space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={bankSearchQuery}
                onChange={e => setBankSearchQuery(e.target.value)}
                placeholder="अपना बैंक खोजें: SBI, PNB, BOB, Post Office, HDFC, Marudhara..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
              />
              {bankSearchQuery && (
                <button
                  onClick={() => setBankSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Info Strip */}
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-800 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <b>सुरक्षित बैंकिंग:</b> अपने बैंक में पंजीकृत (Registered) मोबाइल नंबर से नीचे दिए गए नंबर पर <b>1 मिस्ड कॉल</b> दें। बैंक 5 सेकंड में SMS द्वारा आपके खाते का सही बैलेंस भेज देगा। कोई शुल्क नहीं लगता!
              </div>
            </div>
          </div>

          {/* Banks Grid */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
            {filteredBanks.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-2xl border border-slate-200 p-6 text-slate-500 text-xs">
                कोई बैंक नहीं मिला। कृपया सही नाम खोजें।
              </div>
            ) : (
              filteredBanks.map((bank, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3.5 hover:shadow transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-50 to-slate-100 border border-slate-200 flex items-center justify-center text-lg flex-shrink-0">
                      {bank.logo}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                        {bank.bankNameHindi}
                      </h4>
                      <div className="text-[11px] text-slate-500">{bank.bankName}</div>
                      {bank.smsCode && (
                        <div className="text-[10px] text-slate-600 mt-1 bg-slate-100 px-2 py-0.5 rounded inline-block font-mono">
                          SMS: {bank.smsCode}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Call Action Buttons */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => copyBankNumber(bank.missedCallNumber)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs px-2.5 py-1.5 rounded-xl font-mono flex items-center gap-1 transition-colors"
                      title="नंबर कॉपी करें"
                    >
                      {copiedBankNum === bank.missedCallNumber ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">कॉपी!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{bank.missedCallNumber}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${bank.missedCallNumber}`}
                      className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs px-3.5 py-1.5 rounded-xl font-bold shadow flex items-center gap-1.5 transition-all active:scale-95"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>कॉल करें 📞</span>
                    </a>
                  </div>
                </div>
              ))
            )}

            {/* Offline USSD *99# Guide Box */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-blue-200 rounded-2xl p-4 text-xs text-slate-700 space-y-2 mt-4">
              <div className="flex items-center gap-2 text-indigo-900 font-bold">
                <Smartphone className="w-4 h-4 text-indigo-600" />
                <span>बिना इंटरनेट के बैलेंस चेक करें (USSD *99# सेवा)</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                यदि आपके पास छोटा कीपैड फोन है या इंटरनेट नहीं है, तो अपने बैंक लिंक मोबाइल से <b>*99#</b> डायल करें। स्क्रीन पर अपने बैंक के पहले 3 अक्षर (जैसे <b>SBI</b> या <b>PNB</b>) दर्ज करें और 1 दबाकर अपना खाता बैलेंस स्क्रीन पर तुरंत देखें!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Tab 3: Affidavits & Form Templates */}
      {activeSubTab === 'affidavits' && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <span>✍️</span> ई-मित्र शपथ पत्र प्रारूप (Affidavit Templates)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              नीचे दिए गए सरकारी शपथ पत्र प्रारूपों को सीधे कॉपी करके एमएस वर्ड/नोटपैड में पेस्ट करें या प्रिंट निकालें।
            </p>
          </div>

          {EMITRA_AFFIDAVITS.map((aff, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-3 bg-pink-50/50 border-b border-pink-100 flex items-center justify-between">
                <h4 className="font-bold text-xs text-pink-900 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-pink-600" />
                  {aff.title}
                </h4>
                <button
                  onClick={() => copyAffidavit(aff.content, index)}
                  className="bg-white hover:bg-pink-100 text-pink-700 border border-pink-200 text-xs px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 shadow-sm transition-colors"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>कॉपी हो गया!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>कॉपी प्रारूप</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-3.5 bg-slate-50 text-xs font-mono text-slate-700 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {aff.content}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Main Tab 3: Official Rate List & Fee Calculator */}
      {activeSubTab === 'calculator' && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-pink-600" />
              ई-मित्र पारदर्शी रेट लिस्ट व एस्टीमेट कैलकुलेटर
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              सरकारी टोकन फीस + स्कैनिंग + प्रिंट + लेमिनेशन का सही बिल जानें ताकि कोई अतिरिक्त शुल्क न लगे।
            </p>

            <div className="space-y-3 mt-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">सेवा चुनें (Select Service):</label>
                <select
                  value={calcService}
                  onChange={e => setCalcService(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-pink-500"
                >
                  {EMITRA_SERVICES.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.nameHindi} — (सरकारी शुल्क: {s.govtFee})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">पासपोर्ट फोटो:</label>
                  <select
                    value={photoCount}
                    onChange={e => setPhotoCount(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value={0}>0 (कोई नहीं)</option>
                    <option value={2}>2 फोटो (₹40)</option>
                    <option value={4}>4 फोटो (₹80)</option>
                    <option value={8}>8 फोटो (₹100)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">प्रिंट पेज:</label>
                  <select
                    value={printPages}
                    onChange={e => setPrintPages(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value={0}>0 पेज</option>
                    <option value={1}>1 पेज (₹10)</option>
                    <option value={2}>2 पेज (₹20)</option>
                    <option value={5}>5 पेज (₹50)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">लेमिनेशन:</label>
                  <select
                    value={laminationCount}
                    onChange={e => setLaminationCount(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value={0}>0 (नहीं)</option>
                    <option value={1}>1 कार्ड (₹20)</option>
                    <option value={2}>2 कार्ड (₹40)</option>
                  </select>
                </div>
              </div>

              {/* Total Summary Box */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-3.5 mt-3">
                <div className="flex items-center justify-between text-xs text-slate-600 pb-2 border-b border-pink-200/60">
                  <span>सरकारी टोकन शुल्क:</span>
                  <span className="font-semibold text-slate-800">₹{estGovtFeeNum}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 py-1.5 border-b border-pink-200/60">
                  <span>ई-मित्र ऑनलाइन सर्विस चार्ज:</span>
                  <span className="font-semibold text-slate-800">₹{estKioskFeeNum}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 py-1.5 border-b border-pink-200/60">
                  <span>अतिरिक्त (फोटो + प्रिंट + लेमिनेशन):</span>
                  <span className="font-semibold text-slate-800">₹{(photoCount * 20) + (laminationCount * 20) + (printPages * 10)}</span>
                </div>
                <div className="flex items-center justify-between text-sm font-bold text-pink-700 pt-2">
                  <span>अनुमानित कुल लागत:</span>
                  <span className="text-base font-extrabold text-pink-700">₹{totalEstimatedCost}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
