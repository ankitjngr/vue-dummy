import { profiles, type Profile } from './site'

export const profilePhotos = [
  'images/optimized/3.webp', 'images/optimized/4.webp', 'images/optimized/5.webp', 'images/optimized/6.webp',
  'images/optimized/7.webp', 'images/optimized/8.webp', 'images/optimized/9.webp', 'images/optimized/10.webp',
  'images/optimized/11.webp', 'images/optimized/12.webp', 'images/optimized/13.webp', 'images/optimized/14.webp',
  'images/optimized/15.webp', 'images/optimized/16.webp', 'images/optimized/17.webp', 'images/optimized/18.webp',
  'images/optimized/19.webp', 'images/optimized/20.webp', 'images/optimized/21.webp', 'images/optimized/22.webp',
  'images/optimized/23.webp', 'images/optimized/24.webp', 'images/optimized/25.webp', 'images/optimized/26.webp',
  'images/optimized/27.webp', 'images/optimized/28.webp', 'images/optimized/29.webp', 'images/optimized/30.webp',
  'images/optimized/chatgpt.webp',
  'images/optimized/whatsapp-57.webp',
  'images/optimized/whatsapp-58.webp',
  'images/optimized/hero-image.webp',
  'images/optimized/hero-img.webp',
  'images/optimized/quan-nguyen.webp'
]

const profilePrice = (index: number) => `€${500 + (index % 101)}`
const outcallPrice = (index: number) => `€${650 + Math.round(index * 100 / 47)}`

