const express = require('express');
const router = express.Router();
const Referral = require('../models/Referral');
const Client = require('../models/Client');

// Get all referrals
router.get('/', async (req, res) => {
  try {
    const { status, clientId, referralType, page = 1, limit = 20 } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (clientId) query.client = clientId;
    if (referralType) query.referralType = referralType;
    
    const skip = (page - 1) * limit;
    const referrals = await Referral.find(query)
      .populate('client', 'firstName lastName')
      .populate('referredBy', 'firstName lastName')
      .sort({ referralDate: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Referral.countDocuments(query);
    
    res.json({
      referrals,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single referral
router.get('/:id', async (req, res) => {
  try {
    const referral = await Referral.findById(req.params.id)
      .populate('client', 'firstName lastName')
      .populate('referredBy', 'firstName lastName');
    if (!referral) {
      return res.status(404).json({ error: 'Referral not found' });
    }
    res.json(referral);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new referral
router.post('/', async (req, res) => {
  try {
    // Verify client exists
    const client = await Client.findById(req.body.client);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    const referral = new Referral(req.body);
    await referral.save();
    await referral.populate('client', 'firstName lastName');
    await referral.populate('referredBy', 'firstName lastName');
    res.status(201).json(referral);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update referral
router.put('/:id', async (req, res) => {
  try {
    const referral = await Referral.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('client', 'firstName lastName')
      .populate('referredBy', 'firstName lastName');
    
    if (!referral) {
      return res.status(404).json({ error: 'Referral not found' });
    }
    res.json(referral);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete referral
router.delete('/:id', async (req, res) => {
  try {
    const referral = await Referral.findByIdAndDelete(req.params.id);
    if (!referral) {
      return res.status(404).json({ error: 'Referral not found' });
    }
    res.json({ message: 'Referral deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

