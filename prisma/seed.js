import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

   await prisma.food.createMany({
        data: [
            {
        name: 'Dadinhos de Tapioca',
        description: 'Cubos de tapioca com queijo coalho servidos com geleia de pimenta',
        price: 24.90,
        category: 'Entrada',
        available: true
    },
    {
        name: 'Hambúrguer Clássico',
        description: 'Pão brioche, carne de 180g, queijo cheddar, alface e tomate',
        price: 32.50,
        category: 'Prato Principal',
        available: true
    },
    {
        name: 'Salmão Grelhado',
        description: 'Filé de salmão com molho de maracujá e risoto de limão siciliano',
        price: 58.00,
        category: 'Prato Principal',
        available: true
    },
    {
        name: 'Petit Gâteau',
        description: 'Pequeno bolo de chocolate com recheio cremoso e sorvete de baunilha',
        price: 18.90,
        category: 'Sobremesa',
        available: true
    },
    {
        name: 'Spaghetti à Carbonara',
        description: 'Massa tradicional italiana com molho de ovos, queijo pecorino e pancetta crocante',
        price: 42.00,
        category: 'Prato Principal',
        available: true
    }
 ]
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
