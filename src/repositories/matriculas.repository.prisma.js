import { prisma } from '../config/database.js';

export class MatriculasRepositoryPrisma {
    buscarPorAlunoAula(alunoId, aulaId) {
        return prisma.matricula.findFirst({ where: { alunoId, aulaId } });
    }

    contarPorAula(aulaId) {
        return prisma.matricula.count({ where: { aulaId } });
    }

    listarPorAula(aulaId) {
        return prisma.matricula.findMany({ where: { aulaId }, include: { aluno: true } });
    }

    criar({ alunoId, aulaId }) {
        return prisma.matricula.create({ data: { alunoId, aulaId } });
    }
}
