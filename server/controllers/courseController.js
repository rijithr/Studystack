const Course = require('../models/Course');

const isValidUrl = (value) => {
  if (!value) return false;
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
};

const createCourse = async (req, res) => {
  try {
    const { title, instructions, price, fileUrl, thumbnailUrl } = req.body;
    if (!title || !instructions) {
      return res.status(400).json({ message: 'title and instructions are required' });
    }

    const file = req.files?.file?.[0];
    const thumbnail = req.files?.thumbnail?.[0];

    // Uploaded file wins if both an upload and a URL were provided.
    let filePath = null;
    let fileOriginalName = null;
    if (file) {
      filePath = `/uploads/${file.filename}`;
      fileOriginalName = file.originalname;
    } else if (fileUrl) {
      if (!isValidUrl(fileUrl)) {
        return res.status(400).json({ message: 'fileUrl must be a valid http(s) URL' });
      }
      filePath = fileUrl;
    }

    let thumbnailPath = null;
    if (thumbnail) {
      thumbnailPath = `/uploads/${thumbnail.filename}`;
    } else if (thumbnailUrl) {
      if (!isValidUrl(thumbnailUrl)) {
        return res.status(400).json({ message: 'thumbnailUrl must be a valid http(s) URL' });
      }
      thumbnailPath = thumbnailUrl;
    }

    const course = await Course.create({
      title,
      instructions,
      price: price || 0,
      instructor: req.user.id,
      filePath,
      fileOriginalName,
      thumbnailPath,
    });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('instructor', 'name email').sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('instructor', 'name email');
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not your course' });
    }
    const { title, instructions, price, fileUrl, thumbnailUrl } = req.body;
    if (title) course.title = title;
    if (instructions) course.instructions = instructions;
    if (price !== undefined) course.price = price;

    const file = req.files?.file?.[0];
    const thumbnail = req.files?.thumbnail?.[0];

    if (file) {
      course.filePath = `/uploads/${file.filename}`;
      course.fileOriginalName = file.originalname;
    } else if (fileUrl) {
      if (!isValidUrl(fileUrl)) {
        return res.status(400).json({ message: 'fileUrl must be a valid http(s) URL' });
      }
      course.filePath = fileUrl;
      course.fileOriginalName = null;
    }

    if (thumbnail) {
      course.thumbnailPath = `/uploads/${thumbnail.filename}`;
    } else if (thumbnailUrl) {
      if (!isValidUrl(thumbnailUrl)) {
        return res.status(400).json({ message: 'thumbnailUrl must be a valid http(s) URL' });
      }
      course.thumbnailPath = thumbnailUrl;
    }

    await course.save();
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not your course' });
    }
    await course.deleteOne();
    res.json({ message: 'Course deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { createCourse, getCourses, getCourseById, updateCourse, deleteCourse };
