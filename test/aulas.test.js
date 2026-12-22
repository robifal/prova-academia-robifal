//novas especificações do aluno Robert Alan, implementadas por IA (Claude)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AulasService } from '../src/services/aulas.service.js';
import { validarAula } from '../src/middlewares/validacao.middleware.js';

// devolve 400 se o middleware barrou, ou 'passou' se chamou next()
function validar(data) {
    let resultado;
    const req = { body: { titulo: 'Yoga', data, vagas: 10, studioId: 1 } };
    const res = { status(codigo) { resultado = codigo; return this; }, json() {} };
    validarAula(req, res, () => { resultado = 'passou'; });
    return resultado;
}

test('aceita datas que existem', () => {
    assert.equal(validar('2026-12-22'), 'passou');
    assert.equal(validar('2028-02-29'), 'passou'); // ano bissexto
});

test('recusa datas que nao existem ou fora do formato', () => {
    for (const data of ['2026-02-31', '2026-02-29', '2026-99-99', '22/12/2026', '', undefined]) {
        assert.equal(validar(data), 400, `deveria recusar ${data}`);
    }
});

test('calcula as vagas restantes', async () => {
    const repo = { listarComOcupacao: async () => [{ id: 1, vagas: 10, _count: { matriculas: 3 } }] };
    const [aula] = await new AulasService(repo).listarComVagas();
    assert.deepEqual(aula, { id: 1, vagas: 10, vagasRestantes: 7 });
});
