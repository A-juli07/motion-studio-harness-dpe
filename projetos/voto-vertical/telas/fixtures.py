"""Gera telas/fixtures.json: respostas fictícias para as chamadas de API que o JS real da página faz.
Rode o serve, abra as páginas e veja telas/faltando.log para saber o que falta. Todos os dados são inventados."""
import json
from pathlib import Path

FIX = {
    # '/api/v1/exemplo.json': {'results': []},
}
Path(__file__).with_name('fixtures.json').write_text(json.dumps(FIX, ensure_ascii=False))
