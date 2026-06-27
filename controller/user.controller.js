const User = require("../model/user.model")

const createUser = async (req, res) => {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
        res.status(400).json("All Fields are required");
    }

    const newUser = new User({
        userName,
        email,
        password
    })
    await newUser.save()

    res.status(201).json("User Created Successfully");
}

const getUser = async (req, res) => {
    const getUser = await User.find()

    res.status(200).json({ data: getUser })
}
const updateUser = async (req, res) => {
    console.log(req.params.id)
    const id = req.params.id;
    const updateUser = await User.findByIdAndUpdate(
        { _id:id },
        { ...req.body },
        { new: true }
    )

    res.status(200).json({ message: "User updated successfully", user: updateUser })

}
const deleteUser = async (req, res) =>{
    const id = req.params.id;
    const deleteUser = await User.findByIdAndDelete({_id:id})
    res.status(200).json({message:"user delete successfully"})
}
module.exports = {
    createUser,
    getUser,
    updateUser,
    deleteUser
}