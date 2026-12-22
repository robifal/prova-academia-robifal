import { prisma } from '../config/database.js';

export class StudiosRepositoryPrisma {
    listarTodos() {
        return prisma.studio.findMany();
    }

    buscarPorId(id) {
        return prisma.studio.findUnique({ where: { id } });
    }

    criar({ nome, bairro }) {
        return prisma.studio.create({ data: { nome, bairro } });
    }
}
