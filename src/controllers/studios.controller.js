export class StudiosController {
    constructor(service) {
        this.service = service;
        this.listar = this.listar.bind(this);
        this.criar = this.criar.bind(this);
    }

    async listar(req, res, next) {
        try {
            const studios = await this.service.listar();
            res.json(studios);
        } catch (e) { next(e); }
    }

    async criar(req, res, next) {
        try {
            const studio = await this.service.criar(req.body);
            res.status(201).json(studio);
        } catch (e) { next(e); }
    }
}
