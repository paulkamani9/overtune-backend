/**
 * Sample Data for OverTune
 * Use this to populate your MongoDB database with initial lesson data
 */

const sampleLessons = [
  {
    subject: "Piano for Beginners",
    description:
      "Learn the fundamentals of piano playing with our expert instructors",
    location: "Online",
    price: 45.0,
    spaces: 10,
    date: new Date("2026-01-15T10:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXVzaWN8ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Guitar Intermediate",
    description: "Take your guitar skills to the next level",
    location: "London, UK",
    price: 50.0,
    spaces: 8,
    date: new Date("2026-01-22T14:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bXVzaWN8ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Vocal Training",
    description: "Improve your singing technique and vocal range",
    location: "Online",
    price: 40.0,
    spaces: 15,
    date: new Date("2026-01-28T18:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bXVzaWN8ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Drums for Kids",
    description: "Fun and engaging drum lessons for children aged 6-12",
    location: "Manchester, UK",
    price: 35.0,
    spaces: 6,
    date: new Date("2026-02-05T15:30:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Violin Masterclass",
    description: "Advanced violin techniques for experienced players",
    location: "Online",
    price: 60.0,
    spaces: 5,
    date: new Date("2026-02-12T16:00:00"),
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1677545820818-f1639f3e5b65?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bXVzaWN8ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Music Theory Basics",
    description: "Understand the fundamentals of music theory",
    location: "Birmingham, UK",
    price: 30.0,
    spaces: 20,
    date: new Date("2026-02-18T13:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Saxophone Jazz",
    description: "Learn jazz improvisation on the saxophone",
    location: "Online",
    price: 55.0,
    spaces: 7,
    date: new Date("2026-02-25T19:00:00"),
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1681335986095-5a9585e77246?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Bass Guitar Fundamentals",
    description: "Master the bass guitar from scratch",
    location: "Leeds, UK",
    price: 42.0,
    spaces: 9,
    date: new Date("2026-03-04T17:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1445375011782-2384686778a0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Flute for All Ages",
    description:
      "Enjoy learning the flute in a supportive group environment, suitable for all ages and levels.",
    location: "Edinburgh, UK",
    price: 38.0,
    spaces: 12,
    date: new Date("2026-03-11T11:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1698912128401-218e23515ee4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zmx1dGV8ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "DJ Mixing Essentials",
    description:
      "Explore the art of DJ mixing and music production with hands-on lessons using professional equipment.",
    location: "Online",
    price: 48.0,
    spaces: 10,
    date: new Date("2026-03-18T20:00:00"),
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1664699106229-1bc773380c35?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Choir Singing",
    description:
      "Join our community choir and learn to sing harmoniously with others in a fun, social setting.",
    location: "Liverpool, UK",
    price: 25.0,
    spaces: 25,
    date: new Date("2026-03-25T18:30:00"),
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1663089943900-ef097f66bebc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hvaXJ8ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Electronic Music Composition",
    description:
      "Create your own electronic music tracks using the latest software and guidance from experienced producers.",
    location: "Online",
    price: 65.0,
    spaces: 8,
    date: new Date("2026-04-01T14:30:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Classical Cello Ensemble",
    description:
      "Experience the joy of ensemble playing in a classical cello group, open to intermediate and advanced players.",
    location: "Cambridge, UK",
    price: 55.0,
    spaces: 6,
    date: new Date("2026-04-08T15:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1603584915335-d612257071b0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2VsbG98ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Beginner Ukulele Jam",
    description:
      "Start your musical journey with the ukulele in a relaxed, friendly online group setting.",
    location: "Online",
    price: 20.0,
    spaces: 20,
    date: new Date("2026-01-10T12:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1508461235343-942692734024?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHVrdWxlbGV8ZW58MHx8MHx8fDA%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Hip-Hop Beatmaking Workshop",
    description:
      "Learn to craft your own hip-hop beats using digital audio workstations and creative sampling.",
    location: "Bristol, UK",
    price: 50.0,
    spaces: 10,
    date: new Date("2026-04-15T16:30:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1647743483514-7589a2a4c250?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGlwJTIwaG9wfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Jazz Piano Improvisation",
    description:
      "Unlock the secrets of jazz improvisation and chord voicings on the piano with expert guidance.",
    location: "Online",
    price: 60.0,
    spaces: 8,
    date: new Date("2026-01-20T17:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1512053459797-38c3a066cabd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8amF6enxlbnwwfHwwfHx8MA%3D%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Rock Band Experience",
    description:
      "Join a real band, rehearse classic rock songs, and perform live at a local venue.",
    location: "Glasgow, UK",
    price: 70.0,
    spaces: 5,
    date: new Date("2026-04-22T19:30:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1504637929313-c8eebe7c27af?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJvY2slMjBiYW5kfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Indian Classical Sitar",
    description:
      "Explore the mesmerizing world of Indian classical music through hands-on sitar lessons.",
    location: "Online",
    price: 65.0,
    spaces: 7,
    date: new Date("2026-02-08T13:30:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1739249432260-0bcfdc382e5c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGluZGlhbiUyMHNpdGFyfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Film Scoring Basics",
    description:
      "Learn how to compose music for film and media, covering orchestration, mood, and digital tools.",
    location: "London, UK",
    price: 80.0,
    spaces: 6,
    date: new Date("2026-03-15T10:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1483000805330-4eaf0a0d82da?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Folk Fiddle Tunes",
    description:
      "Dive into lively folk fiddle music from around the world in a fun, interactive class.",
    location: "Sheffield, UK",
    price: 35.0,
    spaces: 12,
    date: new Date("2026-02-20T14:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1513746347121-4cfd77c7dc37?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODN8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Pop Songwriting Lab",
    description:
      "Write your own pop songs with guidance on melody, lyrics, and structure, suitable for all levels.",
    location: "Online",
    price: 55.0,
    spaces: 15,
    date: new Date("2026-03-22T15:30:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1541689592655-f5f52825a3b8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjR8fG11c2ljfGVufDB8fDB8fHww",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    subject: "Percussion Around the World",
    description:
      "Discover percussion instruments and rhythms from Africa, Latin America, and Asia in a hands-on group class.",
    location: "Birmingham, UK",
    price: 40.0,
    spaces: 10,
    date: new Date("2026-04-28T13:00:00"),
    imageUrl:
      "https://images.unsplash.com/photo-1642744901911-89c13f549c9c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE2fHxtdXNpY3xlbnwwfHwwfHx8MA%3D%3D",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

module.exports = sampleLessons;
