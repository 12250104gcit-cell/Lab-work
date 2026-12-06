const mongoose = require('mongoose');

const newsFeedsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'A news title is required'],
        unique: true
    },
    description: {
        type: String,
        required: [true, 'A news description is required'],
        trim: true,
        maxlength: [40, 'A news description must have less or equal than 40 characters'],
        minlength: [10, 'A news description must have more or equal than 10 characters']
    },
    publishedAt: {
        type: Date,
        default: Date.now
    },
    content: {
        type: String,
        required: [true, 'News content is required'],
        trim: true
    },
    imageCover: {
        type: String,
        required: [true, 'A news cover image is required']
    },
    isPublished: {
        type: Boolean,
        default: false
    },
    publishedBy: String,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'News must belong to a user']
    }
});

newsFeedsSchema.pre(/^find/, function () {
    this.populate({
        path: 'user',
        select: 'name'
    });
});

module.exports = mongoose.model('NewsFeeds', newsFeedsSchema);
