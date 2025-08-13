const mongoose = require('mongoose');
require('dotenv').config();

// Models
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(
            process.env.MONGODB_URI ||
                'mongodb+srv://hrmshohag002:FfWWYEoFSFSKOSdO@cluster0.1d1b7.mongodb.net/simple-store?retryWrites=true&w=majority',
            {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            },
        );
        console.log('MongoDB connected for seeding...');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

// Real Product Data
const realProducts = [
    {
        name: 'Apple iPhone 15 Pro Max',
        description:
            'The most advanced iPhone with A17 Pro chip, titanium design, and Action Button. Features 6.7-inch Super Retina XDR display with ProMotion technology.',
        price: 1199.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80',
        stock: 25,
        brand: 'Apple',
        specifications: {
            storage: '256GB',
            color: 'Natural Titanium',
            display: '6.7-inch Super Retina XDR',
            camera: '48MP Main, 12MP Ultra Wide',
        },
    },
    {
        name: 'Samsung Galaxy S24 Ultra',
        description:
            'Premium Android flagship with S Pen, 200MP camera, and AI-powered features. Built with titanium for durability.',
        price: 1299.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80',
        stock: 18,
        brand: 'Samsung',
        specifications: {
            storage: '512GB',
            color: 'Titanium Black',
            display: '6.8-inch Dynamic AMOLED 2X',
            camera: '200MP Main, 50MP Periscope Telephoto',
        },
    },
    {
        name: 'Sony WH-1000XM5 Wireless Headphones',
        description:
            'Industry-leading noise canceling with crystal clear hands-free calling and Alexa voice control. Up to 30 hours battery life.',
        price: 399.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80',
        stock: 45,
        brand: 'Sony',
        specifications: {
            connectivity: 'Bluetooth 5.2, NFC',
            batteryLife: '30 hours',
            features: 'Active Noise Cancellation, Touch Controls',
        },
    },
    {
        name: 'MacBook Pro 16-inch M3 Max',
        description:
            'The most powerful MacBook Pro ever with M3 Max chip. Perfect for professional workflows with 18-hour battery life.',
        price: 3499.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&q=80',
        stock: 12,
        brand: 'Apple',
        specifications: {
            processor: 'Apple M3 Max chip',
            memory: '36GB unified memory',
            storage: '1TB SSD',
            display: '16.2-inch Liquid Retina XDR',
        },
    },
    {
        name: 'Nike Air Jordan 1 Retro High OG',
        description:
            'Classic basketball shoe reimagined. Premium leather construction with Nike Air cushioning for all-day comfort.',
        price: 170.0,
        category: 'Footwear',
        image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&q=80',
        stock: 35,
        brand: 'Nike',
        specifications: {
            material: 'Premium Leather',
            sole: 'Rubber with Nike Air',
            sizes: 'US 7-13 available',
        },
    },
    {
        name: 'Adidas Ultraboost 23',
        description:
            'Revolutionary running shoe with BOOST midsole technology. Primeknit upper for adaptive fit and maximum energy return.',
        price: 190.0,
        category: 'Footwear',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
        stock: 42,
        brand: 'Adidas',
        specifications: {
            technology: 'BOOST midsole, Primeknit upper',
            weight: '10.9 oz',
            drop: '10mm',
        },
    },
    {
        name: "Levi's 501 Original Jeans",
        description:
            'The original blue jean since 1873. Straight fit with button fly. Made with cotton and built to last generations.',
        price: 69.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80',
        stock: 78,
        brand: "Levi's",
        specifications: {
            fit: 'Straight',
            material: '100% Cotton Denim',
            wash: 'Medium Stonewash',
        },
    },
    {
        name: 'Patagonia Better Sweater Fleece Jacket',
        description:
            'Classic fleece jacket made from recycled polyester. Warm, comfortable, and environmentally conscious choice.',
        price: 149.0,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
        stock: 31,
        brand: 'Patagonia',
        specifications: {
            material: '100% Recycled Polyester Fleece',
            features: 'Full-zip, Stand-up collar',
            sustainability: 'Fair Trade Certified',
        },
    },
    {
        name: 'Herman Miller Aeron Chair',
        description:
            'Iconic ergonomic office chair designed for all-day comfort. Advanced PostureFit SL technology and breathable mesh.',
        price: 1395.0,
        category: 'Furniture',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80',
        stock: 8,
        brand: 'Herman Miller',
        specifications: {
            material: '8Z Pellicle mesh, Aluminum frame',
            features: 'PostureFit SL, Adjustable arms',
            warranty: '12 years',
        },
    },
    {
        name: 'IKEA BEKANT Desk',
        description:
            'Modern office desk with clean lines. Spacious surface for work and study. Easy to assemble and customize.',
        price: 129.99,
        category: 'Furniture',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80',
        stock: 22,
        brand: 'IKEA',
        specifications: {
            dimensions: '160x80 cm',
            material: 'Particleboard, Acrylic paint',
            adjustableHeight: '65-85 cm',
        },
    },
    {
        name: 'Dyson V15 Detect Cordless Vacuum',
        description:
            'Most powerful suction of any cordless vacuum. Laser reveals microscopic dust. Advanced filtration captures 99.99% of particles.',
        price: 749.99,
        category: 'Home Appliances',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
        stock: 15,
        brand: 'Dyson',
        specifications: {
            suction: '230 AW',
            runTime: 'Up to 60 minutes',
            features: 'Laser dust detection, LCD screen',
        },
    },
    {
        name: 'KitchenAid Artisan Stand Mixer',
        description:
            'Professional-grade stand mixer perfect for baking enthusiasts. 5-quart stainless steel bowl and 10 speeds.',
        price: 379.99,
        category: 'Home Appliances',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80',
        stock: 28,
        brand: 'KitchenAid',
        specifications: {
            capacity: '5 quart',
            speeds: '10 speeds',
            power: '325 watts',
        },
    },
    {
        name: 'Ray-Ban Aviator Classic Sunglasses',
        description:
            'Timeless aviator design with crystal lenses. Originally designed for U.S. aviators, now a global fashion icon.',
        price: 154.0,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80',
        stock: 67,
        brand: 'Ray-Ban',
        specifications: {
            lensType: 'Crystal',
            frameType: 'Metal',
            UV: '100% UV protection',
        },
    },
    {
        name: 'Apple Watch Series 9',
        description:
            'Most advanced Apple Watch with faster chip and brighter display. Health monitoring and fitness tracking capabilities.',
        price: 429.0,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&q=80',
        stock: 33,
        brand: 'Apple',
        specifications: {
            display: '45mm Retina LTPO OLED',
            chip: 'S9 SiP',
            battery: 'Up to 18 hours',
        },
    },
    {
        name: 'The North Face Venture 2 Jacket',
        description:
            'Waterproof, breathable rain jacket perfect for outdoor adventures. DryVent technology keeps you dry and comfortable.',
        price: 99.0,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
        stock: 41,
        brand: 'The North Face',
        specifications: {
            material: 'DryVent 2.5L',
            features: 'Waterproof, Breathable, Packable',
            weight: '12.7 oz',
        },
    },
];

