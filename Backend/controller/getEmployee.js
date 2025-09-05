const User = require('../model/userModel');

exports.getEmployee = async (req, res) =>{
    try {

        const employees = await User.find({ role: 'employee' }).select('name.firstname name.lastname email role roletype');
        res.status(200).json({ employees });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }   
}