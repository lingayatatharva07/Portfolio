from flask import jsonify, render_template, request

from utils.nlp_pipeline import analyze_text


def register_routes(app):
    @app.route("/", methods=["GET"])
    def home():
        return render_template("index.html")

    @app.route("/analyze", methods=["POST"])
    def analyze():
        try:
            payload = request.get_json(silent=True) or {}
            text = payload.get("text", "")
            result = analyze_text(text)
            return jsonify({"success": True, "data": result}), 200
        except ValueError as exc:
            return jsonify({"success": False, "error": str(exc)}), 400
        except Exception as exc:  # pragma: no cover
            return jsonify({"success": False, "error": "Analysis failed"}), 500
