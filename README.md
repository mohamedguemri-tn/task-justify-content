# Text Justification API

A REST API that justifies text to 80 characters per line, with token-based authentication and rate limiting.

## Features

- Text justification to exactly 80 characters per line
- Token-based authentication
- Rate limiting: 80,000 words per day per token
- Built with TypeScript and Node.js
- No external libraries for text justification
- Comprehensive test coverage

## API Documentation

### 1. Generate Authentication Token

**Endpoint:** `POST /api/token`

**Request:**
```http
POST /api/token
Content-Type: application/json

{
  "email": "foo@bar.com"
}
```

**Response:**
```json
{
  "token": "a1b2c3d4e5f6..."
}
```

**Status Codes:**
- `200 OK` - Token generated successfully
- `400 Bad Request` - Invalid or missing email

**Notes:**
- Returns the same token for the same email address
- Email must be in valid format

### 2. Justify Text

**Endpoint:** `POST /api/justify`

**Request:**
```http
POST /api/justify
Authorization: Bearer <token>
Content-Type: text/plain

Your text to justify goes here. It can be multiple paragraphs.

Like this one.
```

**Response:**
```
Your  text to  justify goes  here. It  can be  multiple paragraphs.  And another
sentence here to make it longer.

Like this one.
```

**Status Codes:**
- `200 OK` - Text justified successfully
- `401 Unauthorized` - Missing or invalid token
- `402 Payment Required` - Daily word limit exceeded
- `400 Bad Request` - Invalid request body

**Notes:**
- Content-Type must be `text/plain`
- Each line in the response is exactly 80 characters (except the last line of each paragraph)
- Empty lines are preserved
- Rate limit: 80,000 words per day per token

### 3. Health Check

**Endpoint:** `GET /health`

**Response:**
```json
{
  "status": "ok"
}
```

## Text Justification Algorithm

The algorithm works as follows:

1. Split text into paragraphs (separated by empty lines)
2. For each paragraph:
   - Split into words
   - Group words into lines that fit within 80 characters
   - Distribute spaces evenly between words to reach exactly 80 characters
   - The last line of each paragraph is left-aligned (not justified)
3. Empty lines are preserved in the output


## Rate Limiting

- Each token has a limit of 80,000 words per day
- The limit resets at midnight (UTC)
- When the limit is exceeded, the API returns HTTP 402 (Payment Required)
- Word count is calculated by splitting text on whitespace