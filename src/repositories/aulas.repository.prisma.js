import { prisma } from '../config/database.js';

export class AulasRepositoryPrisma {
    // include traz o studio junto (join)
    listarTodos() {
        return prisma.aula.findMany({ include: { studio: true } });
    }

    buscarPorId(id) {
        return prisma.aula.findUnique({ where: { id }, include: { studio: true } });
    }

    criar({ titulo, data, vagas, studioId }) {
        return prisma.aula.create({ data: { titulo, data, vagas, studioId } });
    }
}
