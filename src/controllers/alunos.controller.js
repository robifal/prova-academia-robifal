export class AlunosController {
    constructor(service) {
        this.service = service;
        this.criar = this.criar.bind(this);
    }

    async criar(req, res, next) {
        try {
            const aluno = await this.service.criar(req.body);
            res.status(201).json(aluno);
        } catch (e) { next(e); }
    }
}
