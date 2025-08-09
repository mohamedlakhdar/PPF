import { prisma } from './database';
import bcrypt from 'bcryptjs';

async function createAdminUser() {
  const adminEmail = 'admin@ppf.tn';
  
  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail }
  });

  if (existingAdmin) {
    console.log('Admin user already exists');
    return existingAdmin;
  }

  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'PPF',
      role: 'SUPER_ADMIN'
    }
  });

  console.log('Admin user created:', adminEmail);
  return admin;
}

async function createCategories() {
  const categories = [
    // Main Categories
    { name: 'PPR (Polypropylene Random Copolymer)', slug: 'ppr', description: 'Tubes et raccords PPR pour installations sanitaires et chauffage' },
    { name: 'PVC (Polyvinyl Chloride)', slug: 'pvc', description: 'Tubes et raccords PVC pour canalisations sous pression' },
    { name: 'PVC-C (Chlorinated PVC)', slug: 'pvc-c', description: 'Tubes et raccords PVC-C pour applications industrielles' },
    { name: 'UH-PVC (Ultra High PVC)', slug: 'uh-pvc', description: 'Tubes et raccords UH-PVC pour applications industrielles haute performance' },
    { name: 'PEHD (Polyéthylène Haute Densité)', slug: 'pehd', description: 'Tubes et raccords PEHD pour adduction d\'eau et gaz' },
    { name: 'Laiton (Brass)', slug: 'laiton', description: 'Raccords et vannes en laiton pour plomberie' },
    { name: 'Inox (Acier Inoxydable)', slug: 'inox', description: 'Tubes, raccords et vannes en acier inoxydable' },
    { name: 'Cuivre', slug: 'cuivre', description: 'Tubes et raccords en cuivre pour installations sanitaires' },
    { name: 'Accessoires & Outillage', slug: 'accessoires-outillage', description: 'Accessoires et outils pour l\'installation' },
    { name: 'Pompes & Surpresseurs', slug: 'pompes-surpresseurs', description: 'Pompes et systèmes de surpression' },
    { name: 'Chauffe-eau & Ballons', slug: 'chauffe-eau-ballons', description: 'Chauffe-eau électriques et ballons d\'eau chaude' },
    { name: 'Traitement d\'Eau', slug: 'traitement-eau', description: 'Systèmes de filtration et traitement d\'eau' },
    { name: 'Sanitaire', slug: 'sanitaire', description: 'Équipements sanitaires et robinetterie' },
    { name: 'Ventilation & Climatisation', slug: 'ventilation-climatisation', description: 'Systèmes de ventilation et climatisation' }
  ];

  const createdCategories: any = {};

  for (const category of categories) {
    const existing = await prisma.category.findUnique({
      where: { slug: category.slug }
    });

    if (!existing) {
      const created = await prisma.category.create({
        data: category
      });
      createdCategories[category.slug] = created;
      console.log(`Created category: ${category.name}`);
    } else {
      createdCategories[category.slug] = existing;
    }
  }

  // Create subcategories
  const subcategories = [
    // PPR Subcategories
    { name: 'Tubes PPR', slug: 'tubes-ppr', parentSlug: 'ppr', description: 'Tubes PPR PN10, PN16, PN20' },
    { name: 'Raccords PPR', slug: 'raccords-ppr', parentSlug: 'ppr', description: 'Coudes, tés, manchons PPR' },
    { name: 'Vannes & Robinetterie PPR', slug: 'vannes-ppr', parentSlug: 'ppr', description: 'Vannes et robinets PPR' },
    { name: 'Accessoires PPR', slug: 'accessoires-ppr', parentSlug: 'ppr', description: 'Colliers, supports, kits soudure' },
    
    // PVC Subcategories
    { name: 'Tubes PVC Pression', slug: 'tubes-pvc', parentSlug: 'pvc', description: 'Tubes PVC PN10, PN16' },
    { name: 'Raccords PVC', slug: 'raccords-pvc', parentSlug: 'pvc', description: 'Coudes, tés, manchons PVC' },
    { name: 'Vannes & Clapets PVC', slug: 'vannes-pvc', parentSlug: 'pvc', description: 'Vannes et clapets PVC' },
    
    // Laiton Subcategories
    { name: 'Raccords Laiton', slug: 'raccords-laiton', parentSlug: 'laiton', description: 'Raccords compression et filetés' },
    { name: 'Vannes Laiton', slug: 'vannes-laiton', parentSlug: 'laiton', description: 'Vannes à boisseau sphérique laiton' },
    
    // Inox Subcategories
    { name: 'Tubes Inox', slug: 'tubes-inox', parentSlug: 'inox', description: 'Tubes inox soudés et sans soudure' },
    { name: 'Raccords Inox', slug: 'raccords-inox', parentSlug: 'inox', description: 'Raccords inox ANSI B16.9' },
    { name: 'Vannes Inox', slug: 'vannes-inox', parentSlug: 'inox', description: 'Vannes inox haute qualité' },
    
    // Sanitaire Subcategories
    { name: 'Robinetterie', slug: 'robinetterie', parentSlug: 'sanitaire', description: 'Mitigeurs et robinets' },
    { name: 'Évacuation', slug: 'evacuation', parentSlug: 'sanitaire', description: 'Siphons et évacuations' }
  ];

  for (const subcat of subcategories) {
    const existing = await prisma.category.findUnique({
      where: { slug: subcat.slug }
    });

    if (!existing && createdCategories[subcat.parentSlug]) {
      await prisma.category.create({
        data: {
          name: subcat.name,
          slug: subcat.slug,
          description: subcat.description,
          parentId: createdCategories[subcat.parentSlug].id
        }
      });
      console.log(`Created subcategory: ${subcat.name}`);
    }
  }

  return createdCategories;
}

