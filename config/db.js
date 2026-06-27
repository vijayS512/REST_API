const mongoose = require("mongoose")

const connectDB = async () => {
    mongoose.connect("mongodb://localhost:27017/CCA")
        .then(() => {
            console.log("DatabAse connected  successfully")
        })
        .catch((error) => {
            console.log(error)
        })
}

module.exports = connectDB;