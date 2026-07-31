import re
from collections import Counter
from typing import Dict, List

import nltk
import spacy
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import sent_tokenize, word_tokenize

nltk.download("punkt_tab", quiet=True)
nltk.download("stopwords", quiet=True)
nltk.download("wordnet", quiet=True)
nltk.download("averaged_perceptron_tagger_eng", quiet=True)

try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    nlp = None

STOP_WORDS = set(stopwords.words("english"))
STEMMER = PorterStemmer()
LEMMATIZER = WordNetLemmatizer()


def analyze_text(text: str) -> Dict[str, object]:
    if not isinstance(text, str) or not text.strip():
        raise ValueError("Text must be a non-empty string")

    cleaned_text = re.sub(r"\s+", " ", text).strip()
    sentences = sent_tokenize(cleaned_text)
    words = word_tokenize(cleaned_text)

    filtered_words = [w for w in words if w.lower() not in STOP_WORDS]
    stemmed_words = [STEMMER.stem(w) for w in filtered_words]
    lemmatized_words = [LEMMATIZER.lemmatize(w) for w in filtered_words]
    pos_tags = nltk.pos_tag(words, lang="eng")

    if nlp is None:
        doc = None
        ner = []
        dependency = []
        noun_chunks = []
    else:
        doc = nlp(cleaned_text)
        ner = [{"text": ent.text, "label": ent.label_} for ent in doc.ents]
        dependency = [
            {"word": token.text, "dependency": token.dep_, "head": token.head.text}
            for token in doc
        ]
        noun_chunks = [chunk.text for chunk in doc.noun_chunks]

    word_freq = Counter(w.lower() for w in filtered_words if re.fullmatch(r"[A-Za-z]+", w))
    top_keywords = [word for word, _ in word_freq.most_common(10)]

    return {
        "sentences": sentences,
        "tokens": words,
        "stopwords": filtered_words,
        "stemming": stemmed_words,
        "lemmatization": lemmatized_words,
        "pos": [{"word": word, "tag": tag} for word, tag in pos_tags],
        "ner": ner,
        "dependency": dependency,
        "chunks": noun_chunks,
        "keywords": top_keywords,
        "word_count": len(words),
        "sentence_count": len(sentences),
    }
