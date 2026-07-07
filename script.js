const message =
"Decrypting files...\nLoading secret memories...\nAccess granted...\nDaii Saravana ❤️‍🩹🧿";

let i = 0;

function typing() {
    if (i < message.length) {
        document.getElementById("text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typing, 60);
    }
}

typing();

setTimeout(() => {
    let dob = prompt("🫣 Enter my DOB (DD/MM/YYYY)");

    if (dob === "30/07/2006") {
        alert("✅ Correct! Access Granted Saravana ❤‍🩹");

        // small delay so alert finishes properly
        setTimeout(() => {
            window.location.href = "birthday.html";
        }, 500);

    } else {
        alert("❌ Wrong DOB! Access Denied 😏");
    }
}, 6000);