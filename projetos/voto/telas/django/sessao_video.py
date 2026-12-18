"""Só na captura: abre a sessão fictícia pedida na URL e redireciona para a URL limpa."""
from django.contrib.auth import get_user_model, login, logout
from django.shortcuts import redirect


class SessaoVideoMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        g = request.GET
        if any(k in g for k in ("_v_usuario", "_v_eleitor", "_v_sair", "_v_comprovante")):
            if "_v_sair" in g:
                logout(request)
            if "_v_usuario" in g:
                u = get_user_model().objects.get(username=g["_v_usuario"])
                login(request, u, backend="django.contrib.auth.backends.ModelBackend")
            if "_v_eleitor" in g:
                request.session["eleitor_id"] = int(g["_v_eleitor"])
                request.session["ldap_ok"] = True
            if "_v_comprovante" in g:
                request.session["comprovante"] = int(g["_v_comprovante"])
            resto = g.copy()
            for k in ("_v_usuario", "_v_eleitor", "_v_sair", "_v_comprovante"):
                resto.pop(k, None)
            return redirect(request.path + ("?" + resto.urlencode() if resto else ""))
        return self.get_response(request)


class EnderecoFicticioMiddleware:
    """build_absolute_uri() passa a dar https://voto.exemplo.def.br/... (como atrás do proxy em produção)."""
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request.META["HTTP_HOST"] = "voto.exemplo.def.br"
        request.META["HTTP_X_FORWARDED_PROTO"] = "https"
        return self.get_response(request)
