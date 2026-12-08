const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings');
const { protect, adminOnly } = require('../middleware/auth');

// GET store contact settings
router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne().lean();
    if (!settings) {
      settings = await Settings.create({
        whatsappNumber: '',
        phone: '',
        email: 'admin@mstore.in',
        address: 'Kootanad, Palakkad',
        workingHours: '10:00 AM - 9:00 PM Daily',
        instagram: 'https://instagram.com/m_store_official',
      });
    }
    res.json(settings);
  } catch (err) {
    console.error('Error fetching settings:', err);
    res.json({
      whatsappNumber: '',
      phone: '',
      email: 'admin@mstore.in',
      address: 'Kootanad, Palakkad',
      workingHours: '10:00 AM - 9:00 PM Daily',
      instagram: 'https://instagram.com/m_store_official',
    });
  }
});

// UPDATE store contact settings (Admin Only)
router.put('/', protect, adminOnly, async (req, res) => {
  try {
    const { whatsappNumber, phone, email, address, workingHours, instagram } = req.body;
    let settings = await Settings.findOne();

    if (!settings) {
      settings = new Settings({});
    }

    if (whatsappNumber !== undefined) settings.whatsappNumber = String(whatsappNumber).trim();
    if (phone !== undefined) settings.phone = String(phone).trim();
    if (email !== undefined) settings.email = String(email).trim();
    if (address !== undefined) settings.address = String(address).trim();
    if (workingHours !== undefined) settings.workingHours = String(workingHours).trim();
    if (instagram !== undefined) settings.instagram = String(instagram).trim();

    await settings.save();
    res.json(settings);
  } catch (err) {
    console.error('Error updating settings:', err);
    res.status(500).json({ error: 'Failed to update store settings' });
  }
});

module.exports = router;
