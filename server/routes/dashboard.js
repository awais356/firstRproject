const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const Volunteer = require('../models/Volunteer');
const Staff = require('../models/Staff');
const Referral = require('../models/Referral');

router.get('/', async (req, res) => {
  try {
    const [
      totalClients,
      activeClients,
      totalVolunteers,
      activeVolunteers,
      totalStaff,
      activeStaff,
      totalReferrals,
      pendingReferrals,
      recentClients,
      recentReferrals
    ] = await Promise.all([
      Client.countDocuments(),
      Client.countDocuments({ status: 'Active' }),
      Volunteer.countDocuments(),
      Volunteer.countDocuments({ status: 'Active' }),
      Staff.countDocuments(),
      Staff.countDocuments({ status: 'Active' }),
      Referral.countDocuments(),
      Referral.countDocuments({ status: 'Pending' }),
      Client.find().sort({ createdAt: -1 }).limit(5).select('firstName lastName intakeDate status'),
      Referral.find().populate('client', 'firstName lastName').sort({ referralDate: -1 }).limit(5)
    ]);

    // Get referrals by type
    const referralsByType = await Referral.aggregate([
      {
        $group: {
          _id: '$referralType',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get clients by status
    const clientsByStatus = await Client.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      overview: {
        totalClients,
        activeClients,
        totalVolunteers,
        activeVolunteers,
        totalStaff,
        activeStaff,
        totalReferrals,
        pendingReferrals
      },
      charts: {
        referralsByType,
        clientsByStatus
      },
      recent: {
        clients: recentClients,
        referrals: recentReferrals
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

