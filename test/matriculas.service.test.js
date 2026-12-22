//novas especificações do aluno Robert Alan, implementadas por IA (Claude)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MatriculasService } from '../src/services/matriculas.service.js';

// repositories falsos: o service recebe as dependencias prontas, entao nao precisa de banco
function criarService({ vagas = 2, matriculas = [] } = {}) {
    const matriculasRepo = {
        buscarPorAlunoAula: async (alunoId, aulaId) =>
            matriculas.find((m) => m.alunoId === alunoId && m.aulaId === aulaId) ?? null,
        contarPorAula: async (aulaId) => matriculas.filter((m) => m.aulaId === aulaId).length,
        criar: async (nova) => {
            matriculas.push(nova);
            return nova;
        },
    };
    const alunosRepo = { buscarPorId: async (id) => (id <= 3 ? { id } : null) };
    const aulasRepo = { buscarPorId: async (id) => (id === 1 ? { id, vagas } : null) };
    return new MatriculasService(matriculasRepo, alunosRepo, aulasRepo);
}

test('matricula quando ha vaga', async () => {
    const service = criarService();
    assert.deepEqual(await service.matricular({ alunoId: 1, aulaId: 1 }), { alunoId: 1, aulaId: 1 });
});

test('recusa aluno ou aula inexistente com 404', async () => {
    const service = criarService();
    await assert.rejects(service.matricular({ alunoId: 99, aulaId: 1 }), { status: 404 });
    await assert.rejects(service.matricular({ alunoId: 1, aulaId: 99 }), { status: 404 });
});

test('recusa matricula repetida com 409', async () => {
    const service = criarService({ matriculas: [{ alunoId: 1, aulaId: 1 }] });
    await assert.rejects(service.matricular({ alunoId: 1, aulaId: 1 }), { status: 409 });
});

test('recusa aula lotada com 422', async () => {
    const service = criarService({ vagas: 1, matriculas: [{ alunoId: 1, aulaId: 1 }] });
    await assert.rejects(service.matricular({ alunoId: 2, aulaId: 1 }), { status: 422 });
});
