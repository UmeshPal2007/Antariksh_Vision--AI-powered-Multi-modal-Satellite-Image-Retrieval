import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../utils/password.js';

const prisma = new PrismaClient();

const mockImages = [
  {
    title: 'Agricultural Fields - Punjab',
    sensor: 'Sentinel-2',
    date: new Date('2024-01-15'),
    cloudCover: 12,
    coordinates: '31.5204°N, 74.3587°E',
    latitude: 31.5204,
    longitude: 74.3587,
    resolution: '10m',
    landCover: 'Agriculture',
    similarity: 0.95,
    classificationAgriculture: 0.65,
    classificationUrban: 0.20,
    classificationWater: 0.10,
    classificationForest: 0.05
  },
  {
    title: 'Urban Development - Bangalore',
    sensor: 'Landsat-8',
    date: new Date('2024-01-14'),
    cloudCover: 8,
    coordinates: '12.9716°N, 77.5946°E',
    latitude: 12.9716,
    longitude: 77.5946,
    resolution: '30m',
    landCover: 'Urban',
    similarity: 0.88,
    classificationAgriculture: 0.15,
    classificationUrban: 0.70,
    classificationWater: 0.05,
    classificationForest: 0.10
  },
  {
    title: 'Forest Coverage - Western Ghats',
    sensor: 'Resourcesat-2',
    date: new Date('2024-01-13'),
    cloudCover: 25,
    coordinates: '11.9416°N, 75.3554°E',
    latitude: 11.9416,
    longitude: 75.3554,
    resolution: '5.8m',
    landCover: 'Forest',
    similarity: 0.82,
    classificationAgriculture: 0.10,
    classificationUrban: 0.05,
    classificationWater: 0.10,
    classificationForest: 0.75
  },
  {
    title: 'Water Bodies - Kashmir',
    sensor: 'Sentinel-2',
    date: new Date('2024-01-12'),
    cloudCover: 15,
    coordinates: '34.0837°N, 74.7973°E',
    latitude: 34.0837,
    longitude: 74.7973,
    resolution: '10m',
    landCover: 'Water',
    similarity: 0.91,
    classificationAgriculture: 0.10,
    classificationUrban: 0.05,
    classificationWater: 0.80,
    classificationForest: 0.05
  },
  {
    title: 'Agricultural Fields - Haryana',
    sensor: 'Landsat-8',
    date: new Date('2024-01-11'),
    cloudCover: 5,
    coordinates: '29.2183°N, 77.6054°E',
    latitude: 29.2183,
    longitude: 77.6054,
    resolution: '30m',
    landCover: 'Agriculture',
    similarity: 0.85,
    classificationAgriculture: 0.72,
    classificationUrban: 0.15,
    classificationWater: 0.08,
    classificationForest: 0.05
  },
  {
    title: 'Coastal Urban - Mumbai',
    sensor: 'Sentinel-2',
    date: new Date('2024-01-10'),
    cloudCover: 18,
    coordinates: '19.0760°N, 72.8777°E',
    latitude: 19.0760,
    longitude: 72.8777,
    resolution: '10m',
    landCover: 'Urban',
    similarity: 0.79,
    classificationAgriculture: 0.08,
    classificationUrban: 0.75,
    classificationWater: 0.12,
    classificationForest: 0.05
  },
  {
    title: 'Desert Region - Rajasthan',
    sensor: 'Resourcesat-2',
    date: new Date('2024-01-09'),
    cloudCover: 2,
    coordinates: '27.2232°N, 70.2381°E',
    latitude: 27.2232,
    longitude: 70.2381,
    resolution: '5.8m',
    landCover: 'Agriculture',
    similarity: 0.76,
    classificationAgriculture: 0.35,
    classificationUrban: 0.10,
    classificationWater: 0.05,
    classificationForest: 0.50
  },
  {
    title: 'Mountain Region - Himachal',
    sensor: 'Sentinel-2',
    date: new Date('2024-01-08'),
    cloudCover: 35,
    coordinates: '32.2288°N, 76.9905°E',
    latitude: 32.2288,
    longitude: 76.9905,
    resolution: '10m',
    landCover: 'Forest',
    similarity: 0.73,
    classificationAgriculture: 0.05,
    classificationUrban: 0.02,
    classificationWater: 0.15,
    classificationForest: 0.78
  },
  {
    title: 'Wetlands - Kerala',
    sensor: 'Sentinel-2',
    date: new Date('2024-01-07'),
    cloudCover: 42,
    coordinates: '9.4981°N, 76.3355°E',
    latitude: 9.4981,
    longitude: 76.3355,
    resolution: '10m',
    landCover: 'Water',
    similarity: 0.70,
    classificationAgriculture: 0.20,
    classificationUrban: 0.05,
    classificationWater: 0.65,
    classificationForest: 0.10
  },
  {
    title: 'Metropolitan Sprawl - Delhi',
    sensor: 'Landsat-8',
    date: new Date('2024-01-06'),
    cloudCover: 22,
    coordinates: '28.7041°N, 77.1025°E',
    latitude: 28.7041,
    longitude: 77.1025,
    resolution: '30m',
    landCover: 'Urban',
    similarity: 0.84,
    classificationAgriculture: 0.12,
    classificationUrban: 0.78,
    classificationWater: 0.05,
    classificationForest: 0.05
  }
];

async function main() {
  console.log('🌱 Starting database seed...');

  try {
    // Clear existing data
    await prisma.systemMetrics.deleteMany({});
    await prisma.analyticsPeriod.deleteMany({});
    await prisma.searchHistory.deleteMany({});
    await prisma.query.deleteMany({});
    await prisma.searchResult.deleteMany({});
    await prisma.favorite.deleteMany({});
    await prisma.imageUpload.deleteMany({});
    await prisma.searchFilter.deleteMany({});
    await prisma.search.deleteMany({});
    await prisma.satelliteImage.deleteMany({});
    await prisma.user.deleteMany({});

    console.log('✓ Cleared existing data');

    // Create demo users
    const demoPassword = await hashPassword('password123');
    const user1 = await prisma.user.create({
      data: {
        email: 'demo@example.com',
        username: 'demuser',
        password: demoPassword
      }
    });

    console.log('✓ Created demo users');

    // Create satellite images
    const images = await Promise.all(
      mockImages.map(img => 
        prisma.satelliteImage.create({ data: img })
      )
    );

    console.log(`✓ Created ${images.length} satellite images`);

    // Create system metrics
    await prisma.systemMetrics.create({
      data: {
        id: 'system-metrics',
        totalImages: images.length,
        totalUsers: 1,
        totalSearches: 0,
        avgRecallRate: 0.97,
        avgResponseTime: 87,
        supportedModalities: 4
      }
    });

    console.log('✓ Created system metrics');

    // Create sample analytics periods
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      await prisma.analyticsPeriod.create({
        data: {
          period: 'daily',
          date,
          totalImages: images.length,
          searchCount: Math.floor(Math.random() * 100),
          avgResponseTime: 85 + Math.random() * 10,
          topImage: images[Math.floor(Math.random() * images.length)].id
        }
      });
    }

    console.log('✓ Created analytics periods');

    console.log('🎉 Database seed completed successfully!');
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
