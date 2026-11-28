import React, { useState, useRef } from 'react';
import { 
  X, Check, Camera, Upload, Sparkles, User as UserIcon, Heart, 
  ShieldCheck, RefreshCw, AlertCircle, Trash2, Image as ImageIcon, AtSign
} from 'lucide-react';
import { PRESET_AVATARS, DEFAULT_AVATAR, PresetAvatar } from '../data/presetAvatars';

export interface UserProfile {
  username: string;
  nickname: string;
  avatar: string; // URL, data URL or preset svg
  bio: string;
  avatarType: 'preset' | 'custom' | 'google';
  updatedAt?: string;
}

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (updated: UserProfile) => Promise<void> | void;
  isSaving?: boolean;
  currentUserEmail?: string | null;
  googlePhotoUrl?: string | null;
  onGoogleSignIn?: () => void;
}

export default function UserProfileModal({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  isSaving = false,
  currentUserEmail,
  googlePhotoUrl,
  onGoogleSignIn,
}: UserProfileModalProps) {
  const [username, setUsername] = useState(profile.username || 'user_' + Math.floor(1000 + Math.random() * 9000));
  const [nickname, setNickname] = useState(profile.nickname || '');
  const [bio, setBio] = useState(profile.bio || 'Muskan AI ka pyara dost 🥰');
  const [currentAvatar, setCurrentAvatar] = useState(profile.avatar || DEFAULT_AVATAR);
  const [avatarType, setAvatarType] = useState<'preset' | 'custom' | 'google'>(profile.avatarType || 'preset');
  const [avatarCategory, setAvatarCategory] = useState<'all' | 'boys' | 'girls' | 'fun' | 'characters'>('all');
  const [activeAvatarTab, setActiveAvatarTab] = useState<'presets' | 'upload'>('presets');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Username validation: letters, numbers, underscores, min 3, max 30
  const isUsernameValid = /^[a-zA-Z0-9_]{3,30}$/.test(username.trim());

  // Handle image upload with canvas resizing to 200x200 JPEG thumbnail
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);

    // Limit to 5MB raw file before compression
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('फ़ाइल बहुत बड़ी है (कृपया 5MB से कम आकार की तस्वीर चुनें)');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setUploadError('कृपया केवल इमेज (JPG, PNG, WebP) फ़ाइल चुनें');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Create canvas to crop and compress to a square 200x200 thumbnail
        const canvas = document.createElement('canvas');
        const size = 200;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setUploadError('इमेज प्रोसेस नहीं हो सकी');
          return;
        }

        // Center crop math
        const minDim = Math.min(img.width, img.height);
        const sx = (img.width - minDim) / 2;
        const sy = (img.height - minDim) / 2;

        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);

        // Export as clean, optimized JPEG base64 (approx ~15KB - 25KB)
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.88);
        setCurrentAvatar(compressedDataUrl);
        setAvatarType('custom');
      };
      img.onerror = () => {
        setUploadError('फ़ोटो लोड करने में त्रुटि हुई');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);

    // Reset input
    if (e.target) e.target.value = '';
  };

  const handleSelectPreset = (preset: PresetAvatar) => {
    setCurrentAvatar(preset.svg);
    setAvatarType('preset');
    setUploadError(null);
  };

  const handleUseGooglePhoto = () => {
    if (googlePhotoUrl) {
      setCurrentAvatar(googlePhotoUrl);
      setAvatarType('google');
      setUploadError(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isUsernameValid) return;

    const updatedProfile: UserProfile = {
      username: username.trim(),
      nickname: nickname.trim() || username.trim(),
      avatar: currentAvatar,
      bio: bio.trim(),
      avatarType: avatarType,
      updatedAt: new Date().toISOString()
    };

    await onSaveProfile(updatedProfile);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 800);
  };

  const filteredPresets = PRESET_AVATARS.filter(a => 
    avatarCategory === 'all' || a.category === avatarCategory
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] shadow-2xl overflow-hidden flex flex-col border border-pink-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shadow-inner">
              <UserIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold leading-tight">मेरा प्रोफ़ाइल (User Profile)</h3>
              <p className="text-[11px] text-pink-100">यूज़रनेम और अपनी पसंद का अवतार चुनें या अपलोड करें</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
            title="बंद करें"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* Top Live Preview Banner */}
          <div className="bg-gradient-to-br from-pink-50 via-rose-50/50 to-amber-50/40 border border-pink-200 rounded-2xl p-3.5 flex items-center gap-3.5 shadow-sm">
            <div className="relative group flex-shrink-0">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-pink-400 shadow-md bg-white">
                <img 
                  src={currentAvatar} 
                  alt="Avatar Preview" 
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => setActiveAvatarTab('upload')}
                className="absolute -bottom-1 -right-1 bg-pink-600 hover:bg-pink-700 text-white p-1 rounded-full shadow transition-transform active:scale-90"
                title="फोटो बदलें"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-sm text-slate-800 truncate">
                  {nickname.trim() || 'नाम डालें'}
                </h4>
                <span className="text-[10px] text-pink-700 bg-pink-100 font-mono px-1.5 py-0.2 rounded-md font-semibold">
                  @{username.trim() || 'username'}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate mt-0.5">{bio || 'कोई बायो नहीं'}</p>
              <div className="flex items-center gap-2 mt-1.5 text-[10px] text-emerald-700 font-medium">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>ऑनलाइन</span>
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500 capitalize">
                  {avatarType === 'preset' ? '🎨 गैलरी अवतार' : avatarType === 'custom' ? '📸 कस्टम फ़ोटो' : '🌐 गूगल फ़ोटो'}
                </span>
              </div>
            </div>
          </div>

          {/* Section 1: Username & Nickname Form Inputs */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between mb-1">
                <span className="flex items-center gap-1">
                  <AtSign className="w-3.5 h-3.5 text-pink-600" />
                  यूज़रनेम (Username) <span className="text-red-500">*</span>
                </span>
                <span className="text-[10px] text-slate-400 font-normal">
                  (केवल a-z, 0-9, _ और 3-30 अक्षर)
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-mono font-bold">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                  placeholder="e.g. rahul_cool, jaan_99"
                  maxLength={30}
                  className={`w-full pl-7 pr-3 py-2 bg-slate-50 border rounded-xl text-xs font-mono text-slate-800 focus:outline-none transition-all ${
                    isUsernameValid 
                      ? 'border-slate-300 focus:border-pink-500 focus:ring-1 focus:ring-pink-500' 
                      : 'border-red-400 bg-red-50/30 text-red-700'
                  }`}
                />
              </div>
              {!isUsernameValid && (
                <p className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  यूज़रनेम कम से कम 3 अक्षरों का होना चाहिए और केवल अंग्रेजी अक्षर/अंक मान्य हैं।
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  मुस्कान आपको क्या बुलाए (Nickname):
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={e => setNickname(e.target.value)}
                  placeholder="जैसे: राहुल, बाबू, जान..."
                  maxLength={50}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                />
                <p className="text-[10px] text-slate-400 mt-0.5">मुस्कान इसी नाम से आपसे मीठी बातें करेगी 🥰</p>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  स्टेटस / बायो (Bio):
                </label>
                <input
                  type="text"
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  placeholder="अपने बारे में 1 पंक्ति लिखें..."
                  maxLength={100}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Avatar Picker & Upload Tabs */}
          <div className="pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                अवतार का चयन या अपलोड (Avatar):
              </span>

              {/* Sub tabs: Presets vs Upload */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveAvatarTab('presets')}
                  className={`px-2.5 py-1 rounded-md text-[11px] transition-all flex items-center gap-1 ${
                    activeAvatarTab === 'presets' 
                      ? 'bg-white text-pink-600 font-bold shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ImageIcon className="w-3 h-3" /> गैलरी
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAvatarTab('upload')}
                  className={`px-2.5 py-1 rounded-md text-[11px] transition-all flex items-center gap-1 ${
                    activeAvatarTab === 'upload' 
                      ? 'bg-white text-pink-600 font-bold shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Upload className="w-3 h-3" /> फ़ोटो अपलोड
                </button>
              </div>
            </div>

            {/* TAB A: Presets Gallery */}
            {activeAvatarTab === 'presets' && (
              <div className="space-y-2.5">
                {/* Category Pills */}
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {[
                    { id: 'all', label: 'सभी (All)' },
                    { id: 'boys', label: 'बॉयज़ 👨' },
                    { id: 'girls', label: 'गर्ल्स 👩' },
                    { id: 'fun', label: 'मज़ेदार 🐱' },
                    { id: 'characters', label: 'शाही व रोबोट 👑' },
                  ].map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setAvatarCategory(cat.id as any)}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap transition-colors border ${
                        avatarCategory === cat.id
                          ? 'bg-pink-500 text-white border-pink-500'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Grid of Preset Avatars */}
                <div className="grid grid-cols-5 gap-2.5 max-h-48 overflow-y-auto p-1 bg-slate-50 rounded-2xl border border-slate-200">
                  {filteredPresets.map(preset => {
                    const isSelected = currentAvatar === preset.svg;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`group relative rounded-2xl p-1 transition-all flex flex-col items-center justify-center ${
                          isSelected 
                            ? 'ring-2 ring-pink-500 bg-pink-100/70 scale-105 shadow-sm' 
                            : 'hover:bg-white hover:shadow-sm opacity-80 hover:opacity-100'
                        }`}
                        title={preset.name}
                      >
                        <div className="w-12 h-12 rounded-full overflow-hidden shadow-inner bg-white">
                          <img src={preset.svg} alt={preset.name} className="w-full h-full object-cover" />
                        </div>
                        {isSelected && (
                          <span className="absolute top-0 right-0 bg-pink-600 text-white rounded-full p-0.5 shadow">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                        <span className="text-[9px] text-slate-600 truncate max-w-full mt-1 font-medium">
                          {preset.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB B: Custom Photo Upload */}
            {activeAvatarTab === 'upload' && (
              <div className="space-y-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-pink-300 hover:border-pink-500 hover:bg-pink-50/50 rounded-2xl p-4 cursor-pointer transition-all flex flex-col items-center justify-center gap-2 group"
                >
                  <div className="w-12 h-12 rounded-full bg-pink-100 group-hover:bg-pink-200 text-pink-600 flex items-center justify-center transition-colors">
                    <Upload className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-pink-700 block">
                      डिवाइस से फ़ोटो चुनें (Click to Upload)
                    </span>
                    <span className="text-[10px] text-slate-400">
                      JPG, PNG, WebP (मुस्कान इसे अपने आप सुंदर गोल अवतार बना लेगी)
                    </span>
                  </div>
                </div>

                {uploadError && (
                  <p className="text-[11px] text-red-500 flex items-center justify-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5" /> {uploadError}
                  </p>
                )}

                {/* If Google Photo available */}
                {googlePhotoUrl && (
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs text-slate-600">या अपनी गूगल प्रोफ़ाइल फोटो लगाएं:</span>
                    <button
                      type="button"
                      onClick={handleUseGooglePhoto}
                      className="px-2.5 py-1 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm"
                    >
                      <img src={googlePhotoUrl} alt="Google" className="w-4 h-4 rounded-full" />
                      <span>Google Photo</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Section 3: Cloud Sync / Storage Info */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <div>
                {currentUserEmail ? (
                  <>
                    <span className="font-semibold text-emerald-800">क्लाउड सिंक चालू: </span>
                    <span className="text-[11px] text-slate-500">{currentUserEmail}</span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold text-slate-800">लोकल प्रोफ़ाइल: </span>
                    <span className="text-[11px] text-slate-500">डिवाइस में सुरक्षित है</span>
                  </>
                )}
              </div>
            </div>

            {!currentUserEmail && onGoogleSignIn && (
              <button
                type="button"
                onClick={onGoogleSignIn}
                className="text-[10px] bg-white border border-pink-200 hover:bg-pink-50 text-pink-600 font-bold px-2.5 py-1 rounded-lg transition-colors shadow-sm"
              >
                क्लाउड से जोड़ें ☁️
              </button>
            )}
          </div>
        </form>

        {/* Modal Footer with Actions */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors"
          >
            रद्द करें (Cancel)
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!isUsernameValid || isSaving}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-md flex items-center gap-1.5 transition-all ${
              saveSuccess 
                ? 'bg-emerald-600' 
                : isUsernameValid && !isSaving 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 active:scale-95' 
                  : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            {isSaving ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>सहेज रहे हैं...</span>
              </>
            ) : saveSuccess ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>प्रोफ़ाइल सुरक्षित हो गई! 🎉</span>
              </>
            ) : (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>प्रोफ़ाइल सेव करें (Save Profile)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
