import { sequelize } from "../connection.js";
import { DataTypes , Model, Sequelize } from "sequelize";
import { UserModel } from "./users.model.js";
import { PostModel } from "./posts.model.js";

export class CommentModel extends Model{};

CommentModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        content:{
            type: DataTypes.TEXT,
            allowNull: false,
            validate: {
                len : [2, 500000],
                notNull: true,
                notEmpty: true
            }
        },

        postId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notNull: true,
                notEmpty: true
            },
            references: {
                model: "posts",
                key: "id"
            }
        },

        userId : {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notNull: true,
                notEmpty: true
            },
            references: {
                model: "users",
                key: "id"
            }
        }
    },

    {
        sequelize,
        timestamps: true,
        modelName: "CommentModel",
        tableName: "comments"
    }
);

PostModel.hasMany(CommentModel,{
    foreignKey: "postId",
    as: "comments"
});
CommentModel.belongsTo(PostModel,{
    foreignKey: "postId",
    as: "post"
});


UserModel.hasMany(CommentModel, {
    foreignKey: "userId"
});
CommentModel.belongsTo(UserModel, {
    foreignKey: "userId",
    as: "user"
});
