const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const categoryImagesFilePath = path.join(__dirname, '../data/categoryImages.json');

// Helper function to read category images
const getCategoryImages = () => {
    try {
        const data = fs.readFileSync(categoryImagesFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return default images
        return {};
    }
};

// Helper function to save category images
const saveCategoryImages = (images) => {
    try {
        const dir = path.dirname(categoryImagesFilePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(categoryImagesFilePath, JSON.stringify(images, null, 2), 'utf8');
    } catch (error) {
        console.error('Error saving category images:', error);
        throw error;
    }
};

// GET /api/categories/images - Get all category images
router.get('/images', (req, res) => {
    try {
        const images = getCategoryImages();
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching category images', error: error.message });
    }
});

// PUT /api/categories/images - Update category images
router.put('/images', (req, res) => {
    try {
        const { categoryImages } = req.body;
        
        if (!categoryImages || typeof categoryImages !== 'object') {
            return res.status(400).json({ message: 'Invalid category images data' });
        }

        // Validate all image URLs
        for (const [category, imageUrl] of Object.entries(categoryImages)) {
            if (imageUrl && !isValidImageUrl(imageUrl)) {
                return res.status(400).json({ 
                    message: `Invalid image URL for category: ${category}` 
                });
            }
        }

        saveCategoryImages(categoryImages);
        res.json({ message: 'Category images updated successfully', categoryImages });
    } catch (error) {
        console.error('Error updating category images:', error);
        res.status(500).json({ message: 'Error updating category images', error: error.message });
    }
});

// PUT /api/categories/images/:category - Update single category image
router.put('/images/:category', (req, res) => {
    try {
        const category = decodeURIComponent(req.params.category);
        const { imageUrl } = req.body;

        if (!imageUrl || typeof imageUrl !== 'string') {
            return res.status(400).json({ message: 'Image URL is required' });
        }

        if (!isValidImageUrl(imageUrl)) {
            return res.status(400).json({ message: 'Invalid image URL' });
        }

        const images = getCategoryImages();
        images[category] = imageUrl.trim();
        saveCategoryImages(images);

        res.json({ 
            message: 'Category image updated successfully', 
            category,
            imageUrl: images[category]
        });
    } catch (error) {
        console.error('Error updating category image:', error);
        res.status(500).json({ message: 'Error updating category image', error: error.message });
    }
});

// Helper function to validate image URL
function isValidImageUrl(url) {
    if (!url || typeof url !== 'string') return false;
    if (url.trim() === '') return false;
    
    try {
        const urlObj = new URL(url);
        return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
    } catch {
        return false;
    }
}

module.exports = router;

