const foodModel = require('../models/fooditem.model');
const storageService = require('../services/storage.services');
const { v4: uuid } = require('uuid');
const Like = require('../models/likes.model');
const saveModel = require('../models/save.model');

async function createFood(req, res) {
    try {
        if (!req.foodPartner || !req.foodPartner._id) {
            return res.status(401).json({
                message: 'Food partner authentication required'
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: 'Video file is required'
            });
        }

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

        const foodItem = await foodModel.create({
            name: req.body.name,
            video: fileUploadResult.url,
            description: req.body.description,
            foodPartner: req.foodPartner._id
        });
       
        res.status(201).json({
            message: 'Food item created successfully',
            food: foodItem
        });
    } catch (error) {
        console.error('Error creating food:', error);
        res.status(500).json({
            message: 'Error creating food item',
            error: error.message
        });
    }
}

async function getFoodItems(req, res) {
    try {
        const foodItems = await foodModel.find({})
            .populate('foodPartner', 'name address')
            .lean();
        
        res.status(200).json({
            message: 'Food items retrieved successfully',
            foodItems: foodItems
        });
    } catch (error) {
        console.error('Error fetching food items:', error);
        res.status(500).json({
            message: 'Error fetching food items',
            error: error.message
        });
    }
}

async function likeFood(req, res) {
    try {
        const { foodId } = req.body;
        const userId = req.user._id;

        const existingLike = await Like.findOne({
            user: userId,
            food: foodId
        });

        if (existingLike) {
            // Unlike
            await Like.deleteOne({ _id: existingLike._id });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { likeCount: -1 }
            });
            
            return res.status(200).json({
                message: 'Food unliked',
                like: false
            });
        } else {
            // Like
            await Like.create({
                user: userId,
                food: foodId
            });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { likeCount: 1 }
            });
            
            return res.status(200).json({
                message: 'Food liked',
                like: true
            });
        }
    } catch (error) {
        console.error('Error toggling like:', error);
        res.status(500).json({
            message: 'Error toggling like',
            error: error.message
        });
    }
}

async function saveFood(req, res) {
    try {
        const { foodId } = req.body;
        const userId = req.user._id;

        const existingSave = await saveModel.findOne({
            user: userId,
            food: foodId
        });

        if (existingSave) {
            // Unsave
            await saveModel.deleteOne({ _id: existingSave._id });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { savesCount: -1 }
            });
            
            return res.status(200).json({
                message: 'Food unsaved',
                save: false
            });
        } else {
            // Save
            await saveModel.create({
                user: userId,
                food: foodId
            });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { savesCount: 1 }
            });
            
            return res.status(200).json({
                message: 'Food saved',
                save: true
            });
        }
    } catch (error) {
        console.error('Error toggling save:', error);
        res.status(500).json({
            message: 'Error toggling save',
            error: error.message
        });
    }
}

async function getSavedFoods(req, res) {
    try {
        const userId = req.user._id;

        const savedFoods = await saveModel.find({ user: userId })
            .populate({
                path: 'food',
                populate: {
                    path: 'foodPartner',
                    select: 'name address'
                }
            })
            .lean();

        res.status(200).json({
            message: 'Saved foods retrieved successfully',
            savedFoods: savedFoods
        });
    } catch (error) {
        console.error('Error fetching saved foods:', error);
        res.status(500).json({
            message: 'Error fetching saved foods',
            error: error.message
        });
    }
}

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSavedFoods
};