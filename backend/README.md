# Antariksh-Vision Backend

A production-ready Node.js/Express backend with PostgreSQL database for the AI-powered satellite image retrieval platform.

## Setup

### Prerequisites

- Node.js 16+
- PostgreSQL 12+
- npm or pnpm

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure PostgreSQL in `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/antariksh_vision"
JWT_SECRET="your_super_secret_jwt_key"
PORT=5000
NODE_ENV="development"
```

5. Run database migrations:
```bash
npx prisma migrate dev
```

6. Seed the database with sample data:
```bash
node prisma/seed.js
```

7. Start the development server:
```bash
npm run dev
```

Server will be running at `http://localhost:5000`

## API Endpoints

### Authentication

#### Register
- **POST** `/api/auth/register`
- **Body**: `{ email, username, password }`
- **Response**: `{ user, token }`

#### Login
- **POST** `/api/auth/login`
- **Body**: `{ email, password }`
- **Response**: `{ user, token }`

#### Get Profile
- **GET** `/api/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: User profile data

### Images

#### Get All Images
- **GET** `/api/images?page=1&limit=12`
- **Response**: Paginated satellite images

#### Search Images
- **GET** `/api/images/search?query=agriculture&sensor=Sentinel-2&cloudCoverMax=20`
- **Query Parameters**:
  - `query` (required)
  - `sensor` (optional)
  - `cloudCoverMin`, `cloudCoverMax` (optional)
  - `landCover` (optional)
  - `dateFrom`, `dateTo` (optional)
  - `similarityMin` (optional)
  - `page`, `limit` (optional)
- **Response**: Paginated search results

#### Get Image by ID
- **GET** `/api/images/:id`
- **Response**: Image details with classifications

#### Get Sensors
- **GET** `/api/images/sensors`
- **Response**: Array of available sensors

#### Get Land Cover Types
- **GET** `/api/images/land-covers`
- **Response**: Array of land cover types

#### Get Statistics
- **GET** `/api/images/statistics`
- **Response**: Image dataset statistics

### Search

#### Create Search
- **POST** `/api/search`
- **Headers**: `Authorization: Bearer <token>` (optional)
- **Body**: `{ query, filters }`
- **Response**: Search record

#### Get Search History
- **GET** `/api/search/history?limit=10`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: User's search history

#### Get Search History List
- **GET** `/api/search/history/list?limit=10`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: Simple list of search queries

### Favorites

#### Add to Favorites
- **POST** `/api/search/favorites`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ imageId }`
- **Response**: Favorite record

#### Remove from Favorites
- **DELETE** `/api/search/favorites/:imageId`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `{ success: true }`

#### Get Favorites
- **GET** `/api/search/favorites?page=1&limit=12`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: Paginated favorites

#### Check if Image is Favorite
- **GET** `/api/search/favorites/:imageId/check`
- **Headers**: `Authorization: Bearer <token>` (optional)
- **Response**: `{ isFavorite: boolean }`

### Analytics

#### Get System Metrics
- **GET** `/api/analytics/metrics`
- **Response**: System-wide metrics (recall rate, response time, etc.)

#### Get Analytics Period
- **GET** `/api/analytics/period?period=daily&days=30`
- **Response**: Analytics data for specified period

#### Get Search Metrics
- **GET** `/api/analytics/search`
- **Response**: Search statistics and query types

#### Get Image Metrics
- **GET** `/api/analytics/images`
- **Response**: Image distribution by land cover and sensor

#### Get Performance Metrics
- **GET** `/api/analytics/performance`
- **Response**: Response time analytics

#### Get User Metrics
- **GET** `/api/analytics/user`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: User-specific metrics

### Users

#### Get User Profile
- **GET** `/api/users/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: User profile with statistics

## Database Schema

The database includes the following tables:

- **User**: User accounts and authentication
- **SatelliteImage**: Satellite image metadata
- **Search**: User search records
- **SearchFilter**: Search filter details
- **SearchResult**: Individual search results
- **ImageUpload**: User image uploads
- **Favorite**: User favorites
- **SearchHistory**: Simple search query history
- **Query**: Detailed query logging
- **AnalyticsPeriod**: Time-series analytics data
- **SystemMetrics**: System-wide statistics

## Project Structure

```
backend/
├── controllers/          # Request handlers
├── routes/              # API route definitions
├── services/            # Business logic
├── middleware/          # Express middleware
├── validators/          # Request validation
├── utils/               # Utility functions
├── prisma/
│   ├── schema.prisma    # Database schema
│   ├── migrations/      # Database migrations
│   └── seed.js          # Seed script
├── app.js               # Express app configuration
├── server.js            # Server entry point
├── package.json
├── .env.example
└── README.md
```

## Security

- Passwords are hashed with bcrypt (10 rounds)
- JWT authentication for protected routes
- Input validation with Zod
- CORS configured for frontend
- Helmet for HTTP headers
- SQL injection prevention via Prisma ORM

## Development Commands

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Run database migrations
npm run db:migrate

# Seed database with sample data
npm run db:seed

# Open Prisma Studio
npm run db:studio
```

## Error Handling

The API returns consistent error responses:

```json
{
  "error": "Error message",
  "issues": [] // For validation errors
}
```

Status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request / Validation Error
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (duplicate)
- `500` - Internal Server Error

## Integration with Frontend

The backend is configured to work with the vanilla HTML/CSS/JavaScript frontend. Update the fetch URLs in the frontend JavaScript to point to the backend API:

```javascript
const API_BASE = 'http://localhost:5000/api';

// Example
fetch(`${API_BASE}/images`)
  .then(res => res.json())
  .then(data => console.log(data));
```

## Production Deployment

Before deploying to production:

1. Update `.env` with production values
2. Set `NODE_ENV=production`
3. Use a production PostgreSQL database
4. Configure proper CORS origins
5. Update JWT_SECRET with a strong random value
6. Enable HTTPS
7. Configure logging and monitoring

## License

MIT
