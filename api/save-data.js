import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    await client.connect();
    const db = client.db('paxilard');
    const collection = db.collection('siteData');

    if (req.method === 'GET') {
      const data = await collection.findOne({ _id: 'main' }) || {
        services: [
          { id: 'logo', title: 'Logo / PFP', price: 10, desc: 'Custom profile pictures and logo designs.', image: 'https://i.postimg.cc/J4S6SdpY/IMG-2520-6-1.png', aspect: 'aspect-square' },
          { id: 'thumbnails', title: 'Thumbnails', price: 11, desc: 'High-CTR YouTube thumbnails.', image: 'https://i.postimg.cc/25GPp7bh/imag1ne-teamtage.png', aspect: 'aspect-video' },
          { id: 'banners', title: 'Banners', price: 15, desc: 'Twitter/X, YouTube, and Twitch banners.', image: 'https://i.postimg.cc/HxRmK9R5/ESPORT-CENTER-HEADER.png', aspect: 'aspect-[3/1]' },
          { id: 'posters', title: 'Posters', price: 15, desc: 'Event posters and promotional graphics.', image: 'https://i.postimg.cc/3JwNztkK/psosososs.png', aspect: 'aspect-[2/3]' },
          { id: 'jerseys', title: 'Jerseys & Jersey Posters', price: 25, desc: 'Professional esports jersey designs.', image: 'https://i.postimg.cc/fTsjXnqf/dr-respect.png', aspect: '', span: 'md:col-span-2 lg:col-span-2 jersey-card' }
        ],
        portfolio: [
          { id: 1, category: 'pfp', src: 'https://i.postimg.cc/J4S6SdpY/IMG-2520-6-1.png', label: 'PFP / Logo' },
          { id: 2, category: 'pfp', src: 'https://i.postimg.cc/pT0kC09F/PFPFPFPFAS.png', label: 'PFP / Logo' },
          { id: 3, category: 'pfp', src: 'https://i.postimg.cc/YSGXfBTt/1769759675828-KK4f-Pbo-Hd-Mpv-A9uxj-Nv898rx-K7J1bg-Kdo1PEP7Evjmz-U1EXV.png', label: 'PFP / Logo' },
          { id: 4, category: 'pfp', src: 'https://i.postimg.cc/906dgsc4/white-pfpfpf.png', label: 'PFP / Logo' },
          { id: 5, category: 'pfp', src: 'https://i.postimg.cc/DzpBdj4S/SFSFSF.png', label: 'PFP / Logo' },
          { id: 6, category: 'jerseys', src: 'https://i.postimg.cc/fTsjXnqf/dr-respect.png', label: 'Jersey / Poster' },
          { id: 7, category: 'jerseys', src: 'https://i.postimg.cc/ZqX651dS/JERSEY-POSTERR.png', label: 'Jersey / Poster' },
          { id: 8, category: 'jerseys', src: 'https://i.postimg.cc/RVGfH3H0/GOLD-AND-WHITE-JERSEY-POSTER.png', label: 'Jersey / Poster' },
          { id: 9, category: 'posters', src: 'https://i.postimg.cc/3JwNztkK/psosososs.png', label: 'Poster' },
          { id: 10, category: 'posters', src: 'https://i.postimg.cc/d1vt66MM/WELCOMEM-POSTER-WLECOME.png', label: 'Poster' },
          { id: 11, category: 'posters', src: 'https://i.postimg.cc/2ySjR5Sk/WELCOME-PSOETRRR.png', label: 'Poster' },
          { id: 12, category: 'posters', src: 'https://i.postimg.cc/ZqPJWN9S/goodluck-poster.png', label: 'Poster' },
          { id: 13, category: 'posters', src: 'https://i.postimg.cc/YqJ78RgX/3-PLAYER-POSTERRR.png', label: 'Poster' },
          { id: 14, category: 'thumbnails', src: 'https://i.postimg.cc/25GPp7bh/imag1ne-teamtage.png', label: 'Thumbnail' },
          { id: 15, category: 'thumbnails', src: 'https://i.postimg.cc/Y0GVWcXq/thumbnails-sss.png', label: 'Thumbnail' },
          { id: 16, category: 'thumbnails', src: 'https://i.postimg.cc/br7506Mm/fortntie-thumbnail-1v1-purple-and-white.png', label: 'Thumbnail' },
          { id: 17, category: 'banners', src: 'https://i.postimg.cc/HxRmK9R5/ESPORT-CENTER-HEADER.png', label: 'Banner' },
          { id: 18, category: 'banners', src: 'https://i.postimg.cc/nh2JZJgR/mad-by-paxyy.png', label: 'Banner' },
          { id: 19, category: 'banners', src: 'https://i.postimg.cc/SN0qfVcv/FINAL-POSTERRRRRR.png', label: 'Banner' },
          { id: 20, category: 'banners', src: 'https://i.postimg.cc/RZdB9B2x/WTRETRETE.png', label: 'Banner' }
        ]
      };
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const { password, data } = req.body;
      if (password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      await collection.updateOne(
        { _id: 'main' },
        { $set: { ...data, updatedAt: new Date() } },
        { upsert: true }
      );
      return res.status(200).json({ success: true });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  } finally {
    await client.close();
  }
}