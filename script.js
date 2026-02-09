const fileInput = document.getElementById("fileInput");
const decodedText= document.getElementById('decodedfile')
console.log(decodedText);

fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];

  const reader = new FileReader();
  reader.addEventListener("load", function (e) {
    const arrayBuffer = e.target.result;
    console.log(arrayBuffer);
    const bytes = new Uint8Array(arrayBuffer);
    
  const decoder = new TextDecoder("utf-8");
  const text = decoder.decode(arrayBuffer);
  console.log(text);    
  decodedText.innerHTML=text   
  });

  reader.readAsArrayBuffer(file);
});