export const vivastreetProfiles = [
  {
    name: 'Alexia',
    photo: 'images/vivastreet/alexia.webp',
    about: 'I am a sweet, easy-going and sexy woman, and I will ensure all your needs are met. Nothing is more important to me than making sure our experience is very sensual, naughty and memorable. You want to relax, have no stress or hurry, and enjoy a good time? Call me or text me to set an appointment. Here only for you. I am very clean, respectful and refined and would accept nothing less in return. I will treat you as I expect to be treated - with honesty, respect and discretion.'
  },
  {
    name: 'Alice',
    photo: 'images/vivastreet/alice.webp',
    about: 'I’m an attractive, intelligent and sophisticated woman with a stunning all-natural physique. I prioritise discretion and uphold the highest standards of confidentiality. If you’re in search of someone sexy and sweet, look no further. I’m a petite beauty with short hair and a perfectly athletic body. Brazilian, no rush, curvy, Latina, and undeniably beautiful.'
  },
  {
    name: 'Ella',
    photo: 'images/vivastreet/ella_new.webp',
    about: 'Would you like to meet me? I am a crazy, cheerful, open-minded, communicative and friendly person. I demand what I offer: respect and common sense. My services are top quality, with no rush and no unpleasant surprises. You will not regret the time spent with me; on the contrary, you will want to see me again, guaranteed. The pictures represent me completely. I look forward to helping you relax and forget everything that stresses you.'
  },
  {
    name: 'Ferna',
    photo: 'images/vivastreet/ferna.webp',
    about: 'Beautiful in Derby. Hi darling! I’m a lovely, friendly and attractive woman. I offer a warm welcome, great company and a relaxed atmosphere. Discreet, respectful and always with a beautiful smile. Looking forward to meeting you!'
  },
  {
    name: 'Geanina',
    photo: 'images/vivastreet/geanina.webp',
    about: 'Hello, dear ones! My name is Geanina. The photos are entirely my own. I am a sociable person with good manners; personal hygiene is very important to me, and I expect the same from you. I offer high-quality, unhurried services to gentlemen who are well-mannered and respectful. I also provide relaxation massages.'
  },
  {
    name: 'Imma',
    photo: 'images/vivastreet/imma.webp',
    about: 'If you’re looking for the highest quality experience, you’re in the right place. I hope to have a chance to play with you soon. I’m here waiting for you - the perfect blend of sensual and sweet. I am an educated, sophisticated, free-spirited person. I enjoy lively debate as much as carnality, and I excel in every category. My service is all about attention to detail. I will be attentive and carry out all your reasonable requests.'
  },
  {
    name: 'Jasmine',
    photo: 'images/vivastreet/jasmine.webp',
    about: 'Step into a world where secrets stay between us. I offer intimate companionship in a discreet and private environment. My presence is mysterious yet warm, creating an atmosphere that feels both exciting and safe. Every moment with me is personal, unhurried and unforgettable. Based in Croydon Town Centre, Croydon CR0.'
  },
  {
    name: 'Kelly',
    photo: 'images/vivastreet/kelly.webp',
    about: 'I’m calm, confident and naturally charming, with a warm personality that makes everything feel easy. I enjoy good conversation, soft laughter and an atmosphere that never feels forced. Relax, enjoy the mood and let everything happen naturally. Some charm doesn’t need an introduction.'
  },
  {
    name: 'Nina',
    photo: 'images/vivastreet/nina.webp',
    about: 'My name is Nina. I come from Japan, and spending time together will definitely be delightful for you. I have a sweet temperament and like to create warm and enjoyable moments. I am sincere, outgoing and easy to get along with. I always make people feel relaxed; we can chat happily and share lovely leisure time. I’m available all seven days a week.'
  },
  {
    name: 'Petite',
    photo: 'images/vivastreet/petite.webp',
    about: 'In the quiet, true connection is found. I offer a space free of judgement - calm, private and filled with genuine energy. My personality is thoughtful and easygoing, with a touch of laughter when it’s needed most. Every encounter is shaped by respect, warmth and understanding. My intention is simple: to help you feel relaxed, valued and seen.'
  },
  {
    name: 'Sally',
    photo: 'images/vivastreet/sally.webp',
    about: 'My body is all natural with delicate curves, and my skin is soft and warm. I love having good experiences and unforgettable moments, so talking to you won’t be a problem. I offer an elegant and excellent service without rushing. I will be very discreet about what happens between us. Give me a call - you won’t be disappointed.'
  },
  {
    name: 'Sama',
    photo: 'images/vivastreet/sama.webp',
    about: 'I have plenty of things that will make you go wild if that’s what you’re into, including domination and exotic lingerie, stockings and high heels. I am very clean and always completely shaved. I’m in a very nice and clean place so we can have a good time together. I’ll fulfil your sensual desires while assisting your body in de-stressing.'
  },
  {
    name: 'Timexa',
    photo: 'images/vivastreet/timexa.webp',
    about: 'Hi to everyone! Very friendly and open, I am ready to make everyone feel comfortable - that’s the most important part. If you’re looking for genuine companionship and meaningful moments, I’m excited to meet you. Let’s enjoy easygoing conversation, laughter and create a positive atmosphere together. Charming, fun and full of energy, I’m here to create a unique and memorable experience.'
  },
  {
    name: 'Vanessa',
    photo: 'images/vivastreet/vanessa.webp',
    about: 'I’m an independent, genuine and passionate companion who can be the perfect sexy partner and much more. I would love to make our experience together unforgettable and share fantasies and pleasure with smart, intelligent guests who are not afraid to enjoy the best in life. I have a great sense of humour and a warm personality. I’m very clean, discreet and located in a good private place.'
  }
] satisfies Array<Pick<Profile, 'name' | 'photo' | 'about'>>

export const profileCatalog: Profile[] = [
  ...profilePhotos.map((photo, i) => {
    const profile = profiles[i % profiles.length]
    return {
      ...profile,
      id: `${profile.id}-${i + 1}`,
      photo,
      city: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Liverpool', 'Glasgow', 'Edinburgh', 'Bristol', 'Cardiff', 'Sheffield'][i % 10],
      country: 'United Kingdom',
      price: profilePrice(i),
      outcallPrice: outcallPrice(i)
    }
  }),
  ...vivastreetProfiles.map((profile, i) => ({
    ...profiles[i % profiles.length],
    id: `VS-${i + 1}`,
    name: profile.name,
    about: profile.about,
    photo: profile.photo,
    city: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Liverpool', 'Glasgow', 'Edinburgh', 'Bristol', 'Cardiff', 'Sheffield'][i % 10],
    country: 'United Kingdom',
    price: profilePrice(profilePhotos.length + i),
    outcallPrice: outcallPrice(profilePhotos.length + i),
    location: 'Europe',
    adType: 'Agency',
    ethnicity: 'Any other Asian background',
    language: 'English',
    serviceFor: 'Men'
  }))
]
