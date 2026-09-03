import { AppDataSource } from '../config/database';
import { Forwarder } from '../models/Forwarder';

/**
 * Seed demo forwarder data
 */
export async function seedForwarders() {
  const forwarderRepository = AppDataSource.getRepository(Forwarder);

  const demoForwarders = [
    {
      userId: '00000000-0000-0000-0000-000000000001',
      companyName: 'BARAN GLOBAL LOJİSTİK A.Ş',
      lat: 41.0082,
      lng: 28.9784,
      services: ['FCL', 'LCL', 'Trucking', 'Customs'],
      capacityTon: 5000,
      capacityFeu: 200,
      rating: 4.8,
      certificates: ['ISO 9001', 'AEO'],
      contact: {
        phone: '+90 212 555 0101',
        email: 'info@baranglobal.com',
        website: 'www.baranglobal.com',
      },
      completedShipments: 1250,
    },
    {
      userId: '00000000-0000-0000-0000-000000000002',
      companyName: 'LOGIWORKS LOJİSTİK ANONİM',
      lat: 38.4192,
      lng: 27.1287,
      services: ['FCL', 'Air Cargo', 'Trucking'],
      capacityTon: 3000,
      capacityFeu: 150,
      rating: 4.6,
      certificates: ['ISO 9001'],
      contact: {
        phone: '+90 232 555 0202',
        email: 'info@logiworks.com',
      },
      completedShipments: 890,
    },
    {
      userId: '00000000-0000-0000-0000-000000000003',
      companyName: 'MARK GLOBAL LOJİSTİK A.Ş',
      lat: 41.0082,
      lng: 28.9784,
      services: ['FCL', 'LCL', 'Reefer', 'Trucking'],
      capacityTon: 8000,
      capacityFeu: 350,
      rating: 4.7,
      certificates: ['ISO 9001', 'AEO', 'HACCP'],
      contact: {
        phone: '+90 212 555 0303',
        email: 'info@markglobal.com',
      },
      completedShipments: 2100,
    },
    {
      userId: '00000000-0000-0000-0000-000000000004',
      companyName: 'CARGO MED DENİZCİLİK VE LO',
      lat: 36.8969,
      lng: 30.7133,
      services: ['FCL', 'LCL', 'Reefer', 'Customs'],
      capacityTon: 6000,
      capacityFeu: 280,
      rating: 4.9,
      certificates: ['ISO 9001', 'AEO', 'GMP'],
      contact: {
        phone: '+90 242 555 0404',
        email: 'info@cargomed.com',
      },
      completedShipments: 1800,
    },
    {
      userId: '00000000-0000-0000-0000-000000000005',
      companyName: 'TRANS LOGISTICS TURKEY',
      lat: 40.7769,
      lng: 29.9334,
      services: ['FCL', 'Air Cargo', 'Trucking', 'Customs'],
      capacityTon: 4000,
      capacityFeu: 180,
      rating: 4.5,
      certificates: ['ISO 9001'],
      contact: {
        phone: '+90 216 555 0505',
        email: 'info@translogistics.com',
      },
      completedShipments: 650,
    },
  ];

  // Clear existing data (optional)
  // await forwarderRepository.clear();

  // Insert demo data
  for (const forwarderData of demoForwarders) {
    const existing = await forwarderRepository.findOne({
      where: { companyName: forwarderData.companyName },
    });

    if (!existing) {
      const forwarder = forwarderRepository.create(forwarderData);
      await forwarderRepository.save(forwarder);
      console.log(`✅ Seeded forwarder: ${forwarderData.companyName}`);
    }
  }

  console.log('✅ Forwarder seed completed');
}

// Run seed if called directly
if (require.main === module) {
  AppDataSource.initialize()
    .then(async () => {
      await seedForwarders();
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seed error:', error);
      process.exit(1);
    });
}
