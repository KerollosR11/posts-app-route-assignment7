import { Op, where } from "sequelize";
import { CommentModel } from "../../DB/Models/comments.model.js";
import { PostModel } from "../../DB/Models/posts.model.js";
import { UserModel } from "../../DB/Models/users.model.js";



export const postComments = async (req, res)=>{
    try {
        const comments = req.body;

        if(comments.length === 0){
            return res.status(400).json({message: "Error, Add array of comments"});
        }

        const newComments = await CommentModel.bulkCreate(comments);

        return res.status(201).json({message: "Comments created successfully!!", Data: newComments});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const updateComment = async (req, res)=>{
    try {
        const {id} = req.params;
        const {content, userId} = req.body;

        const user = await UserModel.findByPk(userId);
        if(!user){
            return res.status(404).json({message: "Error, User Not Found!!"});
        }

        const comment = await CommentModel.findByPk(id);
        if(!comment){
            return res.status(404).json({message: "Error, Comment Not Found!!"});
        }

        if(comment.userId !== userId){
            return res.status(400).json({message: "Error, You are not authorized to update this comment"});
        }

        const updates = await CommentModel.update(
            {content : content},
            { where: {id : id,}
        });

        return res.status(200).json({message: "Comment updated successfully!", Data : updates});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const findOrCreateComment = async (req, res)=>{
    try {
        const {content, userId, postId} = req.body;

        const user = await UserModel.findByPk(userId);
        if(!user){
            return res.status(404).json({message: "Error, User Not Found!!"});
        }

        const post = await PostModel.findByPk(postId);
        if(!post){
            return res.status(404).json({message: "Error, Post Not Found!!"});
        }

        const [comment, created] = await CommentModel.findOrCreate(
            {
                where: {content ,userId, postId},
                defaults: {content, userId, postId}
            }
        );
        if(created){
            return res.status(201).json({message: "New comment created successfully!", Data: comment , created: created});
        }
        return res.status(200).json({message: "Comment already Exist", Data: comment , created: created});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const commentSearch = async (req, res)=>{
    try {
        const {word} = req.query;

        if(!word){
            return res.status(409).json({message: "Error, Please provide a search word to start searching"})
        }

        const searchResult = await CommentModel.findAndCountAll(
            {
                where: {
                    content : {
                        [Op.like] : `%${word}%`
                    }
                }
            }
        );



        return res.status(200).json({message: "Comments retrived successfully!", Count : searchResult.count, Comments: searchResult.rows});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const getNewestComments = async (req, res)=>{
    try {
        const {postId} = req.params;

        const post = await PostModel.findByPk(postId);
        if(!post){
            return res.status(404).json({message: "Error, Post not found!"});
        }

        const comments = await CommentModel.findAll(
            {
                where:{postId},
                attributes: ["id", "content", "createdAt"],
                order: [['createdAt', 'DESC']],
                limit: 3
            }
        );

        return res.status(200).json({message: "Recent 3 comments retreived successfully!", Comments: comments});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const getComment = async (req, res)=>{
    try {
        const {id} = req.params;
        
        const comment = await CommentModel.findByPk(id, 
            {
                include: [
                    {
                        model: UserModel,
                        attributes: ["id", "name", "email"],
                        as: "user"
                    },
                    {
                        model: PostModel,
                        attributes: ["id", "title", "content"],
                        as: "post"
                    }
                ],
                attributes: ["id", "content"]
            }
        );
        if(!comment){
            return res.status(404).json({message: "Error, Comment Not Found!!"});
        }
        return res.status(200).json({message: "Comment fetched successfully!", Comment : comment});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};