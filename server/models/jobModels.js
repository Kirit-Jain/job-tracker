const mongoose = require('mongoose');


const jobSchema = mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, 'Please add a company name'],
            trim: true,
        },
        position: {
            type: String,
            required: [true, 'Please add a position'],
        },
        status: {
            type: String,
            enum: ['To Apply', 'Applied', 'Interviewing', 'Offered', 'Rejected'],
            default: 'To Apply',
        },
        jobLocation: {
            type: String,
            default: 'Remote',
        },
        applyLink: {
            type: String,
        },
    },

    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Job', jobSchema);