// Real User Data
const realUsers = [
    {
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        address: {
            street: '123 Main Street',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'United States',
        },
        phone: '+1-555-0123',
    },
    {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        address: {
            street: '456 Oak Avenue',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90210',
            country: 'United States',
        },
        phone: '+1-555-0456',
    },
    {
        name: 'Mike Johnson',
        email: 'mike.johnson@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        address: {
            street: '789 Pine Road',
            city: 'Chicago',
            state: 'IL',
            zipCode: '60601',
            country: 'United States',
        },
        phone: '+1-555-0789',
    },
    {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        address: {
            street: '321 Elm Street',
            city: 'Miami',
            state: 'FL',
            zipCode: '33101',
            country: 'United States',
        },
        phone: '+1-555-0321',
    },
    {
        name: 'David Brown',
        email: 'david.brown@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        address: {
            street: '654 Cedar Lane',
            city: 'Seattle',
            state: 'WA',
            zipCode: '98101',
            country: 'United States',
        },
        phone: '+1-555-0654',
    },
];

// Seed Database Function
const seedDatabase = async () => {
    try {
        console.log('Starting database seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Product.deleteMany({});
        await Order.deleteMany({});
        console.log('Cleared existing data');

        // Insert Users
        const insertedUsers = await User.insertMany(realUsers);
        console.log(`Inserted ${insertedUsers.length} users`);

        // Insert Products
        const insertedProducts = await Product.insertMany(realProducts);
        console.log(`Inserted ${insertedProducts.length} products`);

        // Create Sample Orders
        const sampleOrders = [
            {
                user: insertedUsers[0]._id,
                items: [
                    {
                        product: insertedProducts[0]._id,
                        quantity: 1,
                        price: insertedProducts[0].price,
                    },
                    {
                        product: insertedProducts[2]._id,
                        quantity: 1,
                        price: insertedProducts[2].price,
                    },
                ],
                totalAmount: insertedProducts[0].price + insertedProducts[2].price,
                status: 'delivered',
                shippingAddress: insertedUsers[0].address,
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
            },
            {
                user: insertedUsers[1]._id,
                items: [
                    {
                        product: insertedProducts[1]._id,
                        quantity: 1,
                        price: insertedProducts[1].price,
                    },
                ],
                totalAmount: insertedProducts[1].price,
                status: 'shipped',
                shippingAddress: insertedUsers[1].address,
                createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
            },
            {
                user: insertedUsers[2]._id,
                items: [
                    {
                        product: insertedProducts[4]._id,
                        quantity: 2,
                        price: insertedProducts[4].price,
                    },
                    {
                        product: insertedProducts[6]._id,
                        quantity: 1,
                        price: insertedProducts[6].price,
                    },
                ],
                totalAmount: insertedProducts[4].price * 2 + insertedProducts[6].price,
                status: 'processing',
                shippingAddress: insertedUsers[2].address,
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            },
            {
                user: insertedUsers[3]._id,
                items: [
                    {
                        product: insertedProducts[8]._id,
                        quantity: 1,
                        price: insertedProducts[8].price,
                    },
                ],
                totalAmount: insertedProducts[8].price,
                status: 'pending',
                shippingAddress: insertedUsers[3].address,
                createdAt: new Date(), // Today
            },
        ];

        const insertedOrders = await Order.insertMany(sampleOrders);
        console.log(`Inserted ${insertedOrders.length} sample orders`);

        console.log('✅ Database seeding completed successfully!');
        console.log('\n📊 Seeded Data Summary:');
        console.log(`👥 Users: ${insertedUsers.length}`);
        console.log(`📦 Products: ${insertedProducts.length}`);
        console.log(`🛒 Orders: ${insertedOrders.length}`);
        console.log('\n🚀 Your ecommerce store is now ready with real data!');
    } catch (error) {
        console.error('❌ Error seeding database:', error);
    } finally {
        mongoose.connection.close();
        console.log('Database connection closed');
    }
};

// Run the seeder
const runSeeder = async () => {
    await connectDB();
    await seedDatabase();
};

runSeeder();
