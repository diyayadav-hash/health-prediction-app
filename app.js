document.getElementById("patientForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    let glucose = parseFloat(document.getElementById("glucose").value);
    let hb = parseFloat(document.getElementById("hb").value);
    let cholesterol = parseFloat(document.getElementById("cholesterol").value);

    let remark = "";

    if(glucose > 140 || cholesterol > 240){
        remark = "High Risk. Please consult a doctor.";
    }
    else if(hb < 10){
        remark = "Possible Anemia Detected.";
    }
    else{
        remark = "Health values look normal.";
    }

    document.getElementById("result").innerHTML =
    `<div class="alert alert-info">${remark}</div>`;

    let patient = {

        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        glucose: document.getElementById("glucose").value,
        hb: document.getElementById("hb").value,
        cholesterol: document.getElementById("cholesterol").value
    };

    await fetch("http://127.0.0.1:5000/patients", {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(patient)
    });

    loadPatients();
});

async function loadPatients(){

    let response =
    await fetch("http://127.0.0.1:5000/patients");

    let data = await response.json();

    let rows = "";

    data.forEach(patient => {

        rows += `
        <tr>
            <td>${patient.name}</td>
            <td>${patient.email}</td>
            <td>${patient.glucose}</td>
        </tr>
        `;
    });

    document.getElementById("patientTable").innerHTML = rows;
}

loadPatients();