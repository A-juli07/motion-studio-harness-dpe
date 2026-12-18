class LDAPBackend:
    def authenticate(self, request, username=None, password=None, **kw):
        return None

    def get_user(self, user_id):
        return None
