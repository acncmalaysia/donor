# Joke Generator API Documentation

## Overview
The Joke Generator API provides endpoints to fetch random jokes from various categories.

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### Get Random Joke
- **GET** `/jokes/random`
- **Description**: Fetches a random joke from any category
- **Response**: 
  ```json
  {
    "error": false,
    "category": "General",
    "type": "single",
    "joke": "Why did the coffee file a police report? It got mugged.",
    "flags": {
      "nsfw": false,
      "religious": false,
      "political": false,
      "racist": false,
      "sexist": false,
      "explicit": false
    },
    "id": 123,
    "safe": true,
    "lang": "en"
  }
  ```

### Get Joke by Category
- **GET** `/jokes/:category`
- **Parameters**:
  - `category` (string): Joke category
    - `general` - General jokes
    - `programming` - Programming jokes
    - `knock-knock` - Knock knock jokes
    - `spooky` - Spooky jokes
    - `dark` - Dark humor jokes
    - `random` - Random category

- **Example Requests**:
  ```
  GET /api/jokes/programming
  GET /api/jokes/knock-knock
  GET /api/jokes/general
  ```

- **Response Types**:
  - **Single joke type**:
    ```json
    {
      "error": false,
      "category": "Programming",
      "type": "single",
      "joke": "Why do Java developers wear glasses?\nBecause they don't C#",
      "id": 456
    }
    ```
  
  - **Two-part joke type**:
    ```json
    {
      "error": false,
      "category": "General",
      "type": "twopart",
      "setup": "Why did the programmer quit his job?",
      "delivery": "Because he didn't get arrays.",
      "id": 789
    }
    ```

## Health Check
- **GET** `/health`
- Response: `{ "status": "OK", "timestamp": "2024-01-01T10:00:00Z" }`

## Error Responses
```json
{
  "error": "Failed to fetch joke"
}
```

## Status Codes
- `200`: Success
- `400`: Bad Request (invalid category)
- `500`: Server Error

## External API
This API uses [JokeAPI](https://jokeapi.dev/) as the data source.

## Rate Limiting
No rate limits - use responsibly!

## Examples

### Using cURL
```bash
# Get random joke
curl http://localhost:5000/api/jokes/random

# Get programming joke
curl http://localhost:5000/api/jokes/programming

# Get knock-knock joke
curl http://localhost:5000/api/jokes/knock-knock
```

### Using JavaScript/Axios
```javascript
import axios from 'axios';

// Get random joke
const response = await axios.get('http://localhost:5000/api/jokes/random');
console.log(response.data);

// Get specific category
const programmingJoke = await axios.get('http://localhost:5000/api/jokes/programming');
```

### Using Fetch API
```javascript
fetch('http://localhost:5000/api/jokes/random')
  .then(res => res.json())
  .then(data => console.log(data));
```
