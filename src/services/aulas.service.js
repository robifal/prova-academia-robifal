import { AppError } from '../utils/appError.js';

export class AulasService {
    constructor(repo, studiosRepo) {
        this.repo = repo;
        this.studiosRepo = studiosRepo;
    }

    listar() {
        return this.repo.listarTodos();
    }

    //novas especificações do aluno Robert Alan, implementadas por IA (Claude)
    // usado pela tela: calcula quantas vagas ainda sobram em cada aula
    async listarComVagas() {
        const aulas = await this.repo.listarComOcupacao();
        return aulas.map(({ _count, ...aula }) => ({
            ...aula,
            vagasRestantes: aula.vagas - _count.matriculas,
        }));
    }

    async buscarPorId(id) {
        const aula = await this.repo.buscarPorId(id);
        if (!aula) throw new AppError('aula inexistente', 404);
        return aula;
    }

    async criar({ titulo, data, vagas, studioId }) {
        const studio = await this.studiosRepo.buscarPorId(studioId);
        if (!studio) throw new AppError('studio inexistente', 404);
        return this.repo.criar({ titulo, data, vagas, studioId });
    }
}
