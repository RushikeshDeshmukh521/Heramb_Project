const sequelize = require('./config/db');
const Service = require('./models/service');
const Product = require('./models/product');

const servicesSeed = [
  {
    name: 'Precision Haircut',
    category: 'Haircut',
    gender: 'Male',
    price: 399,
    duration: 45,
    description: 'Precision cut with consultation, wash, and finish for a clean professional look.',
  },
  {
    name: 'Luxury Layer Cut',
    category: 'Haircut',
    gender: 'Female',
    price: 899,
    duration: 70,
    description: 'Layered shaping with styling finish to add flow, movement, and modern structure.',
  },
  {
    name: 'Beard Sculpt + Detox',
    category: 'Grooming',
    gender: 'Male',
    price: 499,
    duration: 40,
    description: 'Detailed beard sculpting with hot towel prep and soothing post-shave detox.',
  },
  {
    name: 'Radiance Facial Therapy',
    category: 'Facial',
    gender: 'Unisex',
    price: 1199,
    duration: 60,
    description: 'Deep cleansing and hydration ritual designed to refresh, calm, and brighten skin.',
  },
  {
    name: 'Bridal Signature Makeup',
    category: 'Bridal',
    gender: 'Female',
    price: 8999,
    duration: 180,
    description: 'Full bridal makeup with skin prep, premium products, and ceremony-focused finishing.',
  },
  {
    name: 'Keratin Smooth Treatment',
    category: 'Treatment',
    gender: 'Unisex',
    price: 3499,
    duration: 120,
    description: 'Frizz-control and smoothening treatment for long-lasting shine and manageability.',
  },
];

const productsSeed = [
  {
    name: 'Argan Repair Shampoo',
    category: 'Hair Care',
    price: 699,
    stock: 40,
    description: 'Sulfate-light formula that cleanses gently while improving softness and shine.',
  },
  {
    name: 'Protein Restore Conditioner',
    category: 'Hair Care',
    price: 749,
    stock: 35,
    description: 'Daily conditioner designed to strengthen damaged strands and reduce breakage.',
  },
  {
    name: 'Matte Styling Clay',
    category: 'Styling',
    price: 499,
    stock: 60,
    description: 'Strong hold matte clay for structured hairstyles without greasy residue.',
  },
  {
    name: 'Hydra Glow Face Serum',
    category: 'Skin Care',
    price: 899,
    stock: 30,
    description: 'Lightweight hydrating serum for smoother texture and healthy radiant skin.',
  },
  {
    name: 'Heat Defense Spray',
    category: 'Protection',
    price: 549,
    stock: 45,
    description: 'Protective mist that helps shield hair from blow-dry and straightener damage.',
  },
  {
    name: 'Nourish Beard Oil',
    category: 'Grooming',
    price: 399,
    stock: 50,
    description: 'Non-sticky beard oil that softens texture and supports healthier beard growth.',
  },
];

async function seedCatalog() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    for (const item of servicesSeed) {
      await Service.findOrCreate({
        where: { name: item.name },
        defaults: item,
      });
    }

    for (const item of productsSeed) {
      await Product.findOrCreate({
        where: { name: item.name },
        defaults: item,
      });
    }

    const servicesCount = await Service.count();
    const productsCount = await Product.count();

    console.log('Catalog seed completed.');
    console.log(`Services: ${servicesCount}`);
    console.log(`Products: ${productsCount}`);
  } catch (error) {
    console.error('Failed to seed catalog:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

seedCatalog();
