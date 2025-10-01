const express = require('express');
const router = express.Router();
const foodPartnerModel = require('../models/foodpartner.model');
const foodModel = require('../models/fooditem.model');

router.get('/:id', async (req, res) => {
    try {
        const foodPartner = await foodPartnerModel.findById(req.params.id).lean();
        
        if (!foodPartner) {
            return res.status(404).json({ message: 'Food partner not found' });
        }

        const foodItems = await foodModel.find({ foodPartner: req.params.id }).lean();

        res.status(200).json({
            foodPartner: {
                ...foodPartner,
                foodItems: foodItems,
                totalMeals: foodItems.length,
                customersServed: Math.floor(Math.random() * 1000) // Mock data
            }
        });
    } catch (error) {
        console.error('Error fetching food partner:', error);
        res.status(500).json({ message: 'Error fetching food partner' });
    }
});

module.exports = router;