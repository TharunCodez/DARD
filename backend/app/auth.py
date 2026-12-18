# Very simple demo auth dependency. Replace with Keycloak/OIDC in production.
from fastapi import Depends, HTTPException, Header


def get_current_user(x_api_key: str = Header(None)):
    if x_api_key == "demo-admin-key":
        return {"user_id": "admin", "role": "admin"}

    elif x_api_key == "demo-user-key":
        return {"user_id": "user123", "role": "user"}

    else:
        raise HTTPException(status_code=401, detail="Invalid API Key")
