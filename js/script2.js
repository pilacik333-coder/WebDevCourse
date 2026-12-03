let images = ["Icons8/icons8-kali-linux-50-3.png", 
"Icons8/icons8-kali-linux-50.png", 
"Icons8/icons8-kali-linux-50.png",
"Icons8/icons8-kali-linux-100-2.png",
"Icons8/icons8-linux-server-50-2.png"];
let index = 0;

function changePicture() {
    index = (index + 1) % images.length;
    document.getElementById("picture").src = images[index];
}