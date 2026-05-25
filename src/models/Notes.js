const {Schema, model} = require("mongoose");

const noteSchema = new Schema(
{
    title:{
        type: String,
        required: true
    },
    content:{
        type: String,
        required: true
    },
    tags: {
        type: [String],
        default: []
    }
},
{
    timestamps:true
}
);

module.exports = model("Note", noteSchema);