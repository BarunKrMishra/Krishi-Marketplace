const { Feedback, User } = require('../models');

// Submit feedback
const submitFeedback = async (req, res) => {
  try {
    const { feedback_type, title, description, rating } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    const feedback = await Feedback.create({
      user_id: req.user?._id || null,
      feedback_type: feedback_type || 'general',
      title,
      description,
      rating: rating || null,
      status: 'pending'
    });

    const feedbackObj = feedback.toJSON();
    feedbackObj.feedback_id = feedback._id.toString();
    delete feedbackObj._id;

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: { feedback: feedbackObj }
    });
  } catch (error) {
    console.error('Submit Feedback Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit feedback',
      error: error.message
    });
  }
};

// Get all feedback (admin)
const getAllFeedback = async (req, res) => {
  try {
    const { status, feedback_type, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    if (feedback_type) {
      query.feedback_type = feedback_type;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [feedback, count] = await Promise.all([
      Feedback.find(query)
        .populate('user_id', 'name phone_number role')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Feedback.countDocuments(query)
    ]);

    const transformed = feedback.map(fb => {
      const fbObj = {
        feedback_id: fb._id.toString(),
        ...fb,
        user: fb.user_id ? {
          user_id: fb.user_id._id ? fb.user_id._id.toString() : fb.user_id.toString(),
          name: fb.user_id.name,
          phone_number: fb.user_id.phone_number,
          role: fb.user_id.role
        } : null
      };
      delete fbObj.user_id;
      delete fbObj._id;
      return fbObj;
    });

    res.json({
      success: true,
      data: {
        feedback: transformed,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / parseInt(limit))
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback',
      error: error.message
    });
  }
};

// Get user's feedback
const getUserFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ user_id: req.user._id })
      .sort({ created_at: -1 })
      .lean();

    const transformed = feedback.map(fb => {
      const fbObj = {
        feedback_id: fb._id.toString(),
        ...fb
      };
      delete fbObj._id;
      return fbObj;
    });

    res.json({
      success: true,
      data: { feedback: transformed }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback',
      error: error.message
    });
  }
};

// Update feedback status (admin)
const updateFeedbackStatus = async (req, res) => {
  try {
    const { feedback_id } = req.params;
    const { status, response } = req.body;

    const feedback = await Feedback.findById(feedback_id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found'
      });
    }

    if (status) {
      feedback.status = status;
      if (status !== 'pending') {
        feedback.reviewed_by = req.user._id;
        feedback.reviewed_at = new Date();
      }
    }
    if (response) {
      feedback.response = response;
    }

    await feedback.save();

    const feedbackObj = feedback.toJSON();
    feedbackObj.feedback_id = feedback._id.toString();
    delete feedbackObj._id;

    res.json({
      success: true,
      message: 'Feedback updated successfully',
      data: { feedback: feedbackObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update feedback',
      error: error.message
    });
  }
};

module.exports = {
  submitFeedback,
  getAllFeedback,
  getUserFeedback,
  updateFeedbackStatus
};
