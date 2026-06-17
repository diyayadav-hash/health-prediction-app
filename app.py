from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

patients = []

@app.route("/patients", methods=["GET"])
def get_patients():
    return jsonify(patients)

@app.route("/patients", methods=["POST"])
def add_patient():
    data = request.json
    patients.append(data)
    return jsonify({"message": "Patient added successfully"})

@app.route("/patients/<int:index>", methods=["PUT"])
def update_patient(index):

    if 0 <= index < len(patients):
        patients[index] = request.json

    return jsonify({"message": "Patient updated successfully"})

@app.route("/patients/<int:index>", methods=["DELETE"])
def delete_patient(index):

    if 0 <= index < len(patients):
        patients.pop(index)

    return jsonify({"message": "Patient deleted successfully"})

if __name__ == "__main__":
    app.run(debug=True)