import os
from flask import Flask, request
from flask_cors import CORS
from dotenv import load_dotenv
load_dotenv()
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": os.getenv("CLIENT_ORIGIN", "*")}})
_admin_ready = False
try:
    import firebase_admin
    from firebase_admin import credentials, firestore, auth
    cred_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS","")
    if os.path.exists(cred_path):
        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)
        db = firestore.client(); _admin_ready = True
except Exception as e:
    print("Firebase Admin not initialized yet:", e)
def require_auth(req):
    if not _admin_ready: return None
    header = req.headers.get("Authorization","")
    if not header.startswith("Bearer "): return None
    token = header.split(" ",1)[1]
    try: return auth.verify_id_token(token).get("uid")
    except Exception: return None
@app.get("/api/ping")
def ping(): return {"ok": True, "status": "eco-backend alive"}
@app.post("/api/donate")
def donate():
    uid = require_auth(request); d = request.json or {}
    item = {"type": d.get("type","unknown"), "amount": d.get("amount",1), "notes": d.get("notes",""),
            "cityId": d.get("cityId","default"), "ts": int(__import__("time").time()*1000), "uid": uid or "anon"}
    if _admin_ready:
        db.collection("donations").add(item)
        cdoc = db.collection("cities").document(item["cityId"]); snap = cdoc.get()
        total = snap.to_dict().get("totalScore",0) if snap.exists else 0
        cdoc.set({"totalScore": total+2, "updatedAt": item["ts"]}, merge=True)
    return {"ok": True, "saved": True, "item": item}
@app.post("/api/volunteer")
def volunteer():
    uid = require_auth(request); d = request.json or {}
    entry = {"hours": float(d.get("hours",1)), "activity": d.get("activity","cleanup"),
             "cityId": d.get("cityId","default"), "ts": int(__import__("time").time()*1000), "uid": uid or "anon"}
    if _admin_ready:
        db.collection("volunteer").add(entry)
        cdoc = db.collection("cities").document(entry["cityId"]); snap = cdoc.get()
        total = snap.to_dict().get("totalScore",0) if snap.exists else 0
        cdoc.set({"totalScore": total+int(entry["hours"]*3), "updatedAt": entry["ts"]}, merge=True)
    return {"ok": True, "saved": True, "entry": entry}
@app.post("/api/carbon/estimate")
def carbon_estimate():
    d = request.json or {}
    kwh = float(d.get("electric_kwh",300)); miles = float(d.get("car_miles",200)); meat = float(d.get("meat_meals",20))
    est = 0.417*kwh + 0.404*miles + 5*meat
    return {"ok": True, "kg_co2e_month": round(est,1)}
@app.get("/api/city/<cityId>")
def city(cityId):
    if _admin_ready:
        snap = db.collection("cities").document(cityId).get()
        if snap.exists(): return {"ok": True, "city": snap.to_dict()}
    return {"ok": True, "city": {"totalScore": 0}}
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.getenv("PORT",5001)), debug=True)
