# Personal Portfolio Management System

**Rakhimzhanova Alua · SE-2509**  
Assignment 2 · Web Application Architecture with Express

The goal is to build a small API for personal profiles. Users can add, read, edit and delete a profile with its skills.

## 1. Set up the project

I created the project with `npm init -y` and installed Express with `npm install express`. To run a copy, install Node.js 18 or later and open the project folder in a terminal.

```sh
npm ci
npm start
```

## 2. Start the server

The server runs at `http://localhost:3000`. Open `http://localhost:3000/api/profiles` to see the list. The list starts empty because the server keeps profiles in memory. Restarting the server clears the list.

### GET the empty list · 200 OK

![Empty list in Postman](docs/screenshots/empty.jpg)

## 3. Organize the code with MVC

The model in [profileModel.js](models/profileModel.js) stores profiles in an array and gives each new profile a number. The controller in [profileController.js](controllers/profileController.js) calls the model and sends JSON. This API has no separate view. Postman shows the responses.

## 4. Connect the routes

[app.js](app.js) reads JSON and connects the router. [profileRoutes.js](routes/profileRoutes.js) links each method and path to a controller function.

| Method | Path | Result | Success | Client errors |
| --- | --- | --- | --- | --- |
| GET | `/api/profiles` | All profiles | 200 | — |
| GET | `/api/profiles/:id` | One profile | 200 | 404 |
| POST | `/api/profiles` | New profile | 201 | 400 |
| PUT | `/api/profiles/:id` | Updated profile | 200 | 400, 404 |
| DELETE | `/api/profiles/:id` | Deletion message | 200 | 404 |

## 5. Test profiles in Postman

For POST and PUT, choose **Body → raw → JSON**. This is the POST request body.

```json
{
  "name": "Dana",
  "email": "dana@example.com",
  "professionalTitle": "Student",
  "biography": "I build web apps.",
  "skills": ["JavaScript"]
}
```

### POST a new profile · 201 Created

![The server gives Dana ID 1](docs/screenshots/create.jpg)

### GET profile 1 · 200 OK

![Read Dana's profile by ID](docs/screenshots/read.jpg)

### PUT a new title and keep the ID and skills · 200 OK

I sent ID 99 and left out skills. The title changed to Web Developer. The ID stayed 1 and JavaScript stayed on the list.

![Updated title with the same ID and skills](docs/screenshots/update.jpg)

### DELETE profile 1 · 200 OK

![Profile deleted](docs/screenshots/delete.jpg)

### GET profile 1 again · 404 Not Found

![Profile not found after deletion](docs/screenshots/deleted.jpg)

## 6. Check input and errors in Postman

[validateProfile.js](middleware/validateProfile.js) checks POST and PUT before the controller runs. Name, email, professional title and biography must be strings with text. The middleware removes extra spaces at both ends and checks the email format. The model saves only profile fields and ignores the ID in the request body.

Skills are optional. Each skill must be a non-empty string. A new profile starts with `[]` if the request has no skills. In PUT, leave out skills to keep them or send `"skills": []` to clear them.

The error handler in app.js returns JSON. Invalid input gives 400. A missing profile or route gives 404. An unexpected error gives 500 with `{"error":"Internal server error"}`.

### Missing required fields · 400

![An empty object has no name](docs/screenshots/required.jpg)

### Invalid email · 400

![Email format check](docs/screenshots/email.jpg)

### Blank skill · 400

![Skills check](docs/screenshots/skills.jpg)

### Valid JSON with the wrong type · 400

![Null is not an object](docs/screenshots/type.jpg)

### Broken JSON · 400

![JSON syntax error](docs/screenshots/syntax.jpg)

### Unknown route · 404

![Route not found](docs/screenshots/route.jpg)

## 7. Summary

I tested all five routes in Postman. The update test showed why the server should control the ID. I also checked that the API gives different messages for a missing profile and an unknown route.

