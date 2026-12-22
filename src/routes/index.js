import { Router } from 'express';

import { StudiosRepositoryPrisma } from '../repositories/studios.repository.prisma.js';
import { AulasRepositoryPrisma } from '../repositories/aulas.repository.prisma.js';
import { AlunosRepositoryPrisma } from '../repositories/alunos.repository.prisma.js';
import { MatriculasRepositoryPrisma } from '../repositories/matriculas.repository.prisma.js';

import { StudiosService } from '../services/studios.service.js';
import { AulasService } from '../services/aulas.service.js';
import { AlunosService } from '../services/alunos.service.js';
import { MatriculasService } from '../services/matriculas.service.js';

import { StudiosController } from '../controllers/studios.controller.js';
import { AulasController } from '../controllers/aulas.controller.js';
import { AlunosController } from '../controllers/alunos.controller.js';
import { MatriculasController } from '../controllers/matriculas.controller.js';

import { validarStudio, validarAula, validarAluno, validarMatricula } from '../middlewares/validacao.middleware.js';

export function criarRotas() {
    const router = Router();

    // repositories
    const studiosRepo = new StudiosRepositoryPrisma();
    const aulasRepo = new AulasRepositoryPrisma();
    const alunosRepo = new AlunosRepositoryPrisma();
    const matriculasRepo = new MatriculasRepositoryPrisma();

    // services e controllers
    const studios = new StudiosController(new StudiosService(studiosRepo));
    const aulas = new AulasController(new AulasService(aulasRepo, studiosRepo));
    const alunos = new AlunosController(new AlunosService(alunosRepo));
    const matriculas = new MatriculasController(new MatriculasService(matriculasRepo, alunosRepo, aulasRepo));

    // tela
    router.get('/', (req, res) => res.redirect('/aulas'));
    router.get('/aulas', aulas.pagina);

    // api
    router.get('/api/studios', studios.listar);
    router.post('/api/studios', validarStudio, studios.criar);
    router.get('/api/aulas', aulas.listarApi);
    router.post('/api/aulas', validarAula, aulas.criar);

    // bonus
    router.post('/api/alunos', validarAluno, alunos.criar);
    router.post('/api/matriculas', validarMatricula, matriculas.criar);
    router.get('/api/aulas/:id/alunos', matriculas.listarPorAula);

    return router;
}
