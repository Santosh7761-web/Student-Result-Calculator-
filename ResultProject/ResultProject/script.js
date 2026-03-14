function showResult(){
let data = {
name: document.getElementById("name").value,
s1: Number(document.getElementById("s1").value),
s2: Number(document.getElementById("s2").value),
s3: Number(document.getElementById("s3").value),
s4: Number(document.getElementById("s4").value),
s5: Number(document.getElementById("s5").value)
}
localStorage.setItem("resultData", JSON.stringify(data))
window.open("result.html")
}