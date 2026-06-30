import { PrismaClient } from '@prisma/client';
import { hashPassword, comparePasswords } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';

const prisma = new PrismaClient();

export const registerUser = async (email, username, password) => {
  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      username,
      password: hashedPassword
    },
    select: {
      id: true,
      email: true,
      username: true,
      createdAt: true
    }
  });

  const token = generateToken(user.id);

  return { user, token };
};

export const loginUser = async (email, password) => {
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw { status: 401, message: 'Invalid credentials' };
  }

  const isValidPassword = await comparePasswords(password, user.password);

  if (!isValidPassword) {
    throw { status: 401, message: 'Invalid credentials' };
  }

  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      username: user.username
    },
    token
  };
};

export const getUserById = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      username: true,
      createdAt: true,
      _count: {
        select: {
          searches: true,
          favorites: true,
          uploads: true
        }
      }
    }
  });

  if (!user) {
    throw { status: 404, message: 'User not found' };
  }

  return user;
};
