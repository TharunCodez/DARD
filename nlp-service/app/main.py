from fastapi import FastAPI, UploadFile, File
import spacy
from sklearn.feature_extraction.text import TfidfVectorizer
from .decoy import make_decoy_from_text

app = FastAPI(title="DARD NLP Service")
nlp = spacy.load("en_core_web_sm")


@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    data = await file.read()
    text = data.decode(errors="ignore")

    doc = nlp(text)
    entities = [(ent.text, ent.label_) for ent in doc.ents]

    vect = TfidfVectorizer(stop_words="english", max_features=10)

    try:
        vect.fit_transform([text])
        keywords = vect.get_feature_names_out().tolist()
    except Exception:
        keywords = []

    decoy = make_decoy_from_text(text, keywords)

    return {
        "entities": entities,
        "keywords": keywords,
        "decoy_preview": decoy[:200],
    }
