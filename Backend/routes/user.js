const express = require('express');
const router = express.Router();

const createUser = require('../controller/createUser');
router.post('/createUser', createUser.createUser);


const login = require('../controller/login');
router.post('/login', login.login);

const getEmployee = require('../controller/getEmployee');
router.get('/getEmployee', getEmployee.getEmployee);


const getTeamLead = require('../controller/getTeamLead');
router.get('/getTeamLead', getTeamLead.getTeamLead);


const deleteUser = require('../controller/deleteUser');
router.delete('/deleteUser/:userId', deleteUser.deleteUser);


const addTask = require('../controller/addTask');
router.post('/addTask', addTask.addTask);

const getTask = require('../controller/getTask');
router.get('/getTask/:empId', getTask.getTask);


module.exports = router;

