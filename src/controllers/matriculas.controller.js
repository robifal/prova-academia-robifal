export class MatriculasController {
    constructor(service) {
        this.service = service;
        this.criar = this.criar.bind(this);
        this.listarPorAula = this.listarPorAula.bind(this);
    }

    async criar(req, res, next) {
        try {
            const matricula = await this.service.matricular(req.body);
            res.status(201).json(matricula);
        } catch (e) { next(e); }
    }

    async listarPorAula(req, res, next) {
        try {
            const aulaId = Number(req.params.id);
            const alunos = await this.service.listarPorAula(aulaId);
            res.json(alunos);
        } catch (e) { next(e); }
    }
}
