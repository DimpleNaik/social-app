from .. import models, schemas, oauth2
from fastapi import HTTPException, status, Depends, APIRouter
from sqlalchemy.orm import Session
from ..database import get_db
from typing import List
from sqlalchemy import func

router = APIRouter(
    prefix="/posts"
)

# @router.get("/", response_model=List[schemas.PostResponse])
# def read_root(db: Session = Depends(get_db), current_user: int = Depends(oauth2.get_current_user)): 
#     post = db.query(models.Post).all()
#     return post

# create
@router.post("/", status_code=status.HTTP_201_CREATED, response_model=schemas.PostResponse)
def create_posts(post: schemas.CreatePost, db: Session = Depends(get_db), 
                 current_user: int = Depends(oauth2.get_current_user)):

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
    print(current_user.id)
    print(current_user.email)
    new_post = models.Post(
        title=post.title,
        content=post.content,
        published=post.published,
        owner_id= current_user.id
    )

    db.add(new_post)

    db.commit()

    db.refresh(new_post)

    return new_post

#read all
@router.get("/", response_model=List[schemas.PostWithLikes])
def read_posts(db: Session = Depends(get_db),
               current_user: int = Depends(oauth2.get_current_user),
               limit: int = 10, skip: int = 0, search: str = ""):
    # cursor.execute("SELECT * FROM posts")
    # posts = cursor.fetchall()
    print("limit", limit)
    # post = db.query(models.Post).filter(models.Post.title.contains(search)).offset(skip).limit(limit).all()

    post = db.query(models.Post, func.count(models.Likes.post_id).label("likes")).join(
        models.Likes, models.Likes.post_id == models.Post.id, isouter=True
    ).group_by(models.Post.id).filter(models.Post.title.contains(search)).offset(skip).limit(limit).all()

    print("results", post)

    return post
    # print(posts)
    # return {
    #     "message": "Posts retrieved successfully",
    #     "data": posts
    # }

#read single post
# read single post
@router.get("/{post_id}", response_model=schemas.PostWithLikes)
def read_post(post_id: int, db: Session = Depends(get_db), 
              current_user: int = Depends(oauth2.get_current_user)):

    # cursor.execute(
    #     """
    #     SELECT * FROM posts WHERE id = %s
    #     """,
    #     (post_id,)
    # )

    # post = cursor.fetchone()

    # post = db.query(models.Post).filter(models.Post.id == post_id).first()

    post = db.query(models.Post, func.count(models.Likes.post_id).label("likes")).join(
        models.Likes, models.Likes.post_id == models.Post.id, isouter=True
    ).group_by(models.Post.id).filter(models.Post.id == post_id).first()

    if post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} was not found"
        )

    return post
#update
# update
@router.put("/{post_id}")
def update_post(
    post_id: int,
    updated_post: schemas.UpdatePost,
    db: Session = Depends(get_db),
    current_user: int = Depends(oauth2.get_current_user)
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

    print(current_user)
    post_query = db.query(models.Post).filter(models.Post.id == post_id)

    post = post_query.first()

    if post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} was not found"
        )
    if post.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to perform this action"
        )
    post_query.update(updated_post.dict(), synchronize_session=False)
    # updated_post.dict() converts pydantic object into dictionary
    db.commit()

    return {
        "message": "Post updated successfully",
        "data": post_query.first()
    }


# delete
@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_post(post_id: int, db: Session = Depends(get_db), 
                current_user: int = Depends(oauth2.get_current_user)):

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
    print(current_user)

    post_query = db.query(models.Post).filter(models.Post.id == post_id)

    post = post_query.first()

    if post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} was not found"
        )

    if post.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to perform this action"
        )
    post_query.delete(synchronize_session=False)

    db.commit()

    return {"message": "Post deleted successfully"}
