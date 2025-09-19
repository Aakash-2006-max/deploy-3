# TaskFlow API (Kalvium TaskFlow)

## Overview
Simple Node/Express backend for managing tasks. Tasks are stored in `data/tasks.json`.

## Endpoints

### POST /api/tasks
Create a new task.
- Required JSON body: `{ "title": "string", "priority": "low|medium|high|urgent" }`
- Optional: `description` (string)
- Response (201): `{ success: true, task: { taskId, title, description, priority, status, createdAt } }`

Validation:
- `title` must be non-empty
- `priority` must be one of `low, medium, high, urgent`

### GET /api/tasks
Return all tasks:
- Response: `{ success: true, tasks: [...] }`

## Run locally
1. `npm install`
2. `npm start`
3. Open `http://localhost:3000/api/tasks` (GET) or use Postman/curl.

## Deploy
Deploy to Render (or any Node hosting) with `npm start`. Ensure service name follows your project naming.

## Project structure
