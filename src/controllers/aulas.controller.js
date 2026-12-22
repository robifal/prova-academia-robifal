export class AulasController {
    constructor(service) {
        this.service = service;
        this.listarApi = this.listarApi.bind(this);
        this.criar = this.criar.bind(this);
        this.pagina = this.pagina.bind(this);
    }

    async listarApi(req, res, next) {
        try {
            const aulas = await this.service.listar();
            res.json(aulas);
        } catch (e) { next(e); }
    }

    async criar(req, res, next) {
        try {
            const aula = await this.service.criar(req.body);
            res.status(201).json(aula);
        } catch (e) { next(e); }
    }

    async pagina(req, res, next) {
        try {
            //novas especificações do aluno Robert Alan, implementadas por IA (Claude)
            const aulas = await this.service.listarComVagas();
            res.render('aulas/index', { titulo: 'Aulas', aulas });
        } catch (e) { next(e); }
    }
}
