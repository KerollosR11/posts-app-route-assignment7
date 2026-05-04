import {Router} from "express";
import * as postsServices from "./posts.service.js"

const router = Router();

router.get("/details", postsServices.getAllPosts);


router.post("/create-post", postsServices.createPost);

router.delete("/delete-post/:postId", postsServices.deletePost);

router.get("/comments-count", postsServices.commentCount);


export default router;