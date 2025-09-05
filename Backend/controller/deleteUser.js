const User = require('../model/userModel');

exports.deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;  
        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({ error: 'User not found' });
        }   
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }       
};