let mode = null;
let chart = null;

/* ---------- MODE ---------- */
function setMode(m){
  mode = m;
  document.getElementById("modeOverlay").style.display = "none";
  if(mode === "blind"){
    speak("Blind mode activated");
    startListening();
  }
  if(mode !== "blind"){
    document.getElementById("vision").style.display = "none";
  }
}

/* ---------- VOICE ---------- */
function speak(text){
  const s = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(s);
}

function startListening(){
  const rec = new webkitSpeechRecognition();
  rec.continuous = true;
  rec.lang = "en-IN";

  rec.onresult = e => {
    const cmd = e.results[e.results.length-1][0].transcript.toLowerCase();

    if(cmd.includes("add task")){
      const t = cmd.replace("add task","").trim();
      fetch(`/task?text=${t}`, {method:"POST"}).then(loadTasks);
      speak("Task added");
    }

    if(cmd.includes("navigate")){
      navigate();
    }

    if(cmd.includes("time")){
      speak(new Date().toLocaleTimeString());
    }
  };
  rec.start();
}

/* ---------- NAVIGATION ---------- */
function navigate(){
  const d = dest.value;
  fetch(`/navigate?dest=${d}`)
    .then(r=>r.json())
    .then(data=>{
      navResult.innerHTML = "";
      data.steps.forEach(s=>{
        navResult.innerHTML += `<p>${s}</p>`;
        if(mode==="blind") speak(s);
      });
    });
}

/* ---------- TASKS ---------- */
function addTask(){
  fetch(`/task?text=${taskInput.value}`,{method:"POST"}).then(loadTasks);
}

function loadTasks(){
  fetch("/tasks").then(r=>r.json()).then(t=>{
    taskList.innerHTML="";
    let done=0;
    t.forEach((x,i)=>{
      if(x.done) done++;
      taskList.innerHTML += `
        <li>
          <input type="checkbox" ${x.done?"checked":""}
          onchange="completeTask(${i})">
          ${x.text}
          <button onclick="deleteTask(${i})">❌</button>
        </li>`;
    });
    drawChart(done, t.length-done);
  });
}

function completeTask(i){
  fetch(`/task/complete?index=${i}`,{method:"POST"}).then(loadTasks);
}

function deleteTask(i){
  fetch(`/task?index=${i}`,{method:"DELETE"}).then(loadTasks);
}

/* ---------- CHART ---------- */
function drawChart(c,p){
  const ctx=document.getElementById("chart");
  if(chart) chart.destroy();
  chart=new Chart(ctx,{
    type:"pie",
    data:{
      labels:["Done","Pending"],
      datasets:[{data:[c,p],backgroundColor:["#00ff99","#ff5555"]}]
    }
  });
  score.innerText = `Productivity: ${c+p?Math.round((c/(c+p))*100):0}%`;
}

/* ---------- TIME ---------- */
setInterval(()=>{
  time.innerText = new Date().toLocaleTimeString();
},1000);

window.onload=loadTasks;
