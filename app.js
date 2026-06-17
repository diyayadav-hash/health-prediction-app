let editIndex = -1;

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

    if(editIndex === -1){

        await fetch("http://127.0.0.1:5000/patients",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(patient)
        });

    }else{

        await fetch(`http://127.0.0.1:5000/patients/${editIndex}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(patient)
        });

        editIndex = -1;
    }

    document.getElementById("patientForm").reset();

    loadPatients();
});

async function deletePatient(index){

    await fetch(`http://127.0.0.1:5000/patients/${index}`,{
        method:"DELETE"
    });

    loadPatients();
}

async function editPatient(index){

    let response =
    await fetch("http://127.0.0.1:5000/patients");

    let data = await response.json();

    let patient = data[index];

    document.getElementById("name").value = patient.name;
    document.getElementById("email").value = patient.email;
    document.getElementById("glucose").value = patient.glucose;
    document.getElementById("hb").value = patient.hb;
    document.getElementById("cholesterol").value = patient.cholesterol;

    editIndex = index;
}

async function loadPatients(){

    let response =
    await fetch("http://127.0.0.1:5000/patients");

    let data = await response.json();

    let rows = "";

    data.forEach((patient,index)=>{

        rows += `
        <tr>
            <td>${patient.name}</td>
            <td>${patient.email}</td>
            <td>${patient.glucose}</td>

            <td>
                <button class="btn btn-warning btn-sm"
                onclick="editPatient(${index})">
                Edit
                </button>

                <button class="btn btn-danger btn-sm"
                onclick="deletePatient(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("patientTable").innerHTML = rows;
}

loadPatients();