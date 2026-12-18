"""Dados FICTÍCIOS para as telas do vídeo do Voto Eletrônico. Recria o banco do zero.
   (rodado pelo subir.sh: DJANGO_SETTINGS_MODULE=settings_video, VIDEO_SEM_RELOGIO=1)
Nomes, logins (CPF) e e-mails inventados; nenhum dado da homologação."""
import json
import random
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

import django

django.setup()

import time_machine  # noqa: E402
from django.conf import settings  # noqa: E402
from django.contrib.auth.models import Group, User  # noqa: E402

from apps.eleicoes import services as es  # noqa: E402
from apps.eleicoes.models import (  # noqa: E402
    Assinatura, Candidato, Eleicao, EleitorHabilitado, MembroComissao, PedidoAssinatura, Vaga, VagaCandidato)
from apps.votacao import services as vs  # noqa: E402
from apps.votacao.models import ItemLoteTokens, LoteTokens, Participacao, TokenAcesso  # noqa: E402

TZ = ZoneInfo("America/Boa_Vista")
AQUI = Path(__file__).resolve().parent
R = random.Random(2027)


def dt(d, h, m=0):
    return datetime(2026, 12, d, h, m, tzinfo=TZ)


# ---------------- pessoas (inventadas) ----------------
NOMES = """Ana Clara Bittencourt|Bruno Henrique Lacerda|Camila Rezende Araújo|Daniel Fontes Carvalho|Eduarda Pires Matos
Fábio Correia Lins|Gabriela Moura Teles|Heitor Vasques Pinto|Isadora Campos Leal|João Vitor Siqueira|Karina Lopes Antunes
Leonardo Batista Reis|Mariana Quintela Rocha|Nathan Oliveira Prado|Olívia Bastos Ferraz|Paulo Sérgio Amaral|Queila Martins Dourado
Renan Tavares Pacheco|Sabrina Cunha Valente|Thiago Mendes Coelho|Úrsula Navarro Brito|Vinícius Arruda Melo|Wesley Barros Souto
Yasmin Torres Galvão|Alice Rangel Dias|Bernardo Falcão Neri|Cecília Andrade Porto|Diego Santana Viana|Elisa Monteiro Cruz
Felipe Guedes Sampaio|Giovana Lemos Freire|Hugo Carneiro Assis|Ingrid Paiva Morais|Júlio César Brandão|Larissa Peixoto Rios
Marcelo Duarte Neves|Natália Simões Barreto|Otávio Rocha Vilela|Patrícia Lago Moreira|Rafael Couto Sales|Sílvia Bezerra Cardoso
Tomás Aguiar Fontes|Valéria Holanda Pires|Wagner Teixeira Mota|Lívia Prates Castelo|Caio Medeiros Franco|Renata Vidal Seixas""".replace("\n", "|").split("|")


def cpf(n):  # login no formato do diretório (só dígitos), claramente fictício
    return f"000{n:08d}"


def usuario(n, nome, grupo=None):
    p = nome.split()
    u = User.objects.create(username=cpf(n), first_name=p[0], last_name=" ".join(p[1:]),
                            email=f"{p[0].lower()}.{p[-1].lower()}@exemplo.def.br".replace("í", "i").replace("é", "e"))
    u.set_password("senha-ficticia-123")
    u.save()
    if grupo:
        u.groups.add(Group.objects.get_or_create(name=grupo)[0])
    return u


def email(nome):
    import unicodedata
    s = unicodedata.normalize("NFKD", nome.lower()).encode("ascii", "ignore").decode().split()
    return f"{s[0]}.{s[-1]}@exemplo.def.br"


