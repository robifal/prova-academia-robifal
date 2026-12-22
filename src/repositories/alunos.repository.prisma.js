import { prisma } from '../config/database.js';

export class AlunosRepositoryPrisma {
    buscarPorId(id) {
        return prisma.aluno.findUnique({ where: { id } });
    }

    buscarPorEmail(email) {
        return prisma.aluno.findUnique({ where: { email } });
    }

    criar({ nome, email }) {
        return prisma.aluno.create({ data: { nome, email } });
    }
}
