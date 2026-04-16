const Product = require('../models/Product');


exports.getProducts = async (req, res) => {
    try {
        const { search, category, page = 1, limit = 10 } = req.query;
        let query = {};

        
        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }

       
        if (category) {
            query.category = category;
        }

    
        const skip = (page - 1) * limit;
        const total = await Product.countDocuments(query);
        const products = await Product.find(query).limit(Number(limit)).skip(skip);

        res.status(200).json({
            success: true,
            count: total,
            totalPages: Math.ceil(total / limit),
            currentPage: Number(page),
            data: products
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};


exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};


exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!product) return res.status(404).json({ message: 'Not found' });
        res.status(200).json({ success: true, data: product });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};


exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Not found' });
        res.status(200).json({ success: true, message: 'Product deleted' });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
