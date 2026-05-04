import { sequelize } from "../connection.js";
import { DataTypes , Model, Sequelize } from "sequelize";
import { UserModel } from "./users.model.js";


export class PostModel extends Model{}

PostModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        title:{
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notNull: true,
                notEmpty: true
            }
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
        modelName: "PostModel",
        tableName: "posts",
        paranoid: true
    }
);

UserModel.hasMany(PostModel, {
    foreignKey : "userId"
});
PostModel.belongsTo(UserModel, {
    foreignKey: "userId"
});

