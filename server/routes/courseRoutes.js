const express = require('express');
const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require('../controllers/courseController');
const { protect, requireRole } = require('../middleware/auth');
const { uploadCourseAssets } = require('../middleware/upload');

const router = express.Router();

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/', protect, requireRole('instructor'), uploadCourseAssets, createCourse);
router.put('/:id', protect, requireRole('instructor'), uploadCourseAssets, updateCourse);
router.delete('/:id', protect, requireRole('instructor'), deleteCourse);

module.exports = router;
