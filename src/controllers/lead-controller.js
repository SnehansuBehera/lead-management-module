import Lead from '../models/lead.js';

export const createLead = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    const lead = new Lead({ name, email, phone, message });
    await lead.save();

    res.status(201).json({
      success: true,
      data: lead
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, errors: messages });
    }
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: leads });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
