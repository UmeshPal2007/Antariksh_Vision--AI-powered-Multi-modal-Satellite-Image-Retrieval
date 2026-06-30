import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllImages = async (page = 1, limit = 12) => {
  const skip = (page - 1) * limit;

  const [images, total] = await Promise.all([
    prisma.satelliteImage.findMany({
      skip,
      take: limit,
      orderBy: { date: 'desc' }
    }),
    prisma.satelliteImage.count()
  ]);

  return {
    images,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    }
  };
};

export const getImageById = async (imageId) => {
  const image = await prisma.satelliteImage.findUnique({
    where: { id: imageId }
  });

  if (!image) {
    throw { status: 404, message: 'Image not found' };
  }

  return image;
};

export const searchImages = async (filters) => {
  const {
    sensor,
    cloudCoverMin,
    cloudCoverMax,
    landCover,
    dateFrom,
    dateTo,
    similarityMin,
    page = 1,
    limit = 12
  } = filters;

  const skip = (page - 1) * limit;

  const where = {};

  if (sensor) where.sensor = sensor;
  if (landCover) where.landCover = landCover;
  if (similarityMin) where.similarity = { gte: similarityMin };

  if (cloudCoverMin !== undefined || cloudCoverMax !== undefined) {
    where.cloudCover = {};
    if (cloudCoverMin !== undefined) where.cloudCover.gte = cloudCoverMin;
    if (cloudCoverMax !== undefined) where.cloudCover.lte = cloudCoverMax;
  }

  if (dateFrom || dateTo) {
    where.date = {};
    if (dateFrom) where.date.gte = new Date(dateFrom);
    if (dateTo) where.date.lte = new Date(dateTo);
  }

  const [images, total] = await Promise.all([
    prisma.satelliteImage.findMany({
      where,
      skip,
      take: limit,
      orderBy: { similarity: 'desc' }
    }),
    prisma.satelliteImage.count({ where })
  ]);

  return {
    images,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    }
  };
};

export const getSatelliteSensors = async () => {
  const sensors = await prisma.satelliteImage.findMany({
    select: { sensor: true },
    distinct: ['sensor']
  });

  return sensors.map(s => s.sensor);
};

export const getLandCoverTypes = async () => {
  const types = await prisma.satelliteImage.findMany({
    select: { landCover: true },
    distinct: ['landCover']
  });

  return types.map(t => t.landCover);
};

export const getImageStatistics = async () => {
  const [
    totalImages,
    avgCloudCover,
    sensors,
    landCovers
  ] = await Promise.all([
    prisma.satelliteImage.count(),
    prisma.satelliteImage.aggregate({
      _avg: { cloudCover: true }
    }),
    prisma.satelliteImage.findMany({
      select: { sensor: true },
      distinct: ['sensor']
    }),
    prisma.satelliteImage.findMany({
      select: { landCover: true },
      distinct: ['landCover']
    })
  ]);

  return {
    totalImages,
    avgCloudCover: avgCloudCover._avg.cloudCover || 0,
    uniqueSensors: sensors.length,
    uniqueLandCovers: landCovers.length
  };
};
