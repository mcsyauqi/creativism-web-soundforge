// SoundForge Studio Site Data

export const siteInfo = {
  name: 'SoundForge Studio',
  tagline: 'Where Sound Meets Vision',
  description: 'Professional recording studio dengan world-class equipment dan experienced engineers. Your music deserves the best.',
  phone: '0812-SOUNDFORGE',
  email: 'book@soundforgestudio.id',
  instagram: '@soundforgestudio',
  location: 'South Jakarta, Indonesia',
  hours: '10:00 - 22:00 (extended hours by request)',
}

export const stats = [
  { value: '500+', label: 'Projects' },
  { value: '50+', label: 'Artists' },
  { value: '10', label: 'Years Experience' },
]

export const services = [
  {
    id: 'recording',
    icon: 'Mic',
    title: 'Recording',
    shortDesc: 'Multi-track recording dengan equipment premium',
    price: 'Rp 500.000/jam',
    minDuration: 'minimum 3 jam',
    includes: [
      'Access to Control Room + Live Room/Booth',
      'Professional engineer',
      'Premium microphones & preamps',
      'Unlimited tracks',
      'Raw session files',
    ],
    idealFor: 'Solo artists, bands, podcasters, voice over',
    rooms: 'Control Room A + Live Room (5 orang) atau Vocal Booth (solo)',
  },
  {
    id: 'mixing',
    icon: 'Sliders',
    title: 'Mixing',
    shortDesc: 'Balance, EQ, effects - buat track jadi kohesif',
    price: 'Rp 750.000 - 2.000.000/track',
    note: 'tergantung kompleksitas',
    process: [
      'Consultation about your vision',
      'Balance, EQ, compression, effects',
      'Up to 3 revisions',
      'Final stereo mix delivery',
    ],
    turnaround: '3-5 business days per track',
    formats: 'WAV, MP3, stems available',
  },
  {
    id: 'mastering',
    icon: 'Disc',
    title: 'Mastering',
    shortDesc: 'Final polish untuk release-ready sound',
    price: 'Rp 500.000/track',
    whatWeDo: [
      'Final EQ and dynamics',
      'Stereo enhancement',
      'Loudness optimization (Spotify, Apple, YouTube standards)',
      'Format conversion',
    ],
    includes: 'Master for all platforms + reference masters',
  },
  {
    id: 'production',
    icon: 'Music',
    title: 'Production',
    shortDesc: 'Full music production dari composing sampai final',
    price: 'Custom quote',
    scope: [
      'Songwriting & arrangement assistance',
      'Session musicians (if needed)',
      'Recording, mixing, mastering',
      'Project management',
    ],
    idealFor: 'Artists yang mau full-service dari lagu selesai',
  },
  {
    id: 'podcast',
    icon: 'Podcast',
    title: 'Podcast Production',
    shortDesc: 'Professional podcast recording & editing',
    editingPrice: 'Rp 300.000/episode',
    recordingPrice: 'Rp 400.000/jam',
    includes: 'Noise removal, EQ, compression, intro/outro, final mix',
  },
  {
    id: 'jingle',
    icon: 'Radio',
    title: 'Jingle & Sound Design',
    shortDesc: 'Audio untuk iklan, video, dan game',
    price: 'Custom quote',
    idealFor: 'Iklan, company profile video, game audio',
  },
]

export const packages = [
  {
    name: 'Single Release',
    description: 'Recording (8 jam) + Mixing + Mastering',
    price: 'Rp 5.500.000',
    savings: 'save Rp 1.000.000',
    popular: true,
  },
  {
    name: 'EP (5 tracks)',
    description: 'Recording + Mixing + Mastering untuk 5 lagu',
    price: 'Rp 20.000.000',
    savings: 'save Rp 5.000.000',
    popular: false,
  },
  {
    name: 'Podcast Starter',
    description: '5 episodes recording + editing',
    price: 'Rp 3.000.000',
    savings: null,
    popular: false,
  },
]

export const studioRooms = [
  {
    id: 'control-room-a',
    name: 'Control Room A',
    badge: 'Flagship',
    size: '40 sqm',
    description: 'Our flagship control room with world-class monitoring and SSL console.',
    features: [
      'SSL AWS 948 Console',
      'Genelec 8351 monitoring',
      'Fully treated acoustic',
      'Premium outboard gear',
    ],
    capacity: 'Engineer + up to 4 clients',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800',
  },
  {
    id: 'live-room',
    name: 'Live Room',
    badge: null,
    size: '50 sqm',
    description: 'Spacious live room with variable acoustics for full band recording.',
    features: [
      'Variable acoustics',
      'High ceiling',
      'Drum riser',
      'Iso booth connection',
    ],
    capacity: 'Full band (up to 6 musicians)',
    image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800',
  },
  {
    id: 'vocal-booth',
    name: 'Vocal Booth',
    badge: null,
    size: '8 sqm',
    description: 'Dead room treatment for pristine vocal and voice over recording.',
    features: [
      'Dead room treatment',
      'Premium vocal chain',
      'Artist-friendly vibe',
      'Perfect isolation',
    ],
    capacity: 'Solo artist',
    image: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800',
  },
]

export const equipment = {
  microphones: [
    'Neumann U87 Ai',
    'AKG C414 XLS',
    'Shure SM7B',
    'Royer R-121 (ribbon)',
    'Sennheiser MD 421',
  ],
  preamps: [
    'Neve 1073',
    'Universal Audio 610',
    'SSL VHD',
    'Avalon 737',
  ],
  daw: [
    'Pro Tools Ultimate',
    'Waves, FabFilter, Soundtoys',
    'Universal Audio UAD',
  ],
  monitoring: [
    'Genelec 8351',
    'Yamaha NS-10',
    'Auratone',
  ],
}

