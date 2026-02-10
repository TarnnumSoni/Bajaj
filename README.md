# BFHL REST API

A simple REST API built with Node.js and Express for the BFHL challenge.

## Prerequisites

- Node.js installed on your machine.

## Setup

1.  Open a terminal in the project root.
2.  Install dependencies:
    ```bash
    npm install
    ```
    (Note: If `npm install` fails, ensure you have Node.js installed and `npm` is in your PATH).

## Pushing to GitHub

Since `git` is not installed in this environment, please run the following commands manually in your terminal (inside `c:/Users/Lenovo/Desktop/Bajaj`):

```bash
git init
git add .
git commit -m "Initial commit of BFHL API"
git branch -M main
git remote add origin https://github.com/TarnnumSoni/Bajaj.git
git push -u origin main
```

## Running the Server

- Development mode:
  ```bash
  npm run dev
  ```
- Production mode:
  ```bash
  npm start
  ```

Server will run on `http://localhost:3000` by default.

## API Endpoints

### 1. POST /bfhl

**URL**: `http://localhost:3000/bfhl`
**Method**: `POST`
### 1. POST /bfhl

**URL**: `http://localhost:3000/bfhl`
**Method**: `POST`
**Body (Example 1 - Fibonacci)**:
```json
{ "fibonacci": 5 }
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "tarnnum0986.be23@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3]
}
```

**Body (Example 2 - Prime)**:
```json
{ "prime": [1, 2, 3, 4, 5] }
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "tarnnum0986.be23@chitkara.edu.in",
  "data": [2, 3, 5]
}
```
**Body (Example 3 - LCM)**:
```json
{ "lcm": [4, 6] }
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "tarnnum0986.be23@chitkara.edu.in",
  "data": 12
}
```

**Body (Example 4 - HCF)**:
```json
{ "hcf": [12, 18] }
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "tarnnum0986.be23@chitkara.edu.in",
  "data": 6
}
```

**Body (Example 5 - AI)**:
```json
{ "AI": "What is the capital of India?" }
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "tarnnum0986.be23@chitkara.edu.in",
  "data": "Delhi"
}
```

**Available Keys (EXACTLY ONE required)**:
- `fibonacci` (number): Returns first N fibonacci numbers.
- `prime` (number[]): Returns primes from array.
- `lcm` (number[]): Returns LCM of array.
- `hcf` (number[]): Returns HCF of array.
- `AI` (string): Returns a single-word answer from AI.

### 2. GET /health (or /bfhl if implemented as GET)

**URL**: `http://localhost:3000/health`
**Method**: `GET`
**Response**:
```json
{
  "status": "operational",
  "message": "Server is running smoothly"
}
```

## Project Structure

- `src/app.js`: Express app configuration.
- `src/server.js`: Server entry point.
- `src/routes`: API route definitions.
- `src/controllers`: Request logic.
- `src/middleware`: Error handling, etc.
- `src/utils`: Helper classes.
