import { prisma } from '../config/database.js';

export class AulasRepositoryPrisma {
    // include traz o studio junto (join)
    listarTodos() {
        return prisma.aula.findMany({ include: { studio: true } });
    }

    //novas especificações do aluno Robert Alan, implementadas por IA (Claude)
    // _count conta as matriculas no proprio banco, sem uma consulta por aula
    listarComOcupacao() {
        return prisma.aula.findMany({
            include: { studio: true, _count: { select: { matriculas: true } } },
        });
    }

    buscarPorId(id) {
        return prisma.aula.findUnique({ where: { id }, include: { studio: true } });
    }

    criar({ titulo, data, vagas, studioId }) {
        return prisma.aula.create({ data: { titulo, data, vagas, studioId } });
    }
}
