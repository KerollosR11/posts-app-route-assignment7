import { sequelize } from "../../DB/connection.js";
import { CommentModel } from "../../DB/Models/comments.model.js";
import { PostModel } from "../../DB/Models/posts.model.js";
import { UserModel } from "../../DB/Models/users.model.js";

export const getAllPosts = async (req, res)=>{
    try {
        const allPosts = await PostModel.findAll(
            {
                attributes: ["id", "title"],
                include: [
                    {
                        model: UserModel,
                        attributes: ["id", "name"]
                    },
                    {
                        model: CommentModel,
                        as: "comments",
                        attributes: ["id", "content"]
                    }
                ]
            }
        );

        return res.status(200).json({message: "All Posts fetched successfully!", Data: allPosts});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const createPost = async (req, res)=>{
    try {
        const {title, content, userId} = req.body;

        const checkingUserExist = await UserModel.findOne({where:{id : userId}});
        if(!checkingUserExist){
            return res.status(404).json({message: "Error, User Not Found!!"});
        }

        const newPost =  PostModel.build(
            {
                title,
                content,
                userId
            }
        );

        await newPost.save();
        return res.status(201).json({message: "New Post created Successfully!!", Data: newPost});
    } catch (error) {
        console.log(error);
        
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};


export const deletePost = async (req, res)=>{
    try {
        const {postId} = req.params;
        const {userId} = req.body;

        const user = await UserModel.findByPk(userId);
        if(!user){
            return res.status(404).json({message: "Error, User Not Found!!"});
        }

        const post = await PostModel.findByPk(postId);
        if(!post){
            return res.status(404).json({message: "Error, Post Not Found!!"});
        }

        if(post.userId !== userId){
            return res.status(400).json({message: "Error, You are not authorized to delete this post"});
        }


        const destroyingPost = await PostModel.destroy({where: {id: postId}});

        return res.status(200).json({message: "Post deleted Successfully!!", Data: destroyingPost});
    } catch (error) {
        console.log(error);
        
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};


export const commentCount = async (req, res)=>{
    try{
        const allposts = await PostModel.findAll(
            {
                attributes: ["id", "title",
                    [sequelize.fn("COUNT", sequelize.col("comments.id")), "commentsCount"]
                ],
                include: [
                    {
                        model: CommentModel,
                        as: "comments",
                        attributes: []
                    }
                ],
                group: ["PostModel.id"]
            }
        );
        return res.status(200).json({message: "Posts fetched Successfully!!", Data: allposts});
    
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
}; 