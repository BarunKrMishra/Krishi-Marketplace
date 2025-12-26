const request = require('supertest');
const app = require('../src/server');
const { sequelize } = require('../src/config/database');
const { User } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Listings API', () => {
  let farmerToken;
  let farmerId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    
    // Create test farmer
    const farmer = await User.create({
      name: 'Test Farmer',
      phone_number: '9876543210',
      role: 'farmer',
      is_verified: true
    });
    farmerId = farmer.user_id;
    
    farmerToken = jwt.sign(
      { userId: farmer.user_id, role: 'farmer' },
      process.env.JWT_SECRET || 'test_secret'
    );
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST /api/listings', () => {
    it('should create listing for authenticated farmer', async () => {
      const response = await request(app)
        .post('/api/listings')
        .set('Authorization', `Bearer ${farmerToken}`)
        .send({
          crop_name: 'Wheat',
          quantity: 100,
          price_per_unit: 25,
          quantity_unit: 'kg'
        })
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.listing.crop_name).toBe('Wheat');
    });

    it('should reject unauthenticated requests', async () => {
      const response = await request(app)
        .post('/api/listings')
        .send({
          crop_name: 'Wheat',
          quantity: 100,
          price_per_unit: 25
        })
        .expect(401);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/listings', () => {
    it('should get all active listings', async () => {
      const response = await request(app)
        .get('/api/listings')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data.listings)).toBe(true);
    });
  });
});

