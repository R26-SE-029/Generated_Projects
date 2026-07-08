import { validate, body } from 'express-validator';
import Feedback from '../models/Feedback.js';

export const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    return res.json({ success: true, data: feedbacks });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Server Error' });
  }
};

export const getFeedbackById = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return res.status(404).json({ success: false, message: 'Feedback not found' });
    }
    return res.json({ success: true, data: feedback });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Server Error' });
  }
};

export const createFeedback = async (req, res) => {
  try {
    await validate(req.body)(async (err) => {
      if (err) {
        return res.status(400).json({ success: false, errors: err.details.map(detail => detail.message) });
      }
    });

    const feedback = new Feedback({
      ...req.body,
    });

    await feedback.save();
    return res.status(201).json({ success: true, data: feedback });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Server Error' });
  }
};

export const updateFeedback = async (req, res) => {
  try {
    await validate(req.body)(async (err) => {
      if (err) {
        return res.status(400).json({ success: false, errors: err.details.map(detail => detail.message) });
      }
    });

    const feedback = await Feedback.findByIdAndUpdate(req.params.id, { ...req.body }, { new: true });
    if (!feedback) {
      return res.status(404).json({ success: false, message: 'Feedback not found' });
    }
    return res.json({ success: true, data: feedback });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Server Error' });
  }
};

export const deleteFeedback = async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: 'Feedback deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Server Error' });
};