export interface PresetAvatar {
  id: string;
  name: string;
  category: 'boys' | 'girls' | 'fun' | 'characters';
  svg: string;
}

// Crisp, lightweight, colorful SVG data URIs that render with 100% offline reliability
export const PRESET_AVATARS: PresetAvatar[] = [
  {
    id: 'avatar_stylish_boy',
    name: 'कूल बॉय (Cool Guy)',
    category: 'boys',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%233B82F6"/><circle cx="50" cy="46" r="22" fill="%23FFDCB6"/><path d="M30 38C30 25 40 18 50 18C60 18 70 25 70 38C65 31 56 31 50 31C44 31 35 31 30 38Z" fill="%23262626"/><rect x="36" y="42" width="10" height="7" rx="3" fill="%231E293B"/><rect x="54" y="42" width="10" height="7" rx="3" fill="%231E293B"/><line x1="46" y1="45" x2="54" y2="45" stroke="%231E293B" stroke-width="2"/><path d="M45 56C47 58 53 58 55 56" stroke="%23EA580C" stroke-width="2.5" stroke-linecap="round"/><path d="M22 92C25 76 36 68 50 68C64 68 75 76 78 92Z" fill="%231E40AF"/><path d="M50 68V78" stroke="%23EA580C" stroke-width="4"/></svg>`
  },
  {
    id: 'avatar_smart_guy',
    name: 'स्मार्ट जेंटल (Smart Gent)',
    category: 'boys',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%2310B981"/><circle cx="50" cy="45" r="21" fill="%23F7D0B3"/><path d="M32 36C34 22 46 19 50 19C60 19 68 25 68 36H32Z" fill="%234A2E18"/><circle cx="43" cy="44" r="2.5" fill="%231F2937"/><circle cx="57" cy="44" r="2.5" fill="%231F2937"/><path d="M46 54C48 57 52 57 54 54" stroke="%23B45309" stroke-width="2.5" stroke-linecap="round"/><path d="M24 92C26 75 36 67 50 67C64 67 74 75 76 92Z" fill="%23065F46"/><polygon points="50,67 46,78 54,78" fill="%23F59E0B"/></svg>`
  },
  {
    id: 'avatar_desi_rockstar',
    name: 'रॉकस्टार (Desi Rockstar)',
    category: 'boys',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%238B5CF6"/><circle cx="50" cy="46" r="22" fill="%23E8B896"/><path d="M28 35C28 20 40 16 50 16C62 16 72 22 72 35L66 33C60 27 50 26 42 30L28 35Z" fill="%2318181B"/><circle cx="42" cy="45" r="2.5" fill="%2318181B"/><circle cx="58" cy="45" r="2.5" fill="%2318181B"/><path d="M44 55C48 59 52 59 56 55" stroke="%239A3412" stroke-width="3" stroke-linecap="round"/><path d="M20 92C23 74 35 68 50 68C65 68 77 74 80 92Z" fill="%234C1D95"/></svg>`
  },
  {
    id: 'avatar_sweet_girl',
    name: 'प्यारी परी (Sweet Pari)',
    category: 'girls',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%23EC4899"/><circle cx="50" cy="46" r="21" fill="%23FED7AA"/><path d="M28 42C26 24 38 17 50 17C62 17 74 24 72 42C74 56 70 66 69 70C65 72 61 62 61 54C61 46 54 41 50 41C46 41 39 46 39 54C39 62 35 72 31 70C30 66 26 56 28 42Z" fill="%23312E81"/><circle cx="43" cy="45" r="3" fill="%231E1B4B"/><circle cx="57" cy="45" r="3" fill="%231E1B4B"/><circle cx="42" cy="44" r="1" fill="%23FFFFFF"/><circle cx="56" cy="44" r="1" fill="%23FFFFFF"/><path d="M45 55C47 58 53 58 55 55" stroke="%23E11D48" stroke-width="2.5" stroke-linecap="round"/><circle cx="37" cy="50" r="3" fill="%23FDA4AF" opacity="0.6"/><circle cx="63" cy="50" r="3" fill="%23FDA4AF" opacity="0.6"/><path d="M22 92C25 76 35 68 50 68C65 68 75 76 78 92Z" fill="%23BE185D"/><circle cx="33" cy="27" r="5" fill="%23F43F5E"/></svg>`
  },
  {
    id: 'avatar_modern_girl',
    name: 'स्टाइलिश क्वीन (Modern Queen)',
    category: 'girls',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%23F43F5E"/><circle cx="50" cy="46" r="21" fill="%23FDE047"/><path d="M27 45C25 22 40 16 50 16C60 16 75 22 73 45C75 58 65 64 62 58C58 48 42 48 38 58C35 64 25 58 27 45Z" fill="%231C1917"/><circle cx="42" cy="44" r="2.5" fill="%231C1917"/><circle cx="58" cy="44" r="2.5" fill="%231C1917"/><path d="M46 54C48 57 52 57 54 54" stroke="%23E11D48" stroke-width="3" stroke-linecap="round"/><path d="M22 92C25 75 36 68 50 68C64 68 75 75 78 92Z" fill="%23881337"/></svg>`
  },
  {
    id: 'avatar_cute_cat',
    name: 'कूल कैट (Swag Cat)',
    category: 'fun',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%23F59E0B"/><polygon points="26,45 32,20 48,34" fill="%23D97706"/><polygon points="74,45 68,20 52,34" fill="%23D97706"/><circle cx="50" cy="54" r="26" fill="%23FDE68A"/><polygon points="30,42 34,25 45,35" fill="%23F472B6"/><polygon points="70,42 66,25 55,35" fill="%23F472B6"/><rect x="33" y="47" width="14" height="9" rx="3" fill="%2318181B"/><rect x="53" y="47" width="14" height="9" rx="3" fill="%2318181B"/><line x1="47" y1="51" x2="53" y2="51" stroke="%2318181B" stroke-width="2"/><polygon points="48,61 52,61 50,64" fill="%23F43F5E"/><path d="M46 66C48 68 50 68 50 66C50 68 52 68 54 66" stroke="%2378350F" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: 'avatar_astronaut',
    name: 'एस्ट्रोनॉट (Astronaut)',
    category: 'fun',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%230F172A"/><circle cx="50" cy="46" r="26" fill="%23E2E8F0"/><circle cx="50" cy="46" r="22" fill="%2338BDF8"/><path d="M38 42C38 36 44 32 50 32C56 32 62 36 62 42C62 48 56 54 50 54C44 54 38 48 38 42Z" fill="%230284C7"/><path d="M42 38C44 36 48 36 50 38" stroke="%23BAE6FD" stroke-width="2" stroke-linecap="round"/><path d="M20 92C24 75 35 68 50 68C65 68 76 75 80 92Z" fill="%23CBD5E1"/><rect x="42" y="73" width="16" height="10" rx="3" fill="%232563EB"/></svg>`
  },
  {
    id: 'avatar_royal_crown',
    name: 'रॉयल किंग (Royal Crown)',
    category: 'characters',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%23D97706"/><circle cx="50" cy="52" r="24" fill="%23FFEDD5"/><path d="M28 36L34 18L50 28L66 18L72 36H28Z" fill="%23FACC15" stroke="%23B45309" stroke-width="2"/><circle cx="34" cy="18" r="3" fill="%23EF4444"/><circle cx="50" cy="28" r="3" fill="%233B82F6"/><circle cx="66" cy="18" r="3" fill="%2310B981"/><circle cx="43" cy="52" r="2.5" fill="%231F2937"/><circle cx="57" cy="52" r="2.5" fill="%231F2937"/><path d="M45 61C48 64 52 64 55 61" stroke="%23C2410C" stroke-width="2.5" stroke-linecap="round"/><path d="M22 92C25 78 36 72 50 72C64 72 75 78 78 92Z" fill="%23991B1B"/></svg>`
  },
  {
    id: 'avatar_heart_love',
    name: 'दिल दीवाना (Heart Lover)',
    category: 'characters',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%23FB7185"/><path d="M50 78C50 78 24 62 24 42C24 32 32 24 42 24C46 24 50 28 50 28C50 28 54 24 58 24C68 24 76 32 76 42C76 62 50 78 50 78Z" fill="%23E11D48"/><circle cx="40" cy="40" r="3" fill="%23FFFFFF"/><circle cx="60" cy="40" r="3" fill="%23FFFFFF"/><path d="M44 50C47 54 53 54 56 50" stroke="%23FFFFFF" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'avatar_robot_buddy',
    name: 'साइबर बडी (Robot Buddy)',
    category: 'characters',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%230284C7"/><rect x="28" y="32" width="44" height="34" rx="8" fill="%23E2E8F0"/><line x1="50" y1="20" x2="50" y2="32" stroke="%23E2E8F0" stroke-width="4"/><circle cx="50" cy="18" r="5" fill="%23F43F5E"/><rect x="36" y="42" width="10" height="7" rx="3" fill="%230284C7"/><rect x="54" y="42" width="10" height="7" rx="3" fill="%230284C7"/><line x1="42" y1="56" x2="58" y2="56" stroke="%230284C7" stroke-width="3" stroke-linecap="round"/><path d="M24 92C27 76 37 70 50 70C63 70 73 76 76 92Z" fill="%23475569"/></svg>`
  }
];

export const DEFAULT_AVATAR = PRESET_AVATARS[0].svg;
