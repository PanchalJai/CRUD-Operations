const User = require("../models/user");

const create = async (req,res) => {
    try {
        const newUser = new User(req.body);
        const { email } = newUser;

        const userExist = await User.findOne({email});
        if (userExist) {
            return res.status(400).json({ message: "User allready exist." });
        }
        const savedData = await newUser.save();
        console.log(savedData);
        // res.status(200).json(savedData);
        res.status(200).json({message: "User saved successfully."})
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
    
}

const getAllUsers = async (req,res) => {
    try {
        const userData = await User.find();
        if (!userData || userData.length === 0) {
            return res.status(404).json({ message: "User Data not found! Please Add some Data" });
        }
        res.status(200).json(userData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
    
}

const getUserById = async (req,res) => {
    try {
        const id = req.params.id;
        const userExist  =  await User.findById(id);
        if (!userExist) {
            return res.status(404).json({message: "User not found! or invalid user id! "})
        }
        res.status(200).json(userExist);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
}

const updateUser = async (req,res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User not found! or invalid user id! " })
        }
        const updateUser = await User.findByIdAndUpdate(id, req.body, {
            new: true
        })
        res.status(200).json({message: "User update successfully."})
        // res.status(200).json(updateUser);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
}

const deleteUser = async (req,res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User not found! or invalid user id! " })
        }
        const deleteData = await User.findByIdAndDelete(id);
        console.log(deleteData);
        res.status(200).json({message: "User delete successfully."})
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
}


module.exports = {
    create,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
}