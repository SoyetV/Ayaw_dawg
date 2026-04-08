export const ME = {
  id: 0,
  name: 'Biscuit',
  breed: 'Golden Retriever',
  age: '3 yrs',
  gender: 'Male',
  location: 'Cebu City',
  energy: 'High',
  size: 'Large',
  vaccinated: true,
  bio: '🌊 Beach lover. Zoomies enthusiast. Professional treat beggar. Looking for a running buddy around Cebu City!',
  avatar: 'https://placedog.net/120/120?id=1',
  cover: 'https://placedog.net/900/300?id=99',
  friends: 142,
  posts: 38,
  playdates: 12,
  photos: Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+2}`),
};

export const DOGS = [
  { id:1,  name:'Max',    breed:'Labrador',         age:'2 yrs', gender:'Male',   location:'Cebu City',  energy:'High',     size:'Large',  vaccinated:true,  avatar:`https://placedog.net/200/200?id=10`, cover:`https://placedog.net/900/300?id=88`, bio:'🌊 Born to run, bred to swim! Beach pup looking for adventure buddies.',  friends:89,  posts:24, playdates:7,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+10}`) },
  { id:2,  name:'Luna',   breed:'Shih Tzu',         age:'4 yrs', gender:'Female', location:'Mandaue',    energy:'Medium',   size:'Small',  vaccinated:true,  avatar:`https://placedog.net/200/200?id=20`, cover:`https://placedog.net/900/300?id=77`, bio:'💅 Pampered princess who loves spa days and park walks.',               friends:204, posts:61, playdates:15, photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+20}`) },
  { id:3,  name:'Coco',   breed:'Pomeranian',       age:'1 yr',  gender:'Female', location:'Lapu-Lapu',  energy:'High',     size:'Small',  vaccinated:true,  avatar:`https://placedog.net/200/200?id=30`, cover:`https://placedog.net/900/300?id=66`, bio:'🎂 Just turned 1! Looking for playdate pals my size.',                  friends:53,  posts:18, playdates:4,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+30}`) },
  { id:4,  name:'Rusty',  breed:'Beagle',           age:'2 yrs', gender:'Male',   location:'Cebu City',  energy:'High',     size:'Medium', vaccinated:true,  avatar:`https://placedog.net/200/200?id=40`, cover:`https://placedog.net/900/300?id=55`, bio:'👃 Nose always to the ground. Explorer by nature.',                     friends:77,  posts:32, playdates:9,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+40}`) },
  { id:5,  name:'Bella',  breed:'Poodle',           age:'3 yrs', gender:'Female', location:'Talisay',    energy:'Medium',   size:'Medium', vaccinated:true,  avatar:`https://placedog.net/200/200?id=50`, cover:`https://placedog.net/900/300?id=44`, bio:'🌸 Sophisticated, gentle, and loves cuddles.',                          friends:118, posts:45, playdates:11, photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+50}`) },
  { id:6,  name:'Zeus',   breed:'Husky',            age:'4 yrs', gender:'Male',   location:'Mandaue',    energy:'Very High',size:'Large',  vaccinated:true,  avatar:`https://placedog.net/200/200?id=60`, cover:`https://placedog.net/900/300?id=33`, bio:'❄️ Sled dog in a tropical country. Chaos is my middle name.',           friends:95,  posts:27, playdates:6,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+60}`) },
  { id:7,  name:'Mochi',  breed:'Maltese',          age:'1 yr',  gender:'Female', location:'Cebu City',  energy:'Medium',   size:'Small',  vaccinated:false, avatar:`https://placedog.net/200/200?id=70`, cover:`https://placedog.net/900/300?id=22`, bio:'🍡 Fluffy cloud who loves morning walks.',                              friends:34,  posts:12, playdates:2,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+70}`) },
  { id:8,  name:'Theo',   breed:'Golden Retriever', age:'5 yrs', gender:'Male',   location:'Lapu-Lapu',  energy:'High',     size:'Large',  vaccinated:true,  avatar:`https://placedog.net/200/200?id=80`, cover:`https://placedog.net/900/300?id=11`, bio:'🏅 Professional frisbee catcher. Weekend hiking buddy needed!',         friends:162, posts:58, playdates:18, photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+80}`) },
  { id:9,  name:'Daisy',  breed:'Dalmatian',        age:'2 yrs', gender:'Female', location:'Cebu City',  energy:'Very High',size:'Large',  vaccinated:true,  avatar:`https://placedog.net/200/200?id=90`, cover:`https://placedog.net/900/300?id=98`, bio:'🎨 Spotted and proud! Racing your shadow at the park.',                  friends:71,  posts:22, playdates:5,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+90}`) },
  { id:10, name:'Bruno',  breed:'Bulldog',          age:'3 yrs', gender:'Male',   location:'Mandaue',    energy:'Low',      size:'Medium', vaccinated:true,  avatar:`https://placedog.net/200/200?id=100`,cover:`https://placedog.net/900/300?id=97`, bio:'😴 Nap connoisseur. Slow walks preferred. Snacks mandatory.',            friends:49,  posts:14, playdates:3,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+100}`)},
  { id:11, name:'Nala',   breed:'Border Collie',    age:'1 yr',  gender:'Female', location:'Talisay',    energy:'Very High',size:'Medium', vaccinated:true,  avatar:`https://placedog.net/200/200?id=110`,cover:`https://placedog.net/900/300?id=96`, bio:'🧠 Smartest pup in the room. Agility training everyday.',               friends:28,  posts:9,  playdates:2,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+110}`)},
  { id:12, name:'Pepper', breed:'Dachshund',        age:'6 yrs', gender:'Male',   location:'Cebu City',  energy:'Medium',   size:'Small',  vaccinated:true,  avatar:`https://placedog.net/200/200?id=120`,cover:`https://placedog.net/900/300?id=95`, bio:'🌶️ Long dog. Short legs. Big personality.',                             friends:83,  posts:31, playdates:8,  photos:Array.from({length:6},(_,i)=>`https://placedog.net/200/200?id=${i+120}`)},
];

