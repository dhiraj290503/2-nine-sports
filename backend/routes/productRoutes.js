const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const productsFilePath = path.join(__dirname, '../data/products.json');

// Middleware to log all requests
router.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    console.log('Query params:', req.query);
    console.log('Route params:', req.params);
    next();
});

// Helper function to read products
const getProducts = () => {
    const data = fs.readFileSync(productsFilePath, 'utf8');
    return JSON.parse(data);
};

// Helper function to save products
const saveProducts = (products) => {
    try {
        // Ensure directory exists
        const dir = path.dirname(productsFilePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        
        // Write file with proper formatting
        const data = JSON.stringify(products, null, 2);
        fs.writeFileSync(productsFilePath, data, 'utf8');
        
        // Verify write was successful by reading back
        const verify = fs.readFileSync(productsFilePath, 'utf8');
        if (!verify) {
            throw new Error('File write verification failed');
        }
    } catch (error) {
        console.error('Error saving products file:', error);
        throw error;
    }
};

// GET /api/products
router.get('/', (req, res) => {
    try {
        const products = getProducts();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
});

// POST /api/products - Add new product (must come before /:id routes)
router.post('/', (req, res) => {
    try {
        const { name, price, description, image, category } = req.body;

        // Validation
        if (!name || !price || !description || !image || !category) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Validate image URL
        if (image && !isValidImageUrl(image)) {
            return res.status(400).json({ message: 'Invalid image URL' });
        }

        const products = getProducts();
        const newProduct = {
            id: Date.now().toString(),
            name: name.trim(),
            price: parseFloat(price),
            description: description.trim(),
            image: image.trim(),
            category: category.trim()
        };

        products.push(newProduct);
        saveProducts(products);

        res.status(201).json(newProduct);
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ message: 'Error adding product', error: error.message });
    }
});

// PUT /api/products/:id - Update product (must come before GET /:id)
router.put('/:id', (req, res) => {
    try {
        const productId = req.params.id;
        const { name, price, description, image, category } = req.body;

        console.log('=== PUT REQUEST RECEIVED ===');
        console.log('Route: PUT /api/products/:id');
        console.log('Product ID from params:', productId, 'Type:', typeof productId);
        console.log('Request body:', req.body);
        console.log('Request headers:', req.headers);

        // Validation - ensure all required fields are provided
        if (!name || price === undefined || !description || !image || !category) {
            return res.status(400).json({ 
                message: 'All fields are required',
                received: { name: !!name, price: price !== undefined, description: !!description, image: !!image, category: !!category }
            });
        }

        const products = getProducts();
        const productIndex = products.findIndex(p => String(p.id) === String(productId));

        console.log('Product index:', productIndex);
        console.log('Total products:', products.length);

        if (productIndex === -1) {
            return res.status(404).json({ 
                message: 'Product not found',
                productId: productId,
                availableIds: products.map(p => p.id)
            });
        }

        // Validate image URL
        if (image && !isValidImageUrl(image)) {
            return res.status(400).json({ message: 'Invalid image URL' });
        }

        // Update product - ensure all fields are updated
        const updatedProduct = {
            id: products[productIndex].id, // Preserve original ID
            name: name.trim(),
            price: parseFloat(price),
            description: description.trim(),
            image: image.trim(),
            category: category.trim()
        };

        products[productIndex] = updatedProduct;
        
        // Save to file
        try {
            saveProducts(products);
            console.log('Product updated successfully:', updatedProduct);
            res.json(updatedProduct);
        } catch (saveError) {
            console.error('Error saving products to file:', saveError);
            res.status(500).json({ 
                message: 'Error saving product to file', 
                error: saveError.message 
            });
        }
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ 
            message: 'Error updating product', 
            error: error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
});

// DELETE /api/products/:id - Delete product (must come before GET /:id)
router.delete('/:id', (req, res) => {
    try {
        const productId = req.params.id;
        const products = getProducts();
        const productIndex = products.findIndex(p => String(p.id) === String(productId));

        if (productIndex === -1) {
            return res.status(404).json({ message: 'Product not found' });
        }

        products.splice(productIndex, 1);
        saveProducts(products);

        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Error deleting product', error: error.message });
    }
});

// GET /api/products/:id (must come last to avoid conflicts)
router.get('/:id', (req, res) => {
    try {
        const productId = req.params.id;
        console.log('GET /api/products/:id - Product ID:', productId);
        const products = getProducts();
        const product = products.find(p => String(p.id) === String(productId));
        
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ message: 'Error fetching product', error: error.message });
    }
});

// Debug route to check all registered routes
router.use((req, res, next) => {
    console.log('Unmatched route:', req.method, req.path);
    res.status(404).json({ 
        message: 'Route not found',
        method: req.method,
        path: req.path,
        originalUrl: req.originalUrl
    });
});

// Helper function to validate image URL
function isValidImageUrl(url) {
    if (!url || typeof url !== 'string') return false;
    
    // Allow empty string (will use default)
    if (url.trim() === '') return true;
    
    // Check if it's a valid URL
    try {
        const urlObj = new URL(url);
        return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
    } catch {
        return false;
    }
}

// Log all registered routes on startup
console.log('Product routes registered:');
console.log('  GET    /api/products');
console.log('  POST   /api/products');
console.log('  PUT    /api/products/:id');
console.log('  DELETE /api/products/:id');
console.log('  GET    /api/products/:id');

module.exports = router;
