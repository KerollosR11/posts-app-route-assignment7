import { UserModel } from "../../DB/Models/users.model.js";


export const userSignup = async (req, res)=>{
    try {
        const {name, email, password, role} = req.body;

        const checkingEmailExist = await UserModel.findOne({where: {email : email}});
        if(checkingEmailExist){
            return res.status(400).json({message: "Error, Email already exist!!"});
        }
        const newUser = UserModel.build({
            name, 
            email,
            password,
            role
        });
        await newUser.save();

        return res.status(201).json({message: "User created successfully!", Data: newUser});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const userUpdate = async (req, res)=>{
    try {
        const {id} = req.params;
        const {name, email, password, role} = req.body;

        const updates = await UserModel.upsert(
            {
                name, 
                email, 
                password, 
                role
            },
            {validate: false}
        );

        return res.status(201).json({message: "User created or updated successfully!", Data: updates});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

export const getUser = async (req, res)=>{
    try {
        const {id} = req.params;

        const checkingUserExist = await UserModel.findByPk(id);
        if(!checkingUserExist){
            return res.status(400).json({message: "Error, User Not Found!!"});
        }

        const user = await UserModel.findByPk(id, {
            attributes: {
                exclude: ["role"]
            }
        });

        return res.status(200).json({message: "User fetched successfully!!", Data : user});
    } catch (error) {
        return res.status(500).json({message: "Error, Something went wrong!"});
    }
};

