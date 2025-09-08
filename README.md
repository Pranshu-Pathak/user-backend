#  URL Shortener Service

A simple URL shortener microservice built with Node.js + Express.  
It supports creating short URLs, automatic expiry, redirects, and stats tracking.  
 Integrated with mandatory Logging Middleware**.

---

##  Features
- Create short URLs with custom or auto-generated code.
- Set validity period (in minutes).
- Redirect to original URL.
- Track clicks with timestamp, referrer, and IP.
- View stats of each short URL.
- Logging middleware integrated (logs method, route, status code, duration).

---

##  Project Structure
url-shortener-backend/
├── server.js
├── loggingMiddleware.js
└── routes/
└── shortener.js


---

##  Setup & Run
```bash
# Clone the repository
git clone https://github.com/your-username/url-shortener-backend.git

cd url-shortener-backend

# Install dependencies
npm install

Server will run on:

http://localhost:3000

API Endpoints
 Create Short URL

POST /shorturls

{
  "url": "https://google.com",
  "validity": 10
}


Response:

{
  "shortLink": "http://localhost:3000/shorturls/YXz12a",
  "expiry": "2025-09-08T08:10:00.000Z"
}

Redirect to Original URL

GET /shorturls/:code

Example:

http://localhost:3000/shorturls/YXz12a


Redirects → https://google.com

 Get URL Stats

GET /shorturls/:code/stats

Response:

{
  "originalUrl": "https://google.com",
  "createdAt": "2025-09-08T07:50:00.000Z",
  "expiry": "2025-09-08T08:10:00.000Z",
  "totalClicks": 1,
  "clicks": [
    {
      "timestamp": "2025-09-08T07:55:00.000Z",
      "referrer": null,
      "ip": "::1"
    }
  ]
}
 Logging Middleware

Every request is logged with method, route, status code, and duration. Example log:

POST /shorturls [201] - 3ms
GET /shorturls/YXz12a [302] - 1ms
GET /shorturls/YXz12a/stats [200] - 2ms

 Deliverables

Complete code with middleware integrated.

Postman collection  for testing.


# Run the server
node server.js
