# Content Creation API - Request Body Format

## Endpoint
`POST /api/v1/content`

## Authentication
Requires authentication token in the request headers (handled by `authMiddleware`)

## Request Body Schema

```json
{
  "type": "document",
  "link": "https://example.com/document.pdf",
  "title": "Example Document Title",
  "tags": ["jobs", "programming"]
}
```

## Field Descriptions

### `type` (required)
- **Type**: String (enum)
- **Allowed Values**: `"document"`, `"tweet"`, `"youtube"`, `"link"`
- **Description**: The type of content being created

### `link` (required)
- **Type**: String
- **Description**: The URL or link to the content
- **Example**: `"https://google.com"`, `"https://youtube.com/watch?v=abc123"`

### `title` (required)
- **Type**: String
- **Description**: The title of the content
- **Example**: `"Google Homepage"`, `"Introduction to React"`

### `tags` (required)
- **Type**: Array of Strings (tag names)
- **Minimum**: At least 1 tag required
- **Description**: Array of tag names that this content belongs to. Tags will be automatically created if they don't exist for the user.
- **Note**: Tags are case-insensitive and will be stored in lowercase. Each tag is unique per user.
- **Example**: `["jobs"]` or `["jobs", "programming", "tech"]`

## Example Requests

### Example 1: Document Type
```json
{
  "type": "document",
  "link": "https://example.com/research-paper.pdf",
  "title": "Research Paper on AI",
  "tags": ["research", "ai"]
}
```

### Example 2: YouTube Video
```json
{
  "type": "youtube",
  "link": "https://youtube.com/watch?v=dQw4w9WgXcQ",
  "title": "Amazing Tutorial Video",
  "tags": ["tutorial", "programming", "web-development"]
}
```

### Example 3: Tweet
```json
{
  "type": "tweet",
  "link": "https://twitter.com/user/status/123456789",
  "title": "Interesting Tweet",
  "tags": ["social-media", "news"]
}
```

### Example 4: General Link
```json
{
  "type": "link",
  "link": "https://google.com",
  "title": "Google",
  "tags": ["jobs"]
}
```

## Success Response (201 Created)
```json
{
  "message": "Content created successfully",
  "content": {
    "_id": "507f1f77bcf86cd799439012",
    "type": "document",
    "title": "Example Document Title",
    "link": "https://example.com/document.pdf",
    "tags": ["507f1f77bcf86cd799439011"],
    "userId": "507f1f77bcf86cd799439013",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Error Responses

### 400 Bad Request - Validation Error
```json
{
  "success": false,
  "message": "Invalid Request Body: tags: Expected array, received string"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Unauthorized"
}
```

## cURL Example
```bash
curl -X POST http://localhost:8080/api/v1/content \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_AUTH_TOKEN" \
  -d '{
    "type": "document",
    "link": "https://google.com",
    "title": "Google",
    "tags": ["jobs"]
  }'
```

## JavaScript/Fetch Example
```javascript
const response = await fetch('http://localhost:8080/api/v1/content', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_AUTH_TOKEN'
  },
  body: JSON.stringify({
    type: 'document',
    link: 'https://google.com',
    title: 'Google',
    tags: ['jobs']
  })
});

const data = await response.json();
console.log(data);
```

