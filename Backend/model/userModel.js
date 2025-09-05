const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        firstname:{
            type: String,
            required: true,
            trim: true
        },
        lastname:{
            type: String,   
            required: true,
            trim: true
        }
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        enum: ['admin', 'teamlead', 'employee']   
    },
    roletype: {
        type: Number,
        required: true,
        enum: [0, 1, 2]  // allowed values
    },
    createdBy: {
        id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        username: { type: String }
    },
    updatedBy: {
        id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        username: { type: String }
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    assignedTasks: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task'   // Assuming you have a Task model
    }]
});



module.exports = mongoose.model('User', userSchema);
