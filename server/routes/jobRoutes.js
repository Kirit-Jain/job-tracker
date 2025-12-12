const express = require('express');
const router = express.Router();
const {
    getJobs,
    createJob,
    updateJob,
    deleteJob,
} = require('../controllers/jobController');

// Chainable route handlers for clearner code
router.route('/').get(getJobs).post(createJob);
router.route('/:id').put(updateJob).delete(deleteJob);

module.exports = router;