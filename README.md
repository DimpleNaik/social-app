# Social App

A full-stack social media application built with React Native and FastAPI. Users can register, log in securely, create posts, edit posts, and interact with content through likes.

## Features

* User Registration
* User Login with JWT Authentication
* Secure Password Hashing
* Create Posts
* Edit Posts
* Delete Posts
* View All Posts
* Like and Unlike Posts
* Persistent Authentication
* REST API Architecture

## Tech Stack

### Frontend

* React Native
* Expo
* React Navigation
* Axios
* AsyncStorage

### Backend

* FastAPI
* SQLAlchemy
* Alembic
* JWT Authentication
* Passlib (Password Hashing)

### Database

* PostgreSQL

## Project Structure

```text
social-app/
├── fastapi_social_app/
│   ├── alembic/
│   ├── app/
│   ├── requirements.txt
│   └── alembic.ini
│
├── frontend_social_app/
│   ├── assets/
│   ├── src/
│   ├── App.js
│   ├── package.json
│   └── app.json
│
└── README.md
```

## API Features

### Authentication

* User Registration
* User Login
* JWT Token Generation
* Protected Routes

### Posts

* Create Post
* Get Posts
* Update Post
* Delete Post

### Likes

* Like a Post
* Unlike a Post
* Track User Likes

## Installation

### Clone Repository

```bash
git clone https://github.com/DimpleNaik/social-app.git
cd social-app
```

### Backend Setup

```bash
cd fastapi_social_app

python -m venv venv

source venv/bin/activate
# Windows
# venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file and configure:

```env
DATABASE_URL=your_database_url
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```
<img width="357" height="795" alt="Screenshot 2026-06-13 at 9 38 41 PM" src="https://github.com/user-attachments/assets/be23aedb-eb60-4d54-a9a5-fd911b24a380" />

Run migrations:

```bash
alembic upgrade head
```

Start the backend server:

```bash
uvicorn app.main:app --reload
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

### Frontend Setup

```bash
cd frontend_social_app

npm install

npx expo start
```

Run the application on:

* Android Emulator
* iOS Simulator
* Physical Device using Expo Go

## Future Improvements

* User Profile Page
* Image Uploads
* Comments System
* Follow/Unfollow Users
* Real-time Notifications
* Dark Mode
* Search Functionality

## Author

**Dimple Naik**

Software Engineer | React Native | ReactJS | FastAPI | PostgreSQL

GitHub: https://github.com/DimpleNaik
