# GameHub 🎮

## Team Members

* Aibekuly Akezhan, 24B031606 
* Ataev Ilyas, 22B031243 
* Davrishev Imran, 21B031171 

---

## Project Description

GameTalk is a web platform designed for gamers within the university community.
It allows users to explore games, leave reviews, and participate in discussions.

---

## Features

1. **Game Search**
   Find games based on different categories such as genre, platform, and more.

2. **Ratings and Reviews**
   Users can rate games and share their opinions.

3. **Discussions**
   Users can create discussions and communicate with others.

4. **Authentication (JWT)**
   Secure login system using JSON Web Tokens.

---

## Technologies Used

### Frontend

* Angular
* TypeScript
* HTML/CSS

### Backend

* Django
* Django REST Framework
* JWT Authentication

---

## API Functionality

* GET — retrieve data (games, reviews)
* POST — create new objects
* PUT — update existing data
* DELETE — remove data

---

## How to Run the Project

### Backend

```bash
cd gametalk_api
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
ng serve
```

---

## Notes

* CORS is configured to allow frontend-backend communication
* All API requests are tested using Thunder Client / Postman
