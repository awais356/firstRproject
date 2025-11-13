const mongoose = require('mongoose');

const referralSchema = new mongoose.Schema({
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  referralType: {
    type: String,
    enum: ['Medical', 'Housing', 'Employment', 'Legal', 'Education', 'Mental Health', 'Substance Abuse', 'Other'],
    required: true
  },
  referredTo: {
    organizationName: {
      type: String,
      required: true
    },
    contactPerson: String,
    phone: String,
    email: String,
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String
    }
  },
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff',
    required: true
  },
  referralDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Completed', 'Declined', 'Cancelled'],
    default: 'Pending'
  },
  followUpDate: Date,
  notes: String,
  outcome: {
    type: String,
    enum: ['Successful', 'Unsuccessful', 'Pending', 'N/A']
  },
  outcomeNotes: String
}, {
  timestamps: true
});

referralSchema.index({ client: 1, referralDate: -1 });
referralSchema.index({ status: 1 });

module.exports = mongoose.model('Referral', referralSchema);

