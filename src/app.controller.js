import { connectDB, syncDB } from "./DB/connection.js";
import { postsRouter, userRouter, commentsRouter } from "./Modules/index.js";
import { UserModel } from "./DB/Models/users.model.js";
import { PostModel } from "./DB/Models/posts.model.js";
import { CommentModel } from "./DB/Models/comments.model.js";

export const bootstrap =async (app, express)=>{
    app.use(express.json());
    await connectDB();
    await syncDB();

    app.use("/api/v1/users", userRouter);
    app.use("/api/v1/posts", postsRouter);    
    app.use("/api/v1/posts/comments", commentsRouter);    



    app.all("/*dummy", (req, res)=>{
        return res.status(404).json({message: "Error, Page Not Found!"});
    });
};