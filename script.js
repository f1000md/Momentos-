import { db } from "./firebase.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const momentosRef = collection(db,"momentos");

window.adicionarMomento = async function(){

const local = document.getElementById("local").value;
const data = document.getElementById("data").value;
const fotoInput = document.getElementById("foto");

let fotoBase64 = "";

if(fotoInput.files[0]){

const reader = new FileReader();

reader.onload = async function(){

fotoBase64 = reader.result;

await addDoc(momentosRef,{
local:local,
data:data,
foto:fotoBase64
});

carregarMomentos();

}

reader.readAsDataURL(fotoInput.files[0]);

}else{

await addDoc(momentosRef,{
local:local,
data:data,
foto:""
});

carregarMomentos();

}

}

async function carregarMomentos(){

const container = document.getElementById("momentos");

container.innerHTML="";

const snapshot = await getDocs(momentosRef);

snapshot.forEach((documento)=>{

const m = documento.data();
const id = documento.id;

container.innerHTML += `

<div class="card">

<h3>📍 ${m.local}</h3>
<p>📅 ${m.data}</p>

${m.foto ? `<img src="${m.foto}">` : ""}

<button class="delete" onclick="excluirMomento('${id}')">
Excluir
</button>

</div>

`

});

}

window.excluirMomento = async function(id){

await deleteDoc(doc(db,"momentos",id));

carregarMomentos();

}

carregarMomentos();