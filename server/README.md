# RTIForge Backend API

Basic Express.js REST API for the RTIForge platform.

## Setup

```bash
cd server
npm install
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

| Method | Endpoint               | Description                    |
|--------|------------------------|--------------------------------|
| GET    | /api/health            | Health check                   |
| GET    | /api/authorities       | List public authorities        |
| POST   | /api/applications      | Submit an RTI application      |
| GET    | /api/applications      | Get all submitted applications |
| GET    | /api/applications/:id  | Get application by ID          |

## Example: Submit an Application

```bash
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "applicantName": "Rahul Kumar",
    "applicantAddress": "123 MG Road, New Delhi",
    "authorityId": "mha",
    "subject": "Road construction details",
    "informationSought": "Details of road construction project in Ward 12"
  }'
```
