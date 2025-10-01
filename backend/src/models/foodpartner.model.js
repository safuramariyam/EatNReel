const mongoose = require('mongoose');
const { add } = require('three/tsl');

const foodPartnerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    contactName: { type: String, required: true },
    contactPhone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    password: { type: String, required: true },
})

const foodPartnerModel = mongoose.model('FoodPartner', foodPartnerSchema);

module.exports = foodPartnerModel;