export const POSTS = [
  { id:1, dog: DOGS[0], time:'2 hours ago', text:'Had the best beach run this morning! 🌊 Anyone else love splashing in the waves? Looking for a beach buddy this weekend! #BeachDog #CebuPups', images:[`https://placedog.net/700/460?id=10`], wags:42, comments:8, shares:3 },
  { id:2, dog: DOGS[1], time:'5 hours ago', text:'Just got my pawdicure done! 💅🐾 Feeling fabulous and ready to strut at the park. Who wants to have a playdate at SRP this Saturday?', images:[`https://placedog.net/350/350?id=21`,`https://placedog.net/350/350?id=22`], wags:118, comments:24, shares:11 },
  { id:3, dog: DOGS[2], time:'Yesterday',   text:"First birthday! 🎂🎉 My hoomans threw me a ruff-tastic party! Thank you for all the birthday wags! 🐾💛", images:[`https://placedog.net/700/460?id=31`], wags:306, comments:72, shares:28 },
  { id:4, dog: DOGS[3], time:'2 days ago',  text:'Sniffed out the BEST trail at Busay today 👃 My nose never lies. Who wants to explore next weekend? #TrailDog #BeagleNose', images:[], wags:29, comments:6, shares:2 },
  { id:5, dog: DOGS[7], time:'3 days ago',  text:'🥏 NEW PERSONAL RECORD — caught 12 frisbees in a row without dropping! Training hard for the Cebu Dog Games. Wish me luck! 🏅', images:[`https://placedog.net/700/460?id=80`], wags:87, comments:19, shares:7 },
];

export const CONVERSATIONS = [
  { id:1, dog: DOGS[0], lastMsg:'Want to meet at SRP this Saturday?',      time:'2m',  unread:true,  messages:[
    { from:'them', text:"Hey Biscuit! 🐾 Wanna do a playdate this weekend?", time:'10:02 AM' },
    { from:'me',   text:'Hey Max!! Yes definitely! Where are you thinking? 🎾', time:'10:05 AM' },
    { from:'them', text:"SRP dog area? It's usually not too crowded in the morning 🌅", time:'10:06 AM' },
    { from:'me',   text:'Perfect!! Saturday at 7am? 🐕', time:'10:08 AM' },
    { from:'them', text:'Want to meet at SRP this Saturday? 7am works great! See you there 🐾', time:'10:10 AM' },
  ]},
  { id:2, dog: DOGS[1], lastMsg:'Haha Biscuit is so cute! 😂',              time:'1h',  unread:true,  messages:[
    { from:'them', text:'Biscuit!! I saw your beach post omg 😍', time:'9:00 AM' },
    { from:'me',   text:'Haha thanks Luna!! You should come next time 🌊', time:'9:05 AM' },
    { from:'them', text:'Haha Biscuit is so cute! 😂', time:'9:07 AM' },
  ]},
  { id:3, dog: DOGS[2], lastMsg:'Happy birthday to me! 🎂',                 time:'3h',  unread:true,  messages:[
    { from:'them', text:'Happy birthday to me! 🎂🎉', time:'8:00 AM' },
    { from:'me',   text:'Happy birthday Coco!! 🎁🐾', time:'8:15 AM' },
  ]},
  { id:4, dog: DOGS[3], lastMsg:'See you at the park! 🐾',                  time:'Yesterday', unread:false, messages:[
    { from:'me',   text:'Hey Rusty, park tomorrow?', time:'Yesterday' },
    { from:'them', text:'See you at the park! 🐾', time:'Yesterday' },
  ]},
  { id:5, dog: DOGS[4], lastMsg:"Let's do a beach run next week",            time:'Mon', unread:false, messages:[
    { from:'them', text:"Let's do a beach run next week", time:'Mon' },
  ]},
];

export const STORIES = [
  { id:1, dog: DOGS[0], img:`https://placedog.net/300/500?id=10` },
  { id:2, dog: DOGS[1], img:`https://placedog.net/300/500?id=20` },
  { id:3, dog: DOGS[2], img:`https://placedog.net/300/500?id=30` },
  { id:4, dog: DOGS[3], img:`https://placedog.net/300/500?id=40` },
  { id:5, dog: DOGS[4], img:`https://placedog.net/300/500?id=50` },
];

export const EVENTS = [
  { id:1, title:'SRP Dog Park Meetup',  day:'SAT', date:'12', time:'8:00 AM',  location:'Cebu City' },
  { id:2, title:'Beach Run – Mactan',   day:'SUN', date:'13', time:'6:30 AM',  location:'Lapu-Lapu' },
  { id:3, title:'Puppy Agility Course', day:'WED', date:'16', time:'4:00 PM',  location:'Talisay' },
];

export const TAGS = ['#CebuPups','#BeachDog','#PlaydateCebu','#AdoptDontShop','#DogMom','#GoldenHour','#FitDog','#PawLife'];
