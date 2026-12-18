"""Gera o texto REAL do e-mail e do aviso de WhatsApp (templates do sistema) para a eleitora fictícia.
   sh django/run.sh "$(pwd)/django/textos.py"   ->  telas/email_link.txt, telas/whatsapp_aviso.txt"""
from pathlib import Path
import django
django.setup()
from django.conf import settings  # noqa: E402
from apps.eleicoes.models import EleitorHabilitado  # noqa: E402
from apps.votacao import services as vs  # noqa: E402

AQUI = Path(__file__).resolve().parent.parent
el = EleitorHabilitado.objects.get(eleicao_id=1, identificador="00000000272")
link = vs.link_do_token("https://voto.exemplo.def.br/votar/token/", "Vt7kQ2mZx9Pa")
(AQUI / "email_link.txt").write_text(vs._texto("votacao/email_link.txt", el, link=link))
(AQUI / "whatsapp_aviso.txt").write_text(vs._texto("votacao/whatsapp_aviso.txt", el))
print((AQUI / "email_link.txt").read_text()); print('-----'); print((AQUI / "whatsapp_aviso.txt").read_text())
