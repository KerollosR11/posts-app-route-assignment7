import {Router} from "express";
import * as commentServices from "./comments.service.js";

const router = Router();

router.get("/details/:id", commentServices.getComment);

router.post("/add-bulk-comments", commentServices.postComments);

router.patch("/update-comment/:id", commentServices.updateComment);

router.post("/find-or-create", commentServices.findOrCreateComment);

router.get("/search", commentServices.commentSearch);

router.get("/newest/:postId", commentServices.getNewestComments);

export default router;
