"""Settings SÓ para capturar as telas do vídeo (fora do código do Voto).
Usa config.settings do commit no ar e muda o mínimo:
- banco sqlite próprio com dados fictícios (seed.py);
- relógio do servidor congelado no dia fictício da votação (time-machine), para as fases baterem;
- como em produção: eleitor confirma a identidade no LDAP depois do link, e-mail e WhatsApp ligados;
- sessões fictícias por parâmetro (?_v_usuario=<login> / ?_v_eleitor=<id>), sem senha nem LDAP."""
import os
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

AQUI = Path(__file__).resolve().parent
os.environ.setdefault("SECRET_KEY", "video-voto-ficticio")
os.environ.setdefault("DEBUG", "True")
os.environ["DATABASE_URL"] = f"sqlite:///{AQUI / 'video.sqlite3'}"
os.environ["ALLOWED_HOSTS"] = "localhost,127.0.0.1,voto.exemplo.def.br"
os.environ["CSRF_TRUSTED_ORIGINS"] = "http://localhost:8004,https://voto.exemplo.def.br"

from config.settings import *  # noqa: E402,F401,F403
from config import settings as _base  # noqa: E402

AGORA = datetime(2026, 12, 10, 10, 12, tzinfo=ZoneInfo("America/Boa_Vista"))
if os.environ.get("VIDEO_SEM_RELOGIO") != "1":
    import time_machine
    time_machine.travel(AGORA, tick=False).start()

# como em produção (LDAP ligado): link -> "Confirme sua identidade" -> cédula
LDAP_SERVER_URI = "ldap://diretorio-ficticio.invalid"
VOTO_EXIGE_LDAP = True
TOKEN_ENTREGA_EMAIL = True
WHATSAPP_API_URL = "http://127.0.0.1:8794"   # nada é enviado: a captura não gera tokens
WHATSAPP_SESSAO = "video"
SESSION_COOKIE_SECURE = False
CSRF_COOKIE_SECURE = False
MEDIA_ROOT = AQUI / "media"

MIDDLEWARE = list(_base.MIDDLEWARE)
MIDDLEWARE.insert(MIDDLEWARE.index("django.contrib.auth.middleware.AuthenticationMiddleware") + 1,
                  "sessao_video.SessaoVideoMiddleware")
# links absolutos (assinatura, comprovante) com um endereço fictício, não "localhost:8004"
MIDDLEWARE.insert(0, "sessao_video.EnderecoFicticioMiddleware")
