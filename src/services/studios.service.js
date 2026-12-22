export class StudiosService {
    constructor(repo) {
        this.repo = repo;
    }

    listar() {
        return this.repo.listarTodos();
    }

    criar({ nome, bairro }) {
        return this.repo.criar({ nome, bairro });
    }
}
