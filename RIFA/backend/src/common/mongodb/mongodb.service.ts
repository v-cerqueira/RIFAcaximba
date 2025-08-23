import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongoClient, Db, Collection } from 'mongodb';

@Injectable()
export class MongoDBService implements OnModuleInit, OnModuleDestroy {
  private client: MongoClient;
  private db: Db;

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    const uri = this.configService.get<string>('MONGODB_URI');
    
    if (!uri) {
      console.error('❌ MONGODB_URI não encontrada nas variáveis de ambiente');
      console.error('📝 Verifique se o arquivo .env existe e contém MONGODB_URI');
      console.error('🔧 Exemplo: MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/rifa');
      throw new Error('MONGODB_URI environment variable is required. Check .env file.');
    }

    if (!uri.includes('mongodb')) {
      console.error('❌ MONGODB_URI inválida');
      console.error('📝 A URI deve começar com "mongodb://" ou "mongodb+srv://"');
      throw new Error('Invalid MONGODB_URI format. Must start with mongodb:// or mongodb+srv://');
    }

    console.log('🔗 Conectando ao MongoDB...');
    console.log('📊 URI:', uri.replace(/\/\/[^:]+:[^@]+@/, '//***:***@')); // Esconde credenciais no log

    this.client = new MongoClient(uri, {
      serverApi: {
        version: '1',
        strict: true,
        deprecationErrors: true,
      },
    });

    try {
      await this.client.connect();
      this.db = this.client.db('rifa');
      
      // Test connection
      await this.db.command({ ping: 1 });
      console.log('✅ Successfully connected to MongoDB!');
      
      // Create collections if they don't exist
      await this.createCollections();
    } catch (error) {
      console.error('❌ Failed to connect to MongoDB:', error);
      console.error('🔧 Verifique:');
      console.error('   - Se a senha está correta');
      console.error('   - Se o IP está liberado no MongoDB Atlas');
      console.error('   - Se o cluster está ativo');
      throw error;
    }
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.close();
    }
  }

  private async createCollections() {
    const collections = ['users', 'raffles', 'payments'];
    
    for (const collectionName of collections) {
      try {
        await this.db.createCollection(collectionName);
        console.log(`✅ Collection '${collectionName}' created or already exists`);
      } catch (error) {
        // Collection already exists
        console.log(`ℹ️ Collection '${collectionName}' already exists`);
      }
    }

    // Create indexes
    await this.createIndexes();
  }

  private async createIndexes() {
    // Users collection indexes
    const usersCollection = this.db.collection('users');
    await usersCollection.createIndex({ email: 1 }, { unique: true });
    
    // Raffles collection indexes
    const rafflesCollection = this.db.collection('raffles');
    await rafflesCollection.createIndex({ title: 1 });
    
    // Payments collection indexes
    const paymentsCollection = this.db.collection('payments');
    await paymentsCollection.createIndex({ order_nsu: 1 }, { unique: true });
    await paymentsCollection.createIndex({ slug: 1 });
    
    console.log('✅ Database indexes created');
  }

  getDb(): Db {
    return this.db;
  }

  getCollection(name: string): Collection {
    return this.db.collection(name);
  }

  // Helper methods for common operations
  async findOne(collectionName: string, filter: any) {
    return this.db.collection(collectionName).findOne(filter);
  }

  async find(collectionName: string, filter: any = {}, options: any = {}) {
    return this.db.collection(collectionName).find(filter, options).toArray();
  }

  async insertOne(collectionName: string, document: any) {
    return this.db.collection(collectionName).insertOne(document);
  }

  async updateOne(collectionName: string, filter: any, update: any) {
    return this.db.collection(collectionName).updateOne(filter, update);
  }

  async deleteOne(collectionName: string, filter: any) {
    return this.db.collection(collectionName).deleteOne(filter);
  }

  async countDocuments(collectionName: string, filter: any = {}) {
    return this.db.collection(collectionName).countDocuments(filter);
  }
}
