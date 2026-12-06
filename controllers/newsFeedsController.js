const News = require('../models/newsModel');
const AppError = require('../utils/AppError');

exports.getAllNews = async (req, res, next) => {
    try {
        const news = await News.find();
        res.status(200).json({
            status: 'success',
            results: news.length,
            data: { news }
        });
    } catch (err) {
        next(err);
    }
};

exports.getNews = async (req, res, next) => {
    try {
        const news = await News.findById(req.params.id);
        if (!news) return next(new AppError('No news found with that ID', 404));
        res.status(200).json({ status: 'success', data: { news } });
    } catch (err) {
        next(err);
    }
};

exports.createNews = async (req, res, next) => {
    try {
        req.body.user = req.user.id;
        const news = await News.create(req.body);
        res.status(201).json({ status: 'success', data: { news } });
    } catch (err) {
        next(err);
    }
};

exports.updateNews = async (req, res, next) => {
    try {
        const news = await News.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!news) return next(new AppError('No news found with that ID', 404));
        res.status(200).json({ status: 'success', data: { news } });
    } catch (err) {
        next(err);
    }
};

exports.deleteNews = async (req, res, next) => {
    try {
        const news = await News.findByIdAndDelete(req.params.id);
        if (!news) return next(new AppError('No news found with that ID', 404));
        res.status(204).json({ status: 'success', data: null });
    } catch (err) {
        next(err);
    }
};
