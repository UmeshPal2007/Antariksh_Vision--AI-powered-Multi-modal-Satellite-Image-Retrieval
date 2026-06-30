import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createSearch = async (userId, query, filters) => {
  const search = await prisma.search.create({
    data: {
      userId,
      query,
      filters: filters ? {
        create: {
          sensorType: filters.sensor,
          cloudCoverMin: filters.cloudCoverMin,
          cloudCoverMax: filters.cloudCoverMax,
          landCoverType: filters.landCover,
          dateFrom: filters.dateFrom ? new Date(filters.dateFrom) : null,
          dateTo: filters.dateTo ? new Date(filters.dateTo) : null,
          similarityMin: filters.similarityMin
        }
      } : undefined
    }
  });

  return search;
};

export const getSearchHistory = async (userId, limit = 10) => {
  const searches = await prisma.search.findMany({
    where: { userId },
    include: {
      filters: true,
      results: {
        include: {
          image: true
        },
        take: 5
      }
    },
    orderBy: { createdAt: 'desc' },
    take: limit
  });

  return searches;
};

export const saveToFavorites = async (userId, imageId) => {
  const favorite = await prisma.favorite.create({
    data: {
      userId,
      imageId
    },
    include: {
      image: true
    }
  });

  return favorite;
};

export const removeFromFavorites = async (userId, imageId) => {
  await prisma.favorite.delete({
    where: {
      userId_imageId: {
        userId,
        imageId
      }
    }
  });

  return { success: true };
};

export const getFavorites = async (userId, page = 1, limit = 12) => {
  const skip = (page - 1) * limit;

  const [favorites, total] = await Promise.all([
    prisma.favorite.findMany({
      where: { userId },
      include: { image: true },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.favorite.count({ where: { userId } })
  ]);

  return {
    favorites,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    }
  };
};

export const isFavorite = async (userId, imageId) => {
  const favorite = await prisma.favorite.findUnique({
    where: {
      userId_imageId: {
        userId,
        imageId
      }
    }
  });

  return !!favorite;
};

export const addToSearchHistory = async (userId, query) => {
  const history = await prisma.searchHistory.create({
    data: {
      userId,
      query
    }
  });

  return history;
};

export const getSearchHistoryList = async (userId, limit = 10) => {
  const history = await prisma.searchHistory.findMany({
    where: { userId },
    orderBy: { timestamp: 'desc' },
    take: limit
  });

  return history;
};

export const logQuery = async (userId, queryType, queryText, resultCount, responseTime) => {
  const query = await prisma.query.create({
    data: {
      userId,
      queryType,
      queryText,
      resultCount,
      responseTime
    }
  });

  return query;
};
