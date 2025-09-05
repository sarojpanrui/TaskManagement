const User = require('../model/userModel');

exports.createUser = async (req, res) => {
    try {
        const { firstname, lastname, email, password, role, roletype } = req.body;

        const newUser = new User({
            name: {
                firstname,
                lastname
            },
            email,
            password,
            role,
            roletype,
            username: req.body.email,
            createdAt: Date.now(),
        });

        await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};