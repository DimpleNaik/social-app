import time
from fastapi import FastAPI, Body, status, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
import psycopg2
from psycopg2.extras import RealDictCursor
from . import models, schemas, utils
from sqlalchemy.orm import Session
from .database import engine, get_db
from .routers import post, user


models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(post.router)
app.include_router(user.router)

while True:
    try:
        conn = psycopg2.connect(host='localhost', database='fastapi', user='postgres', 
                                password='Dimple123', cursor_factory=RealDictCursor)
        cursor = conn.cursor()
        print("Database Connected Successfully")
        break
    except Exception as e:
        print("Database Connection Failed")
        print("Error: ",e)
        time.sleep(2)

#fake db
my_posts = [
    {
        "id": 1,
        "title": "Post 1",
        "content": "Content of Post 1",
        "published": True,
    },
    {
        "id": 2,
        "title": "Post 2",
        "content": "Content of Post 2",
        "published": False,
    }
]

@app.get("/")
def read_root(db: Session = Depends(get_db)): 
    post = db.query(models.Post).all()
    return post

# create
@app.post("/create_posts", status_code=status.HTTP_201_CREATED, response_model=schemas.PostResponse)
def create_posts(post: schemas.CreatePost, db: Session = Depends(get_db)):

    # cursor.execute(
    #     """
    #     INSERT INTO posts (title, content, published)
    #     VALUES (%s, %s, %s)
    #     RETURNING *
    #     """,
    #     (post.title, post.content, post.published)
    # )

    # new_post = cursor.fetchone()

    # conn.commit()

    new_post = models.Post(
        title=post.title,
        content=post.content,
        published=post.published
    )

    db.add(new_post)

    db.commit()

    db.refresh(new_post)

    return new_post

#read all
@app.get("/posts")
def read_posts(db: Session = Depends(get_db)):
    # cursor.execute("SELECT * FROM posts")
    # posts = cursor.fetchall()
    post = db.query(models.Post).all()
    return post
    # print(posts)
    # return {
    #     "message": "Posts retrieved successfully",
    #     "data": posts
    # }

#read single post
# read single post
@app.get("/posts/{post_id}")
def read_post(post_id: int, db: Session = Depends(get_db)):

    # cursor.execute(
    #     """
    #     SELECT * FROM posts WHERE id = %s
    #     """,
    #     (post_id,)
    # )

    # post = cursor.fetchone()

    post = db.query(models.Post).filter(models.Post.id == post_id).first()

    if post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} was not found"
        )

    return {
        "message": "Post retrieved successfully",
        "data": post
    }
#update
# update
@app.put("/posts/{post_id}")
def update_post(
    post_id: int,
    updated_post: schemas.UpdatePost,
    db: Session = Depends(get_db)
):

    # cursor.execute(
    #     """
    #     UPDATE posts
    #     SET title = %s, content = %s, published = %s
    #     WHERE id = %s
    #     RETURNING *
    #     """,
    #     (
    #         updated_post.title,
    #         updated_post.content,
    #         updated_post.published,
    #         post_id
    #     )
    # )

    # post = cursor.fetchone()

    # conn.commit()

    post_query = db.query(models.Post).filter(models.Post.id == post_id)

    post = post_query.first()

    if post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} was not found"
        )

    post_query.update(updated_post.dict(), synchronize_session=False)
    # updated_post.dict() converts pydantic object into dictionary
    db.commit()

    return {
        "message": "Post updated successfully",
        "data": post_query.first()
    }


# delete
@app.delete("/posts/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_post(post_id: int, db: Session = Depends(get_db)):

    # cursor.execute(
    #     """
    #     DELETE FROM posts
    #     WHERE id = %s
    #     RETURNING *
    #     """,
    #     (post_id,)
    # )

    # deleted_post = cursor.fetchone()

    # conn.commit()

    post_query = db.query(models.Post).filter(models.Post.id == post_id)

    post = post_query.first()

    if post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} was not found"
        )

    post_query.delete(synchronize_session=False)

    db.commit()

    return {"message": "Post deleted successfully"}

@app.post("/create_users", status_code=status.HTTP_201_CREATED, response_model=schemas.UserResponse)
def create_user(user: schemas.CreateUser, db: Session = Depends(get_db)):

    # hash password - user.password
    hashed_password = utils.hash_password(user.password)
    user.password = hashed_password

    new_user = models.User(
        email=user.email,
        password=user.password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@app.get("/users/{id}", response_model = schemas.UserResponse)
def get_user(id: int, db : Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == id).first()

    if not user:
        raise HTTPException(
            status_code = status.HTTP_404_NOT_FOUND,
            detail = f"User with id {id} does not exists"
        )
    
    return user