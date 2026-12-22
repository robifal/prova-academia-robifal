import { AppError } from '../utils/appError.js';

export class MatriculasService {
    constructor(repo, alunosRepo, aulasRepo) {
        this.repo = repo;
        this.alunosRepo = alunosRepo;
        this.aulasRepo = aulasRepo;
    }

    async matricular({ alunoId, aulaId }) {
        // 1. os dois existem?
        const aluno = await this.alunosRepo.buscarPorId(alunoId);
        if (!aluno) throw new AppError('aluno inexistente', 404);

        const aula = await this.aulasRepo.buscarPorId(aulaId);
        if (!aula) throw new AppError('aula inexistente', 404);

        // 2. ja esta matriculado?
        const repetida = await this.repo.buscarPorAlunoAula(alunoId, aulaId);
        if (repetida) throw new AppError('aluno já matriculado nesta aula', 409);

        // 3. tem vaga?
        const matriculados = await this.repo.contarPorAula(aulaId);
        if (matriculados >= aula.vagas) throw new AppError('aula sem vagas', 422);

        return this.repo.criar({ alunoId, aulaId });
    }

    async listarPorAula(aulaId) {
        if (!Number.isInteger(aulaId)) throw new AppError('id da aula inválido', 400);

        const aula = await this.aulasRepo.buscarPorId(aulaId);
        if (!aula) throw new AppError('aula inexistente', 404);

        const matriculas = await this.repo.listarPorAula(aulaId);
        return matriculas.map((item) => item.aluno);
    }
}
