import { emitWarning } from "node:process";
import { sequelize } from "../connection.js"; 
import { DataTypes } from "sequelize";


export const UserModel = sequelize.define(
    // Table name
    'Users',

    // Table attributes
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        name:{
            type: DataTypes.STRING(255),
            allowNull: false,
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
                notNull: true,
                notEmpty: true
            }
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate:{
                notEmpty: true,
                notNull: true,
                checkPassLen(value){
                    if(value.length <=6){
                        throw new Error("Password length must be greater than 6 characters");
                    }
                }
            }
        },

        role:{
            type: DataTypes.ENUM,
            values: ["Admin", "User"],
            defaultValue: "User",
            allowNull: false,
            validate:{
                notNull: true,
                notEmpty: true
            }
        }
    },

    {
        timestamps: true,
        freezeTableName: true,

        hooks: {
            beforeCreate(user){
                if(user.name.length < 2){
                    throw new Error("Name length must be greater than 2 characters")
                }
            }
        }
    }
);