def main():
    for f in (AQUI / "video.sqlite3",):
        assert str(f).endswith("video.sqlite3")
    out = {}

    helena = usuario(101, "Helena Prado Vasconcelos", "secretaria")       # secretaria: cria eleições e a comissão
    rodrigo = usuario(102, "Rodrigo Albuquerque Menezes")                 # presidente da comissão
    lucia = usuario(103, "Lúcia Ferraz Monteiro")
    tiago = usuario(104, "Tiago Nogueira Bastos")
    marina_u = usuario(272, "Marina Duarte Lopes")                        # eleitora (tela inicial do eleitor)
    comissao_pessoas = [(rodrigo, "Presidente"), (lucia, "Membro"), (tiago, "Secretário")]

    def comissao(e):
        for i, (u, cargo) in enumerate(comissao_pessoas):
            MembroComissao.objects.create(eleicao=e, usuario=u, nome=u.get_full_name(), email=email(u.get_full_name()),
                                          cargo=cargo, ordem=i)

    def eleitores(e, n, extra=()):
        lista = []
        for i in range(n):
            nome = NOMES[i % len(NOMES)]
            lista.append(EleitorHabilitado(eleicao=e, identificador=cpf(300 + i), nome=nome, email=email(nome),
                                           telefone=f"95 9{8100 + i:04d}-{1000 + 7 * i:04d}",
                                           tratamento=("Dra." if nome.split()[0].endswith("a") else "Dr.") if i % 3 == 0 else ""))
        EleitorHabilitado.objects.bulk_create(lista)
        for ident, nome, trat in extra:
            EleitorHabilitado.objects.create(eleicao=e, identificador=ident, nome=nome, email=email(nome),
                                             telefone="95 98000-0000", tratamento=trat)

    def vagas(e, titulos, candidatos):
        cs = [Candidato.objects.create(eleicao=e, nome=c) for c in candidatos]
        vs_ = []
        for i, t in enumerate(titulos):
            v = Vaga.objects.create(eleicao=e, titulo=t, ordem=i)
            vs_.append(v)
            for c in cs:
                VagaCandidato.objects.create(vaga=v, candidato=c)
        return vs_, cs

    def votar(e, eleitor, vs_, cs, quando, ua, segundos):
        escolhas, usados = {}, set()
        for v in vs_:
            opcoes = [c for c in cs if c.pk not in usados]
            pesos = [len(cs) - cs.index(c) + 1 for c in opcoes]
            c = R.choices(opcoes + [None], weights=pesos + [0.6])[0]
            escolhas[v.pk] = c.pk if c else None
            if c:
                usados.add(c.pk)
        with time_machine.travel(quando, tick=False):
            return vs.registrar_voto(eleitor, escolhas, ip="10.0.0.1", user_agent=ua,
                                     cedula_aberta_em=quando - timedelta(seconds=segundos))

    UA_CEL = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148"
    UA_AND = "Mozilla/5.0 (Linux; Android 15; Mobile) Chrome/140.0 Mobile Safari/537.36"
    UA_PC = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0 Safari/537.36"

    # ---- A: votação aberta hoje (cédula do eleitor, painel ao vivo, estatísticas, telão, tokens)
    A = Eleicao.objects.create(titulo="Conselho Superior 2027",
                               descricao="Eleição dos membros do Conselho Superior para o biênio 2027–2028 (dados fictícios).",
                               inicio=dt(10, 8), fim=dt(10, 18), apuracao=Eleicao.SOMA, resultado_no_telao=True)
    comissao(A)
    vA, cA = vagas(A, ["Conselheiro · 1ª vaga", "Conselheiro · 2ª vaga"],
                   ["Beatriz Almeida Tavares", "Carlos Eduardo Pimentel", "Fernanda Rios Cavalcanti",
                    "Gustavo Henrique Barros", "Juliana Matos Sardinha"])
    eleitores(A, 46, extra=[("00000000272", "Marina Duarte Lopes", "Dra."),     # vota no vídeo (cédula)
                            ("00000000273", "Marina Duarte Lopes", "Dra.")])    # comprovante do vídeo
    A.zeresima_em = dt(10, 7, 41)
    A.save()
    elA = list(A.eleitores.exclude(identificador__in=["00000000272", "00000000273"]))
    for i, el in enumerate(elA[:31]):
        minuto = int(R.triangular(0, 132, 25))
        ua = [UA_CEL, UA_AND, UA_PC][R.choices([0, 1, 2], weights=[4, 2, 4])[0]]
        votar(A, el, vA, cA, dt(10, 8) + timedelta(minutes=minuto, seconds=R.randint(0, 59)), ua, R.randint(35, 260))
    marina = A.eleitores.get(identificador="00000000272")
    TokenAcesso.objects.create(eleitor=marina, token_hash=vs._hash("Vt7kQ2mZx9Pa"), expira_em=dt(11, 8))
    p_marina = votar(A, A.eleitores.get(identificador="00000000273"), vA, cA, dt(10, 10, 11), UA_CEL, 74)
    out["A"] = A.pk
    out["eleitor_cedula"] = marina.pk
    out["token_link"] = "Vt7kQ2mZx9Pa"
    out["comprovante_participacao"] = p_marina.pk
    out["codigo_comprovante"] = vs.codigo_comprovante(p_marina)
    out["telao_A"] = es.token_telao(A)

    # lote de tokens já gerado e enviado (lista ainda não exibida) e um em andamento
    lote = LoteTokens.objects.create(eleicao=A, criado_por=helena, situacao=LoteTokens.CONCLUIDO, enviar_email=True,
                                     enviar_whatsapp=True, url_token="https://voto.exemplo.def.br/votar/token/",
                                     concluido_em=dt(10, 7, 52))
    for i, el in enumerate(A.eleitores.all()):
        ItemLoteTokens.objects.create(lote=lote, eleitor=el, token=f"{R.getrandbits(48):012x}",
                                      email="enviado", whatsapp="enviado" if i % 9 else "sem telefone",
                                      processado_em=dt(10, 7, 50))
    LoteTokens.objects.filter(pk=lote.pk).update(criado_em=dt(10, 7, 49))
    out["lote_concluido"] = lote.pk
    lote2 = LoteTokens.objects.create(eleicao=A, criado_por=helena, situacao=LoteTokens.PROCESSANDO, enviar_email=True,
                                      enviar_whatsapp=True, url_token="https://voto.exemplo.def.br/votar/token/")
    pend = list(A.eleitores.exclude(participacoes__eleicao=A))
    for i, el in enumerate(pend):
        ItemLoteTokens.objects.create(lote=lote2, eleitor=el, token=f"{R.getrandbits(48):012x}",
                                      email="enviado" if i < 11 else "", whatsapp="enviado" if i < 10 else "",
                                      processado_em=dt(10, 10, 11) if i < 11 else None)
    LoteTokens.objects.filter(pk=lote2.pk).update(criado_em=dt(10, 10, 10))
    out["lote_andamento"] = lote2.pk

    # ---- B: zerésima hoje às 10:40, em assinatura por link (1 de 3 assinou)
    B = Eleicao.objects.create(titulo="Representante dos Servidores 2027",
                               descricao="Escolha do representante dos servidores no Conselho (dados fictícios).",
                               inicio=dt(10, 10, 40), fim=dt(11, 17), apuracao=Eleicao.POR_CARGO)
    comissao(B)
    vagas(B, ["Representante titular"], ["Aline Guimarães Prates", "Marcos Vinícius Teles", "Sônia Regina Lobato"])
    eleitores(B, 38)
    ped = PedidoAssinatura.objects.create(eleicao=B, ato=PedidoAssinatura.ZERESIMA, criado_por=helena)
    PedidoAssinatura.objects.filter(pk=ped.pk).update(criado_em=dt(10, 9, 58))
    a = Assinatura.objects.create(pedido=ped, membro=B.comissao.get(usuario=rodrigo), ip="10.0.0.2")
    Assinatura.objects.filter(pk=a.pk).update(assinada_em=dt(10, 10, 3))
    out["B"] = B.pk
    out["assinar_lucia"] = es.token_assinatura(ped, B.comissao.get(usuario=lucia))

    # ---- C: apurada (boletim, telão com resultado, relatórios)
    C = Eleicao.objects.create(titulo="Comissão de Ética 2026",
                               descricao="Eleição dos membros da Comissão de Ética (dados fictícios).",
                               inicio=dt(3, 8), fim=dt(3, 17), apuracao=Eleicao.SOMA, resultado_no_telao=True)
    comissao(C)
    vC, cC = vagas(C, ["Membro · 1ª vaga", "Membro · 2ª vaga"],
                   ["Ricardo Moreno Assunção", "Tatiane Lustosa Brum", "Vitor Hugo Saldanha", "Priscila Amorim Neto"])
    eleitores(C, 40)
    C.zeresima_em = dt(3, 7, 35)
    C.save()
    # resultado fixo, sem empate: (1ª vaga, 2ª vaga) por eleitor; None = branco
    t, r, v, p = cC[1].pk, cC[0].pk, cC[2].pk, cC[3].pk
    pares = [(t, r)] * 12 + [(r, t)] * 5 + [(t, v)] * 5 + [(r, v)] * 4 + [(v, p)] * 3 + [(p, t)] * 2 + \
            [(t, None)] * 2 + [(None, r)] * 1 + [(v, None)] * 1 + [(None, None)] * 1
    for el, (a1, a2) in zip(list(C.eleitores.all())[:36], pares):
        quando = dt(3, 8) + timedelta(minutes=int(R.triangular(0, 520, 60)))
        with time_machine.travel(quando, tick=False):
            vs.registrar_voto(el, {vC[0].pk: a1, vC[1].pk: a2}, ip="10.0.0.1",
                              user_agent=R.choice([UA_CEL, UA_AND, UA_PC]),
                              cedula_aberta_em=quando - timedelta(seconds=R.randint(30, 300)))
    # a eleitora também votou nesta (tela inicial dela: "suas eleições" e o comprovante)
    EleitorHabilitado.objects.create(eleicao=C, identificador="00000000272", nome="Marina Duarte Lopes",
                                     email=email("Marina Duarte Lopes"), tratamento="Dra.")
    votar(C, C.eleitores.get(identificador="00000000272"), vC, cC, dt(3, 9, 14), UA_CEL, 66)
    C.apurada_em = dt(3, 17, 9)
    C.save()
    pa = PedidoAssinatura.objects.create(eleicao=C, ato=PedidoAssinatura.APURACAO, criado_por=helena,
                                         concluido_em=dt(3, 17, 9))
    for i, m in enumerate(C.comissao.all()):
        s = Assinatura.objects.create(pedido=pa, membro=m, ip="10.0.0.3")
        Assinatura.objects.filter(pk=s.pk).update(assinada_em=dt(3, 17, 2 + 3 * i))
    out["C"] = C.pk
    out["telao_C"] = es.token_telao(C)

    # ---- D: em preparação (cadastro: vagas, candidatos, eleitores, comissão; pendências da zerésima)
    D = Eleicao.objects.create(titulo="Ouvidoria Cidadã 2027",
                               descricao="Escolha da lista para a Ouvidoria (dados fictícios).",
                               inicio=dt(17, 8), fim=dt(17, 17), apuracao=Eleicao.SOMA)
    comissao(D)
    vD, cD = vagas(D, ["Ouvidor(a) · 1ª vaga", "Ouvidor(a) · 2ª vaga"],
                   ["Amanda Cristina Valadares", "Eduardo Lins Mourão", "Kátia Siqueira Neves"])
    Vaga.objects.create(eleicao=D, titulo="Ouvidor(a) · 3ª vaga", ordem=2)   # pendência: vaga sem candidatos
    eleitores(D, 44)
    out["D"] = D.pk

    (AQUI / "ids.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
    print(json.dumps(out, indent=1, ensure_ascii=False))
    print("tempo do servidor nas telas:", settings.AGORA if hasattr(settings, "AGORA") else "")


if __name__ == "__main__":
    main()
