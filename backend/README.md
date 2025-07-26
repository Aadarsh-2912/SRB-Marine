# SRB Marine Exam Portal Backend

Backend API for the SRB Marine Exam Portal with NeonDB integration.

## Features

- Student registration with unique ID generation
- NeonDB PostgreSQL database integration
- Input validation and error handling
- Rate limiting and security middleware
- RESTful API endpoints

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Copy the environment example file and configure your variables:

```bash
cp env.example .env
```

Edit `.env` with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# NeonDB Configuration
DATABASE_URL=postgresql://username:password@host:port/database

# JWT Configuration (for future authentication)
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### 3. NeonDB Setup

1. Create a NeonDB account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string to your `.env` file
4. The database tables will be created automatically on first run

### 4. Start the Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Student Registration

**POST** `/api/students/signup`

Register a new student with auto-generated student ID.

**Request Body:**
```json
{
  "name": "John Doe",
  "dateOfBirth": "1995-05-15",
  "phoneNumber": "1234567890",
  "countryCode": "+1"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Student registered successfully",
  "data": {
    "studentId": "20250001",
    "name": "John Doe",
    "dateOfBirth": "1995-05-15",
    "phoneNumber": "1234567890",
    "countryCode": "+1",
    "createdAt": "2025-01-15T10:30:00Z"
  }
}
```

### Get All Students

**GET** `/api/students`

Retrieve all registered students (for admin purposes).

### Get Student by ID

**GET** `/api/students/:studentId`

Retrieve a specific student by their student ID.

## Student ID Generation

Student IDs are automatically generated with the format: `YYYY####`

- **YYYY**: Current year (e.g., 2025)
- **####**: Sequential number starting from 0001

Examples:
- First student in 2025: `20250001`
- Second student in 2025: `20250002`
- etc.

## Database Schema

### Students Table

```sql
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  date_of_birth DATE NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  country_code VARCHAR(5) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Validation Rules

- **Name**: Minimum 2 characters
- **Date of Birth**: Must be a valid date and not in the future
- **Phone Number**: Minimum 7 characters
- **Country Code**: Must be provided
- **Duplicate Check**: Phone number + country code combination must be unique

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- `400`: Bad Request (validation errors)
- `409`: Conflict (duplicate phone number)
- `500`: Internal Server Error

## Security Features

- Helmet.js for security headers
- Rate limiting (100 requests per 15 minutes per IP)
- CORS configuration
- Input validation and sanitization
- SQL injection prevention with parameterized queries

## Development

### Scripts

- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm test`: Run tests (to be implemented)

### Health Check

**GET** `/health`

Check if the API is running and database is connected.

## Frontend Integration

Update your frontend to call the signup endpoint:

```javascript
const response = await fetch('http://localhost:5000/api/students/signup', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Doe',
    dateOfBirth: '1995-05-15',
    phoneNumber: '1234567890',
    countryCode: '+1'
  })
});

const data = await response.json();
console.log(data.data.studentId); // Generated student ID
``` 