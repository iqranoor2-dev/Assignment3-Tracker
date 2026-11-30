const { default: mongoose, Collection } = require("mongoose");
// Defines the fields for each assignment
let assignmentModel = mongoose.Schema({
    name: String,
    course: String,
    deadline: String,
    description: String,
    status: String
},
{
    collection: "assignments"
});
// Exports the Assignment model
module.exports=mongoose.model('Assignment',assignmentModel);