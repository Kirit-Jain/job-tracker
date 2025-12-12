const Job = require('../models/jobModels');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public

const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Create a new job
// @route   POST /api/jobs
// @access  Public

const createJob = async (req, res) => {
    try {
        const { company, position, status } = req.body;

        if (!company || !position)
        {
            return res.status(400).json({ message: 'Company and Position are required' });
        }

        const job = await Job.create(req.body);
        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Public

const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) 
        {
            return res.status(404).json({ message: 'Job not found' });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedJob);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Public

const deleteJob = async (req, res) => {
    try{
        const job = await Job.findByIdAndDelete(req.params.id);

        if(!job) 
        {
            return res.status(404).json({ message: 'Job not found' });
        }

        res.status(200).json({ message: 'Job deleted successfully' });
    } catch (error) {
        console.error("Error deleting job:", error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getJobs,
    createJob,
    updateJob,
    deleteJob,
};