export const portfolio = [
  {
    id: 1,
    artist: 'Aruna',
    title: 'Midnight Dreams',
    type: 'album',
    genre: 'Pop',
    roles: ['Recorded', 'Mixed', 'Mastered'],
    credits: 'Full album, 10 tracks',
    achievement: null,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    audioSample: null,
  },
  {
    id: 2,
    artist: 'The Midnight Sons',
    title: 'Electric Soul',
    type: 'single',
    genre: 'Rock',
    roles: ['Mixed', 'Mastered'],
    credits: 'Single release',
    achievement: 'Charted at #5 Spotify Indonesia',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400',
    audioSample: null,
  },
  {
    id: 3,
    artist: 'DJ Quantum',
    title: 'Neon Nights EP',
    type: 'ep',
    genre: 'Hip Hop',
    roles: ['Mixed', 'Mastered'],
    credits: '5 track EP',
    achievement: null,
    image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400',
    audioSample: null,
  },
  {
    id: 4,
    artist: 'Sarah Wijaya',
    title: 'Acoustic Sessions',
    type: 'album',
    genre: 'Jazz',
    roles: ['Recorded', 'Mixed', 'Mastered'],
    credits: 'Live recording, 8 tracks',
    achievement: null,
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400',
    audioSample: null,
  },
  {
    id: 5,
    artist: 'Tech Talk ID',
    title: 'Weekly Tech Podcast',
    type: 'podcast',
    genre: 'Podcast',
    roles: ['Recorded', 'Edited'],
    credits: '50+ episodes',
    achievement: 'Top 10 Tech Podcast Indonesia',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400',
    audioSample: null,
  },
  {
    id: 6,
    artist: 'Bank Central',
    title: 'Corporate Jingle',
    type: 'jingle',
    genre: 'Jingle',
    roles: ['Produced', 'Mixed', 'Mastered'],
    credits: 'TV, Radio, Digital',
    achievement: null,
    image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400',
    audioSample: null,
  },
]

export const engineers = [
  {
    id: 1,
    name: 'Raka Pratama',
    role: 'Head Engineer / Owner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    credits: '500+ projects, worked with major Indonesian artists',
    specialties: ['Rock', 'Pop', 'Live Recording'],
    quote: 'Great sound starts with understanding the artist\'s vision.',
    social: {
      instagram: '@rakapratama',
      linkedin: 'rakapratama',
    },
  },
  {
    id: 2,
    name: 'Dian Kusuma',
    role: 'Mixing Engineer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    credits: 'Specializes in hip hop & electronic music',
    specialties: ['Hip Hop', 'EDM', 'Modern Production'],
    quote: 'Every mix tells a story. My job is to make sure it\'s heard clearly.',
    social: {
      instagram: '@diankusuma',
      linkedin: 'diankusuma',
    },
  },
  {
    id: 3,
    name: 'Andi Wijaya',
    role: 'Recording Engineer / Producer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    credits: 'Session musician turned engineer',
    specialties: ['Jazz', 'Acoustic', 'Live Bands'],
    quote: 'The best recordings happen when artists feel comfortable.',
    social: {
      instagram: '@andiwijaya',
      linkedin: 'andiwijaya',
    },
  },
]

export const sessionMusicians = [
  { instrument: 'Drums', name: 'Available on request' },
  { instrument: 'Bass', name: 'Available on request' },
  { instrument: 'Guitar', name: 'Available on request' },
  { instrument: 'Keys/Piano', name: 'Available on request' },
  { instrument: 'Strings', name: 'Available on request' },
]

export const testimonials = [
  {
    id: 1,
    name: 'Maya Indira',
    role: 'Solo Artist',
    content: 'SoundForge helped me bring my vision to life. The team understood exactly what I wanted and delivered beyond expectations.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
  },
  {
    id: 2,
    name: 'Budi Hartono',
    role: 'Band Manager, The Midnight Sons',
    content: 'Professional, experienced, and the equipment is world-class. We\'ve recorded 3 albums here and always come back.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
  },
  {
    id: 3,
    name: 'Lisa Chen',
    role: 'Podcast Host',
    content: 'The podcast production service is amazing. They handle everything from recording to final edit. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
  },
]

export const clientLogos = [
  'Universal Music',
  'Sony Music Indonesia',
  'Spotify',
  'Kompas TV',
  'RCTI',
  'Detik.com',
  'Bank Central',
  'Tokopedia',
]

export const faqs = [
  {
    question: 'Berapa harus bayar di depan?',
    answer: 'Kami membutuhkan deposit 50% untuk konfirmasi booking. Sisa pembayaran dilakukan setelah sesi selesai.',
  },
  {
    question: 'Bisa bawa producer sendiri?',
    answer: 'Tentu! Anda bisa membawa producer atau engineer sendiri. Kami juga menyediakan engineer in-house jika diperlukan.',
  },
  {
    question: 'File format apa yang diterima?',
    answer: 'Kami menerima semua format audio standar: WAV, AIFF, MP3. Untuk mixing, kami prefer file WAV 24-bit/48kHz atau lebih tinggi.',
  },
  {
    question: 'Berapa lama proses mixing?',
    answer: 'Turnaround time mixing adalah 3-5 hari kerja per track, termasuk hingga 3 revisi.',
  },
  {
    question: 'Apakah bisa extended hours?',
    answer: 'Ya, kami bisa mengakomodasi extended hours dengan request minimal 48 jam sebelumnya.',
  },
]