async function createSampleProducts() {
  // Get categories
  const pprTubes = await prisma.category.findUnique({ where: { slug: 'tubes-ppr' } });
  const pprRaccords = await prisma.category.findUnique({ where: { slug: 'raccords-ppr' } });
  const laitonRaccords = await prisma.category.findUnique({ where: { slug: 'raccords-laiton' } });
  
  if (!pprTubes || !pprRaccords || !laitonRaccords) {
    console.log('Categories not found for sample products');
    return;
  }

  const sampleProducts = [
    // PPR Tubes
    {
      name: 'Tube PPR PN16 Ø20mm',
      slug: 'tube-ppr-pn16-20mm',
      description: 'Tube PPR PN16 diamètre 20mm pour installations sanitaires et chauffage. Certifié selon normes européennes.',
      shortDescription: 'Tube PPR PN16 Ø20mm',
      sku: 'PPR-T-PN16-020',
      price: 8.50,
      comparePrice: 10.00,
      categoryId: pprTubes.id,
      diameter: '20mm',
      pressure: 'PN16 (16 bars)',
      material: 'Polypropylène Random Copolymer',
      standard: 'EN 15874',
      quantity: 100,
      isFeatured: true
    },
    {
      name: 'Tube PPR PN20 Ø25mm',
      slug: 'tube-ppr-pn20-25mm',
      description: 'Tube PPR PN20 diamètre 25mm haute pression pour installations chauffage.',
      shortDescription: 'Tube PPR PN20 Ø25mm',
      sku: 'PPR-T-PN20-025',
      price: 12.75,
      comparePrice: 15.00,
      categoryId: pprTubes.id,
      diameter: '25mm',
      pressure: 'PN20 (20 bars)',
      material: 'Polypropylène Random Copolymer',
      standard: 'EN 15874',
      quantity: 80
    },
    
    // PPR Raccords
    {
      name: 'Coude PPR 90° Ø20mm',
      slug: 'coude-ppr-90-20mm',
      description: 'Coude PPR 90° diamètre 20mm pour changement de direction des canalisations.',
      shortDescription: 'Coude PPR 90° Ø20mm',
      sku: 'PPR-C90-020',
      price: 2.80,
      categoryId: pprRaccords.id,
      diameter: '20mm',
      material: 'Polypropylène Random Copolymer',
      quantity: 200,
      isFeatured: true
    },
    {
      name: 'Té PPR égal Ø25mm',
      slug: 'te-ppr-egal-25mm',
      description: 'Té PPR égal diamètre 25mm pour raccordement en dérivation.',
      shortDescription: 'Té PPR égal Ø25mm',
      sku: 'PPR-TE-025',
      price: 4.20,
      categoryId: pprRaccords.id,
      diameter: '25mm',
      material: 'Polypropylène Random Copolymer',
      quantity: 150
    },
    
    // Laiton Raccords
    {
      name: 'Raccord Union Laiton 1/2"',
      slug: 'raccord-union-laiton-12',
      description: 'Raccord union en laiton fileté 1/2" pour assemblage démontable.',
      shortDescription: 'Union Laiton 1/2"',
      sku: 'LAI-UN-012',
      price: 8.90,
      categoryId: laitonRaccords.id,
      connection: '1/2" BSP',
      material: 'Laiton CW617N',
      quantity: 75
    },
    {
      name: 'Coude Laiton 90° 3/4"',
      slug: 'coude-laiton-90-34',
      description: 'Coude laiton 90° fileté 3/4" mâle/femelle.',
      shortDescription: 'Coude Laiton 90° 3/4"',
      sku: 'LAI-C90-034',
      price: 6.50,
      categoryId: laitonRaccords.id,
      connection: '3/4" BSP',
      material: 'Laiton CW617N',
      quantity: 90
    }
  ];

  for (const product of sampleProducts) {
    const existing = await prisma.product.findUnique({
      where: { slug: product.slug }
    });

    if (!existing) {
      await prisma.product.create({
        data: product
      });
      console.log(`Created product: ${product.name}`);
    }
  }
}

async function main() {
  try {
    console.log('🌱 Starting database seeding...');
    
    await createAdminUser();
    await createCategories();
    await createSampleProducts();
    
    console.log('✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { main as seedDatabase };